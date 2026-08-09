export default function StructuredData({
  data,
}) {
  if (!data) return null;

  return (
    <div className="card">
      <h2 className="section-title">
        Structured Interpretation
      </h2>

      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}