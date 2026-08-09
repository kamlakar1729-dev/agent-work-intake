import { useState } from 'react';

import IntakePage from './pages/IntakePage';
import RequestsPage from './pages/RequestsPage';
import './index.css';

function App() {
  const [page, setPage] = useState('intake');

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <p className="eyebrow">Operations AI</p>
            <h1>Workflow Hub</h1>
          </div>
        </div>

        <nav className="nav-pills" aria-label="Main navigation">
          <button
            type="button"
            className={page === 'intake' ? 'nav-pill active' : 'nav-pill'}
            onClick={() => setPage('intake')}
          >
            Intake
          </button>

          <button
            type="button"
            className={page === 'requests' ? 'nav-pill active' : 'nav-pill'}
            onClick={() => setPage('requests')}
          >
            Requests
          </button>
        </nav>
      </header>

      <main className="page-shell">
        {page === 'intake' ? <IntakePage /> : <RequestsPage />}
      </main>
    </div>
  );
}

export default App;