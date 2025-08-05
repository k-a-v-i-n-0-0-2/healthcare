import React from 'react';
import HealthMate from './health';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>HealthMate AI Assistant</h1>
      </header>
      <main className="app-main">
        <HealthMate />
      </main>
      <footer className="app-footer">
        <p>For informational purposes only. Not a substitute for professional medical advice.</p>
      </footer>
    </div>
  );
}

export default App;