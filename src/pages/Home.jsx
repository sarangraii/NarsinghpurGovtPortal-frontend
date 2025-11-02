// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import Hero from '../components/Hero';
// import NewsCard from '../components/NewsCard';
// import './Home.css';

// const Home = () => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchNews();
//   }, []);

//   const fetchNews = async () => {
//     try {
//       const response = await axios.get(`${process.env.REACT_APP_API_URL}/news`);
      
//       // Handle different response structures
//       let newsData = [];
      
//       if (Array.isArray(response.data)) {
//         // Direct array response
//         newsData = response.data;
//       } else if (response.data.news && Array.isArray(response.data.news)) {
//         // Nested in 'news' property
//         newsData = response.data.news;
//       } else if (response.data.data && Array.isArray(response.data.data)) {
//         // Nested in 'data' property
//         newsData = response.data.data;
//       }
      
//       setNews(newsData.slice(0, 6));
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching news:', error);
//       setLoading(false);
//       // Set empty array on error to prevent further issues
//       setNews([]);
//     }
//   };

//   const stats = [
//     { label: 'Population', value: '11.27 Lakh', icon: '👥' },
//     { label: 'Area', value: '5,133 km²', icon: '🗺️' },
//     { label: 'Literacy Rate', value: '69.60%', icon: '📚' },
//     { label: 'Villages', value: '725', icon: '🏘️' },
//   ];

//   return (
//     <div className="home-page">
//       <Hero />
      
//       {/* District Stats */}
//       <section className="section stats-section">
//         <div className="container">
//           <h2 className="section-title">District at a Glance</h2>
//           <div className="stats-grid">
//             {stats.map((stat, index) => (
//               <div key={index} className="stat-card">
//                 <span className="stat-icon">{stat.icon}</span>
//                 <h3>{stat.value}</h3>
//                 <p>{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Latest News */}
//       <section className="section">
//         <div className="container">
//           <h2 className="section-title">Latest News & Updates</h2>
//           {loading ? (
//             <p style={{ textAlign: 'center' }}>Loading news...</p>
//           ) : news.length > 0 ? (
//             <div className="card-grid">
//               {news.map((item) => (
//                 <NewsCard key={item._id} news={item} />
//               ))}
//             </div>
//           ) : (
//             <p style={{ textAlign: 'center', color: '#6b7280' }}>
//               No news available at the moment
//             </p>
//           )}
//         </div>
//       </section>

//       {/* Quick Links */}
//       <section className="section quick-links-section">
//         <div className="container">
//           <h2 className="section-title">Quick Links</h2>
//           <div className="quick-links-grid">
//             <a href="/services" className="quick-link-card">
//               <span className="quick-link-icon">📋</span>
//               <h3>Schemes & Services</h3>
//             </a>
//             <a href="/administration" className="quick-link-card">
//               <span className="quick-link-icon">🏛️</span>
//               <h3>Administration</h3>
//             </a>
//             <a href="/contact" className="quick-link-card">
//               <span className="quick-link-icon">📞</span>
//               <h3>File Grievance</h3>
//             </a>
//             <a href="/tourism" className="quick-link-card">
//               <span className="quick-link-icon">🏞️</span>
//               <h3>Tourism</h3>
//             </a>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import NewsCard from '../components/NewsCard';
import './Home.css';

const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/news`);
      
      // Handle different response structures
      let newsData = [];
      
      if (Array.isArray(response.data)) {
        newsData = response.data;
      } else if (response.data.news && Array.isArray(response.data.news)) {
        newsData = response.data.news;
      } else if (response.data.data && Array.isArray(response.data.data)) {
        newsData = response.data.data;
      }
      
      setNews(newsData.slice(0, 6));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching news:', error);
      setLoading(false);
      setNews([]);
    }
  };

  const stats = [
    { label: 'Population', value: '11.27 Lakh', icon: '👥' },
    { label: 'Area', value: '5,133 km²', icon: '🗺️' },
    { label: 'Literacy Rate', value: '69.60%', icon: '📚' },
    { label: 'Villages', value: '725', icon: '🏘️' },
  ];

  return (
    <div className="home-page">
      <Hero />
      
      {/* District Stats */}
      <section className="section stats-section">
        <div className="container">
          <h2 className="section-title">District at a Glance</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <span className="stat-icon">{stat.icon}</span>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Latest News & Updates</h2>
          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading news...</p>
          ) : news.length > 0 ? (
            <div className="card-grid">
              {news.map((item) => (
                <NewsCard key={item._id} news={item} />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: '#6b7280' }}>
              No news available at the moment
            </p>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="section quick-links-section">
        <div className="container">
          <h2 className="section-title">Quick Links</h2>
          <div className="quick-links-grid">
            <a href="/services" className="quick-link-card">
              <span className="quick-link-icon">📋</span>
              <h3>Schemes & Services</h3>
            </a>
            <a href="/administration" className="quick-link-card">
              <span className="quick-link-icon">🏛️</span>
              <h3>Administration</h3>
            </a>
            <a href="/contact" className="quick-link-card">
              <span className="quick-link-icon">📞</span>
              <h3>File Grievance</h3>
            </a>
            <a href="/tourism" className="quick-link-card">
              <span className="quick-link-icon">🏞️</span>
              <h3>Tourism</h3>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;