import api from '../services/api';
import './ExecutionPlan.css';

export default function ExecutionPlan({
  plan,
}) {
  if (!plan) return null;

  const approve = async (id) => {
    await api.post(
      `/approval/${id}/approve`,
    );
    alert('Approved');
  };

  const reject = async (id) => {
    await api.post(
      `/approval/${id}/reject`,
    );
    alert('Rejected');
  };

  return (
    <div className="card">
      <h2 className="section-title">
        Execution Plan
      </h2>

      {plan.map((item, index) => (
        <div
          key={index}
          className="plan-card"
        >
          <p>
            <strong>Action:</strong>
            {' '}
            {item.action}
          </p>

          <p>
            <strong>Route:</strong>
            {' '}
            {item.route}
          </p>

          <p>
            <strong>Reason:</strong>
            {' '}
            {item.reason}
          </p>

          <div className="btn-group">
            <button
              className="approve-btn"
              onClick={() =>
                approve(item.id)
              }
            >
              Approve
            </button>

            <button
              className="reject-btn"
              onClick={() =>
                reject(item.id)
              }
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}