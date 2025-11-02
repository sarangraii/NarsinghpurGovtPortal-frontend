import React from 'react';
import './SchemeCard.css';

const SchemeCard = ({ scheme }) => {
  const getCategoryBadge = (category) => {
    const badges = {
      central: { text: 'Central Govt', color: '#10b981' },
      state: { text: 'State Govt', color: '#3b82f6' },
      district: { text: 'District Level', color: '#8b5cf6' }
    };
    return badges[category] || badges.district;
  };

  const badge = getCategoryBadge(scheme.category);

  return (
    <div className="scheme-card">
      <div className="scheme-header">
        <div 
          className="scheme-badge"
          style={{ backgroundColor: badge.color }}
        >
          {badge.text}
        </div>
        {scheme.department && (
          <span className="scheme-department">🏛️ {scheme.department}</span>
        )}
      </div>

      <h3 className="scheme-name">{scheme.name}</h3>
      <p className="scheme-name-hindi">{scheme.nameHindi}</p>
      <p className="scheme-description">{scheme.description}</p>

      {scheme.eligibility && scheme.eligibility.length > 0 && (
        <div className="scheme-section">
          <h4>✅ Eligibility</h4>
          <ul>
            {scheme.eligibility.slice(0, 3).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {scheme.benefits && scheme.benefits.length > 0 && (
        <div className="scheme-section">
          <h4>🎁 Benefits</h4>
          <ul>
            {scheme.benefits.slice(0, 3).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="scheme-actions">
        {scheme.downloadFormUrl && (
          <a 
            href={scheme.downloadFormUrl} 
            className="scheme-btn scheme-btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            📥 Download Form
          </a>
        )}
        {scheme.applicationLink && (
          <a 
            href={scheme.applicationLink}
            className="scheme-btn scheme-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply Now →
          </a>
        )}
      </div>
    </div>
  );
};

export default SchemeCard;