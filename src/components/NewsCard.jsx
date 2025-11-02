// import React from 'react';
// import './NewsCard.css';

// const NewsCard = ({ news }) => {
//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString('en-IN', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const getCategoryColor = (category) => {
//     const colors = {
//       announcement: '#3b82f6',
//       event: '#10b981',
//       scheme: '#8b5cf6',
//       alert: '#ef4444',
//       general: '#6b7280'
//     };
//     return colors[category] || colors.general;
//   };

//   return (
//     <div className="news-card">
//       {news.imageUrl && (
//         <div className="news-card-image">
//           <img src={news.imageUrl} alt={news.title} />
//         </div>
//       )}
//       <div className="news-card-content">
//         <div 
//           className="news-category"
//           style={{ backgroundColor: getCategoryColor(news.category) }}
//         >
//           {news.category}
//         </div>
//         <h3 className="news-title">{news.title}</h3>
//         <p className="news-title-hindi">{news.titleHindi}</p>
//         <p className="news-description">{news.description}</p>
//         <div className="news-footer">
//           <span className="news-date">📅 {formatDate(news.publishDate)}</span>
//           <button className="news-read-more">Read More →</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewsCard;
import React from 'react';
import './NewsCard.css';

const NewsCard = ({ news }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      announcement: '#3b82f6',
      event: '#10b981',
      scheme: '#8b5cf6',
      alert: '#ef4444',
      general: '#6b7280'
    };
    return colors[category] || colors.general;
  };

  const isNew = (date) => {
    const newsDate = new Date(date);
    const now = new Date();
    const diffHours = Math.abs(now - newsDate) / 36e5;
    return diffHours <= 24;
  };

  const getTimeAgo = (date) => {
    const newsDate = new Date(date);
    const now = new Date();
    const diffMs = now - newsDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(date);
  };

  return (
    <div className="news-card">
      {news.imageUrl && (
        <div className="news-card-image-container">
          <img 
            src={news.imageUrl} 
            alt={news.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x200?text=News+Image';
            }}
          />
          {isNew(news.publishDate) && (
            <span className="news-badge-new">NEW</span>
          )}
        </div>
      )}
      
      <div className="news-card-content">
        <div className="news-card-header">
          <span 
            className="news-category-badge"
            style={{ backgroundColor: getCategoryColor(news.category) }}
          >
            {news.category.toUpperCase()}
          </span>
          {news.source && (
            <span className="news-source">📰 {news.source}</span>
          )}
        </div>
        
        <h3 className="news-title">{news.title}</h3>
        {news.titleHindi && (
          <p className="news-title-hindi">{news.titleHindi}</p>
        )}
        <p className="news-description">{news.description}</p>
        
        <div className="news-card-footer">
          <span className="news-time">
            🕒 {getTimeAgo(news.publishDate)}
          </span>
          {news.url ? (
            <a 
              href={news.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="news-read-more"
            >
              Read Full Article →
            </a>
          ) : (
            <span className="news-read-more">Read More →</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
