// src/pages/Page6FormProgress.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckCircle, FileText, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';
import './Page6FormProgress.css';

function Page6FormProgress() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language]?.formProgress || translations.en.formProgress;

  return (
    <div className="page page--form-progress">
      <div className="progress-container">
        <div className="progress-icon-wrapper">
          <div className="progress-icon-circle">
            <Clock className="progress-icon" />
          </div>
          <div className="progress-pulse"></div>
        </div>

        <h1 className="progress-title">{t.title}</h1>
        <p className="progress-subtitle">{t.subtitle}</p>

        <div className="progress-message-box">
          <div className="message-icon">
            <FileText className="w-6 h-6" />
          </div>
          <p className="message-text">{t.message}</p>
        </div>

        <div className="progress-steps">
          <h3 className="steps-title">{t.whatNext}</h3>
          <div className="steps-list">
            {t.steps.map((step, index) => (
              <div key={index} className="step-item">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <CheckCircle className="step-check-icon" />
                  <span>{step}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-actions">
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary btn-home"
          >
            <Home className="btn-icon" />
            {t.goToHome}
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn btn-secondary btn-status"
          >
            <Clock className="btn-icon" />
            {t.checkStatus}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page6FormProgress;

