import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HealthMate from './health'; // Make sure this matches your file name
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <HealthMate />
  </React.StrictMode>
);

reportWebVitals();