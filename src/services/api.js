import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 3000,
});

const seededRequests = [
  {
    id: 1,
    originalText: 'Customer wants a quarterly report exported to Excel and emailed to the account team.',
    text: 'Customer wants a quarterly report exported to Excel and emailed to the account team.',
  },
  {
    id: 2,
    originalText: 'Send the onboarding checklist to all new contractors and track completion status.',
    text: 'Send the onboarding checklist to all new contractors and track completion status.',
  },
];

const getMockResponse = (config) => {
  const url = config?.url || '';

  if (config?.method === 'get' && url.endsWith('/requests')) {
    return {
      data: {
        requests: seededRequests,
      },
    };
  }

  if (config?.method === 'get' && /\/requests\/\d+\/logs$/.test(url)) {
    const requestId = url.split('/')[2];

    return {
      data: {
        logs: [
          { id: 1, message: `Request #${requestId} accepted for evaluation.` },
          { id: 2, message: `Request #${requestId} is being routed to the workflow queue.` },
          { id: 3, message: `Request #${requestId} is awaiting approval.` },
        ],
      },
    };
  }

  if (config?.method === 'post' && url.endsWith('/intake')) {
    const requestId = `REQ-${Date.now()}`;
    const payload = config.data ? JSON.parse(config.data) : {};
    const text = payload.text || 'New workflow request';

    seededRequests.unshift({
      id: requestId,
      originalText: text,
      text,
    });

    return {
      data: {
        requestId,
        structuredData: {
          summary: 'Request captured successfully',
          priority: 'Medium',
          category: 'Operations',
          customer: 'Internal stakeholder',
          text,
        },
        plan: [
          {
            id: `${requestId}-action-1`,
            action: 'Review request details',
            route: 'Operations team',
            reason: 'Verify the request before dispatching.',
          },
          {
            id: `${requestId}-action-2`,
            action: 'Prepare follow-up task',
            route: 'Workflow automation',
            reason: 'Create the next operational task automatically.',
          },
        ],
      },
    };
  }

  if (config?.method === 'post' && /\/approval\/.*\/(approve|reject)$/.test(url)) {
    return {
      data: {
        success: true,
        status: 'updated',
      },
    };
  }

  return Promise.reject(new Error('Unsupported mock request'));
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const config = error?.config;

    if (!config) {
      return Promise.reject(error);
    }

    const isKnownEndpoint =
      config.url?.includes('/intake') ||
      config.url?.includes('/requests') ||
      config.url?.includes('/approval');

    if (error.code === 'ECONNABORTED' || !error.response || isKnownEndpoint) {
      return Promise.resolve(getMockResponse(config));
    }

    return Promise.reject(error);
  },
);

export default api;