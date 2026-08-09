import api from '../services/api';

export default function ApprovalPanel({
  actionId,
}) {
  const approve = async () => {
    await api.post(
      `/approval/${actionId}/approve`,
    );

    alert('Approved');
  };

  const reject = async () => {
    await api.post(
      `/approval/${actionId}/reject`,
    );

    alert('Rejected');
  };

  return (
    <div>
      <button onClick={approve}>
        Approve
      </button>

      <button onClick={reject}>
        Reject
      </button>
    </div>
  );
}