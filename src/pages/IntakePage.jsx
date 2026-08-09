import { useState } from 'react';

import api from '../services/api';
import RequestForm from '../components/RequestForm';
import StructuredData from '../components/StructuredData';
import ExecutionPlan from '../components/ExecutionPlan';
import ActivityLog from '../components/ActivityLog';

export default function IntakePage() {
  const [structuredData, setStructuredData] = useState(null);
  const [plan, setPlan] = useState(null);
  const [requestId, setRequestId] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitRequest = async (text) => {
    if (!text.trim()) {
      setError('Please enter a request before submitting.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await api.post('/intake', { text });
      setStructuredData(res.data.structuredData ?? null);
      setPlan(res.data.plan ?? null);
      setRequestId(res.data.requestId ?? null);
    } catch (err) {
      const message = err?.response?.data?.message || 'Unable to submit the request right now.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="hero-panel">
        <div>
          <p className="eyebrow accent">Workflow Intake</p>
          <h2>Capture work requests and route them intelligently.</h2>
          <p>
            Transform inbound requests into structured outcomes, execution plans, and a traceable activity log.
          </p>
        </div>
      </div>

      <RequestForm onSubmit={submitRequest} isSubmitting={isSubmitting} />

      {error && <div className="message error">{error}</div>}

      <StructuredData data={structuredData} />
      <ExecutionPlan plan={plan} />
      <ActivityLog requestId={requestId} />
    </div>
  );
}