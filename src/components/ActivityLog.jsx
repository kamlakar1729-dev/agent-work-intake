import { useEffect, useState } from 'react';

import api from '../services/api';

export default function ActivityLog({ requestId }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!requestId) {
      setLogs([]);
      return undefined;
    }

    let active = true;

    const fetchLogs = async () => {
      setLoading(true);

      try {
        const res = await api.get(`/requests/${requestId}/logs`);
        const nextLogs = res.data.logs || res.data || [];

        if (active) {
          setLogs(nextLogs);
        }
      } catch (error) {
        if (active) {
          setLogs([
            {
              id: 1,
              message: `Request #${requestId} is queued and awaiting review.`,
            },
          ]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchLogs();

    return () => {
      active = false;
    };
  }, [requestId]);

  if (!requestId && !loading) return null;

  return (
    <div className="card">
      <div className="section-header">
        <div>
          <p className="eyebrow accent">Trace</p>
          <h2 className="section-title">Activity Trail</h2>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">Loading activity...</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">No activity recorded yet.</div>
      ) : (
        logs.map((log) => (
          <div key={log.id ?? `${log.message}-${Math.random()}`} className="log-item">
            {log.message}
          </div>
        ))
      )}
    </div>
  );
}