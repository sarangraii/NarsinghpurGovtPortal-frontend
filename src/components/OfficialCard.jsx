import React from 'react';
import './OfficialCard.css';

const OfficialCard = ({ official }) => {
  return (
    <div className="official-card">
      <div className="official-photo">
        {official.photoUrl ? (
          <img src={official.photoUrl} alt={official.name} />
        ) : (
          <div className="official-placeholder">
            <span>👤</span>
          </div>
        )}
      </div>
      
      <div className="official-info">
        <h3 className="official-name">{official.name}</h3>
        <p className="official-designation">{official.designation}</p>
        <p className="official-designation-hindi">{official.designationHindi}</p>
        <p className="official-department">🏛️ {official.department}</p>
        
        <div className="official-contact">
          {official.email && (
            // 🛠️ RESOLVED ERROR: Used curly braces { } around the template literal
            <a href={`mailto:${official.email}`} className="contact-item">
              📧 {official.email}
            </a>
          )}
          {official.phone && (
            // 🛠️ RESOLVED ERROR: Used curly braces { } around the template literal
            <a href={`tel:${official.phone}`} className="contact-item">
              📞 {official.phone}
            </a>
          )}
          {official.office && (
            <p className="contact-item">
              📍 {official.office}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OfficialCard;