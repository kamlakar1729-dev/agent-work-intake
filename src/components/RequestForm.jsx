import { useState } from 'react';
import './RequestForm.css';

export default function RequestForm({ onSubmit, isSubmitting }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    onSubmit(text);
    setText('');
  };

  return (
    <div className="card form-card">
      <div className="section-header">
        <div>
          <p className="eyebrow accent">Agentic Work Intake</p>
          <h2 className="title">New request</h2>
        </div>
      </div>

      <textarea
        className="request-textarea"
        rows="7"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste an email, ticket, meeting note, or business request..."
      />

      <div className="form-actions">
        <button
          type="button"
          className="submit-btn"
          onClick={handleSubmit}
          disabled={isSubmitting || !text.trim()}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </div>
  );
}