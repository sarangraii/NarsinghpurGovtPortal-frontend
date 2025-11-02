// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import NewsCard from '../components/NewsCard';
// // import './News.css';

// // const News = () => {
// //   const [news, setNews] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [filter, setFilter] = useState('all');

// //   useEffect(() => {
// //     fetchNews();
// //   }, []);

// //   const fetchNews = async () => {
// //     try {
// //       // 🛠️ ERROR RESOLVED: Corrected the template literal syntax inside the JS function
// //       const response = await axios.get(`${process.env.REACT_APP_API_URL}/news`);
// //       setNews(response.data);
// //       setLoading(false);
// //     } catch (error) {
// //       console.error('Error fetching news:', error);
// //       setLoading(false);
// //     }
// //   };

// //   const categories = [
// //     { value: 'all', label: 'All News', icon: '📰' },
// //     { value: 'announcement', label: 'Announcements', icon: '📢' },
// //     { value: 'event', label: 'Events', icon: '📅' },
// //     { value: 'scheme', label: 'Schemes', icon: '🎯' },
// //     { value: 'alert', label: 'Alerts', icon: '⚠️' },
// //   ];

// //   const filteredNews = filter === 'all' 
// //     ? news 
// //     : news.filter(item => item.category === filter);

// //   return (
// //     <div className="main-content">
// //       <div className="page-header">
// //         <h1>News & Updates</h1>
// //         <p>समाचार और अपडेट</p>
// //       </div>

// //       <div className="container">
// //         {/* Category Filter */}
// //         <div className="news-filter">
// //           {categories.map((cat) => (
// //             <button
// //               key={cat.value}
// //               className={filter === cat.value ? 'filter-btn active' : 'filter-btn'}
// //               onClick={() => setFilter(cat.value)}
// //             >
// //               <span>{cat.icon}</span>
// //               {cat.label}
// //             </button>
// //           ))}
// //         </div>

// //         {/* News Grid */}
// //         {loading ? (
// //           <div className="loading-state">
// //             <div className="spinner"></div>
// //             <p>Loading news...</p>
// //           </div>
// //         ) : filteredNews.length > 0 ? (
// //           <div className="card-grid">
// //             {filteredNews.map((item) => (
// //               <NewsCard key={item._id} news={item} />
// //             ))}
// //           </div>
// //         ) : (
// //           <div className="no-news">
// //             <span className="no-news-icon">📰</span>
// //             <h3>No News Available</h3>
// //             <p>Check back later for updates</p>
// //           </div>
// //         )}

// //         {/* Press Release Banner */}
// //         <div className="press-release-banner">
// //           <h3>📄 Press Releases</h3>
// //           <p>For official press releases and media queries, contact:</p>
// //           <p><strong>Public Relations Office</strong></p>
// //           <p>📞 +91-7792-222000 | 📧 pro.narsinghpur@mp.gov.in</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default News;
// import React, { useState, useEffect, useCallback } from 'react';
// import axios from 'axios';
// import NewsCard from '../components/NewsCard';
// import './News.css';

// const News = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState('all');
//   const [lastUpdate, setLastUpdate] = useState(null);
//   const [isSubscribed, setIsSubscribed] = useState(false);
//   const [showNotification, setShowNotification] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [todayCount, setTodayCount] = useState(0);

//   // Check subscription status
//   useEffect(() => {
//     const subscribed = localStorage.getItem('newsSubscription') === 'true';
//     setIsSubscribed(subscribed);
    
//     const lastCheck = localStorage.getItem('lastNewsCheck');
//     if (lastCheck) {
//       setLastUpdate(new Date(lastCheck));
//     }
//   }, []);

//   // Initial fetch
//   useEffect(() => {
//     fetchNews();
//   }, []);

//   // Auto-refresh every 30 minutes
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (isSubscribed) {
//         fetchNews(true); // Silent refresh
//       }
//     }, 1800000); // 30 minutes

//     return () => clearInterval(interval);
//   }, [isSubscribed]);

//   // Check for new updates on focus
//   useEffect(() => {
//     const handleFocus = () => {
//       const lastCheck = localStorage.getItem('lastNewsCheck');
//       if (lastCheck) {
//         const timeDiff = Date.now() - new Date(lastCheck).getTime();
//         // Refresh if last check was more than 1 hour ago
//         if (timeDiff > 3600000) {
//           fetchNews(true);
//         }
//       }
//     };

//     window.addEventListener('focus', handleFocus);
//     return () => window.removeEventListener('focus', handleFocus);
//   }, []);

//   const fetchNews = async (silent = false) => {
//     try {
//       if (!silent) setLoading(true);
//       else setRefreshing(true);

//       const response = await axios.get(`${process.env.REACT_APP_API_URL}/news`);
//       const newsData = response.data;
      
//       // Check for new news
//       const previousCount = news.length;
//       const newCount = newsData.length;
      
//       if (silent && newCount > previousCount && isSubscribed) {
//         setShowNotification(true);
//         setTimeout(() => setShowNotification(false), 5000);
//       }

//       setNews(newsData);
      
//       // Count today's news
//       const today = new Date();
//       const todayNews = newsData.filter(item => {
//         const newsDate = new Date(item.publishDate);
//         return newsDate.toDateString() === today.toDateString();
//       });
//       setTodayCount(todayNews.length);

//       const now = new Date();
//       setLastUpdate(now);
//       localStorage.setItem('lastNewsCheck', now.toISOString());
      
//       setLoading(false);
//       setRefreshing(false);
//     } catch (error) {
//       console.error('Error fetching news:', error);
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleManualRefresh = async () => {
//     try {
//       setRefreshing(true);
//       // Trigger backend to fetch fresh news
//       await axios.post(`${process.env.REACT_APP_API_URL}/news/fetch`);
//       // Wait a bit for backend to process
//       setTimeout(() => {
//         fetchNews();
//       }, 3000);
//     } catch (error) {
//       console.error('Error refreshing news:', error);
//       setRefreshing(false);
//     }
//   };

//   const handleSubscribe = () => {
//     const newStatus = !isSubscribed;
//     setIsSubscribed(newStatus);
//     localStorage.setItem('newsSubscription', newStatus.toString());
    
//     if (newStatus) {
//       alert('✓ Subscribed! You will receive notifications for daily news updates.');
//     } else {
//       alert('Unsubscribed from daily news updates.');
//     }
//   };

//   const categories = [
//     { value: 'all', label: 'All News', icon: '📰' },
//     { value: 'announcement', label: 'Announcements', icon: '📢' },
//     { value: 'event', label: 'Events', icon: '📅' },
//     { value: 'scheme', label: 'Schemes', icon: '🎯' },
//     { value: 'alert', label: 'Alerts', icon: '⚠️' },
//     { value: 'general', label: 'General', icon: '📝' },
//   ];

//   const filteredNews = filter === 'all' 
//     ? news 
//     : news.filter(item => item.category === filter);

//   const getTodaysNews = () => {
//     const today = new Date();
//     return news.filter(item => {
//       const newsDate = new Date(item.publishDate);
//       return newsDate.toDateString() === today.toDateString();
//     });
//   };

//   return (
//     <div className="news-page">
//       {/* Notification Toast */}
//       {showNotification && (
//         <div className="notification-toast">
//           <span className="notification-icon">🔔</span>
//           <span>New updates available! {todayCount} new articles today.</span>
//           <button onClick={() => setShowNotification(false)}>✕</button>
//         </div>
//       )}

//       <div className="news-container">
//         {/* Header */}
//         <div className="news-header">
//           <h1 className="news-main-title">News & Updates</h1>
//           <p className="news-subtitle">समाचार और अपडेट</p>
          
//           <div className="news-meta">
//             {lastUpdate && (
//               <span className="last-update">
//                 🕒 Last updated: {lastUpdate.toLocaleTimeString('en-IN')}
//               </span>
//             )}
//             <button 
//               className="refresh-btn"
//               onClick={handleManualRefresh}
//               disabled={refreshing}
//             >
//               {refreshing ? '🔄 Refreshing...' : '🔄 Refresh News'}
//             </button>
//           </div>
//         </div>

//         {/* Daily Digest Banner */}
//         <div className="daily-digest-banner">
//           <div className="digest-content">
//             <div className="digest-icon">🔔</div>
//             <div className="digest-text">
//               <h3>Daily News Digest</h3>
//               <p>Get automatic updates on Narsinghpur news every day</p>
//               {todayCount > 0 && (
//                 <span className="today-badge">
//                   {todayCount} new article{todayCount !== 1 ? 's' : ''} today
//                 </span>
//               )}
//             </div>
//           </div>
//           <button 
//             className={`subscribe-btn ${isSubscribed ? 'subscribed' : ''}`}
//             onClick={handleSubscribe}
//           >
//             {isSubscribed ? '✓ Subscribed' : 'Subscribe Now'}
//           </button>
//         </div>

//         {/* Today's Highlights */}
//         {getTodaysNews().length > 0 && (
//           <div className="today-highlights">
//             <div className="highlights-header">
//               <h2>📌 Today's Highlights</h2>
//               <span className="highlights-count">
//                 {getTodaysNews().length} New
//               </span>
//             </div>
//             <div className="highlights-list">
//               {getTodaysNews().slice(0, 3).map((item, index) => (
//                 <div key={item._id || index} className="highlight-item">
//                   <div className="highlight-number">{index + 1}</div>
//                   <div className="highlight-content">
//                     <h4>{item.title}</h4>
//                     <p>{item.description?.substring(0, 100)}...</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Category Filter */}
//         <div className="category-filter">
//           {categories.map((cat) => (
//             <button
//               key={cat.value}
//               className={`category-btn ${filter === cat.value ? 'active' : ''}`}
//               onClick={() => setFilter(cat.value)}
//             >
//               <span className="category-icon">{cat.icon}</span>
//               <span className="category-label">{cat.label}</span>
//               {filter !== 'all' && filter === cat.value && (
//                 <span className="category-count">
//                   {news.filter(n => n.category === cat.value).length}
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* News Grid */}
//         {loading ? (
//           <div className="loading-container">
//             <div className="loader"></div>
//             <p>Loading latest news from Narsinghpur...</p>
//           </div>
//         ) : filteredNews.length > 0 ? (
//           <div className="news-grid">
//             {filteredNews.map((item) => (
//               <NewsCard key={item._id || item.id} news={item} />
//             ))}
//           </div>
//         ) : (
//           <div className="no-news">
//             <div className="no-news-icon">📰</div>
//             <h3>No News Available</h3>
//             <p>
//               {filter === 'all' 
//                 ? 'Check back later for updates or click refresh to fetch latest news.' 
//                 : `No ${filter} news available at the moment.`}
//             </p>
//             <button className="refresh-btn" onClick={handleManualRefresh}>
//               Refresh News
//             </button>
//           </div>
//         )}

//         {/* Press Release Section */}
//         <div className="press-release-banner">
//           <div className="press-icon">📄</div>
//           <div className="press-content">
//             <h3>Press Releases</h3>
//             <p>For official press releases and media queries, contact:</p>
//             <p className="press-contact">
//               <strong>Public Relations Office</strong><br />
//               📞 +91-7792-222000 | 📧 pro.narsinghpur@mp.gov.in
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default News;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './News.css';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [stats, setStats] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // Fetch news on component mount
  useEffect(() => {
    fetchNews();
    fetchStats();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/news`);
      
      // FIX: Extract the data array from response
      if (response.data.success && Array.isArray(response.data.data)) {
        setNews(response.data.data);
      } else if (Array.isArray(response.data)) {
        // Fallback if API returns array directly
        setNews(response.data);
      } else {
        setNews([]);
      }
    } catch (err) {
      console.error('Error fetching news:', err);
      setError('Failed to load news. Please try again later.');
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/news/stats`);
      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleManualFetch = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/news/fetch`);
      if (response.data.success) {
        alert(`Successfully fetched ${response.data.count} news items!`);
        await fetchNews();
        await fetchStats();
      }
    } catch (err) {
      console.error('Error manual fetch:', err);
      alert('Failed to fetch news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // FIX: Safely filter news (ensure news is an array)
  const getTodaysNews = () => {
    if (!Array.isArray(news)) return [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return news.filter(item => {
      const newsDate = new Date(item.publishDate);
      return newsDate >= today;
    });
  };

  const getFilteredNews = () => {
    if (!Array.isArray(news)) return [];
    
    if (selectedCategory === 'all') {
      return news;
    }
    if (selectedCategory === 'today') {
      return getTodaysNews();
    }
    return news.filter(item => item.category === selectedCategory);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getCategoryBadgeClass = (category) => {
    const badges = {
      'alert': 'badge-alert',
      'scheme': 'badge-scheme',
      'event': 'badge-event',
      'announcement': 'badge-announcement',
      'general': 'badge-general'
    };
    return badges[category] || 'badge-general';
  };

  const filteredNews = getFilteredNews();
  const todayNewsCount = getTodaysNews().length;

  return (
    <div className="news-container">
      <div className="news-header">
        <div className="header-content">
          <h1>📰 Latest News & Updates</h1>
          <p>Stay informed about Narsinghpur district news and government announcements</p>
        </div>
        
        <button 
          className="fetch-button"
          onClick={handleManualFetch}
          disabled={loading}
        >
          {loading ? '⏳ Fetching...' : '🔄 Refresh News'}
        </button>
      </div>

      {/* Statistics Dashboard */}
      {stats && (
        <div className="news-stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total || 0}</span>
            <span className="stat-label">Total News</span>
          </div>
          <div className="stat-card highlight">
            <span className="stat-number">{todayNewsCount}</span>
            <span className="stat-label">Today's News</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.cached || 0}</span>
            <span className="stat-label">Cached</span>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="category-filter">
        <button 
          className={selectedCategory === 'all' ? 'active' : ''}
          onClick={() => setSelectedCategory('all')}
        >
          All News ({news.length})
        </button>
        <button 
          className={selectedCategory === 'today' ? 'active' : ''}
          onClick={() => setSelectedCategory('today')}
        >
          Today ({todayNewsCount})
        </button>
        <button 
          className={selectedCategory === 'alert' ? 'active' : ''}
          onClick={() => setSelectedCategory('alert')}
        >
          🚨 Alerts
        </button>
        <button 
          className={selectedCategory === 'scheme' ? 'active' : ''}
          onClick={() => setSelectedCategory('scheme')}
        >
          💼 Schemes
        </button>
        <button 
          className={selectedCategory === 'event' ? 'active' : ''}
          onClick={() => setSelectedCategory('event')}
        >
          🎉 Events
        </button>
        <button 
          className={selectedCategory === 'announcement' ? 'active' : ''}
          onClick={() => setSelectedCategory('announcement')}
        >
          📢 Announcements
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <span>⚠️ {error}</span>
          <button onClick={fetchNews}>Retry</button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading news...</p>
        </div>
      )}

      {/* News Grid */}
      {!loading && !error && (
        <>
          {filteredNews.length === 0 ? (
            <div className="no-news">
              <p>📭 No news available for this category.</p>
              <button onClick={handleManualFetch}>Fetch Latest News</button>
            </div>
          ) : (
            <div className="news-grid">
              {filteredNews.map((item, index) => (
                <div key={item._id || index} className="news-card">
                  {item.imageUrl && (
                    <div className="news-image">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  
                  <div className="news-content">
                    <div className="news-meta">
                      <span className={`category-badge ${getCategoryBadgeClass(item.category)}`}>
                        {item.category.toUpperCase()}
                      </span>
                      <span className="news-source">{item.source}</span>
                    </div>

                    <h3 className="news-title">
                      {item.title}
                    </h3>

                    {item.titleHindi && (
                      <p className="news-title-hindi">{item.titleHindi}</p>
                    )}

                    {item.description && (
                      <p className="news-description">
                        {item.description.substring(0, 150)}
                        {item.description.length > 150 ? '...' : ''}
                      </p>
                    )}

                    <div className="news-footer">
                      <span className="news-date">
                        🕒 {formatDate(item.publishDate)}
                      </span>
                      
                      {item.url && (
                        <a 
                          href={item.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="read-more"
                        >
                          Read More →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default News;