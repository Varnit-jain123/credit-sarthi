// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LandingPage from './pages/LandingPage';
import FormProcess from './pages/FormProcess';
import LoanDashboardPage from './pages/LoanDashboardPage'; // ⬅️ new import

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/apply" element={<FormProcess />} />
          {/* New officer dashboard / command center route */}
          <Route path="/dashboard" element={<LoanDashboardPage />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
