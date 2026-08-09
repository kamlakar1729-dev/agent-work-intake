import { useEffect, useState } from 'react';

import api from '../services/api';

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/requests');
        setRequests(res.data.requests || res.data || []);
      } catch (error) {
        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  return (
    <div className="page-container">
      <div className="card">
        <div className="section-header">
          <div>
            <p className="eyebrow accent">Repository</p>
            <h2 className="title">Stored Requests</h2>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="empty-state">No requests have been stored yet.</div>
        ) : (
          requests.map((request) => (
            <div key={request.id ?? request.requestId ?? request._id} className="request-card">
              <div className="request-card-header">
                <span className="status-badge">Open</span>
                <strong>Request #{request.id ?? request.requestId ?? 'New'}</strong>
              </div>

              <p>{request.originalText || request.text || 'No description available.'}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}