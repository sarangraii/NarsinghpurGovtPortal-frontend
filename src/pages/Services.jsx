import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SchemeCard from '../components/SchemeCard';
import './Services.css';

const Services = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchSchemes();
  }, [filter]);

  const fetchSchemes = async () => {
    try {
      // 🛠️ ERROR RESOLVED: Corrected the template literal syntax inside the JS function
      const url = filter === 'all' 
        ? `${process.env.REACT_APP_API_URL}/schemes`
        : `${process.env.REACT_APP_API_URL}/schemes?category=${filter}`;
      
      const response = await axios.get(url);
      setSchemes(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching schemes:', error);
      setLoading(false);
    }
  };

  const categories = [
    { value: 'all', label: 'All Schemes', icon: '📋' },
    { value: 'central', label: 'Central Government', icon: '🏛️' },
    { value: 'state', label: 'State Government', icon: '🏢' },
    { value: 'district', label: 'District Level', icon: '🏘️' }
  ];

  const services = [
    {
      title: 'Birth Certificate',
      titleHindi: 'जन्म प्रमाण पत्र',
      icon: '👶',
      description: 'Apply for birth certificate online',
      link: '#'
    },
    {
      title: 'Ration Card',
      titleHindi: 'राशन कार्ड',
      icon: '🍚',
      description: 'Apply for new ration card or update existing',
      link: '#'
    },
    {
      title: 'Income Certificate',
      titleHindi: 'आय प्रमाण पत्र',
      icon: '💰',
      description: 'Get income certificate for various purposes',
      link: '#'
    },
    {
      title: 'Caste Certificate',
      titleHindi: 'जाति प्रमाण पत्र',
      icon: '📄',
      description: 'Apply for caste certificate',
      link: '#'
    },
    {
      title: 'Residence Certificate',
      titleHindi: 'निवास प्रमाण पत्र',
      icon: '🏠',
      description: 'Get residence proof certificate',
      link: '#'
    },
    {
      title: 'Land Records',
      titleHindi: 'भूमि अभिलेख',
      icon: '🗺️',
      description: 'View and download land records (Khasra/Khatauni)',
      link: '#'
    }
  ];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Services & Schemes</h1>
        <p>सेवाएं और योजनाएं</p>
      </div>

      <div className="container">
        {/* Online Services */}
        <section className="section">
          <h2 className="section-title">Online Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <a href={service.link} key={index} className="service-card">
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p className="service-hindi">{service.titleHindi}</p>
                <p className="service-desc">{service.description}</p>
                <span className="service-arrow">→</span>
              </a>
            ))}
          </div>
        </section>

        {/* Government Schemes */}
        <section className="section">
          <h2 className="section-title">Government Schemes</h2>
          
          {/* Filter Tabs */}
          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={filter === cat.value ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setFilter(cat.value)}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', marginTop: '30px' }}>Loading schemes...</p>
          ) : schemes.length > 0 ? (
            <div className="card-grid">
              {schemes.map((scheme) => (
                <SchemeCard key={scheme._id} scheme={scheme} />
              ))}
            </div>
          ) : (
            <div className="no-data">
              <p>No schemes available in this category</p>
              <p className="no-data-hint">Check back later for updates</p>
            </div>
          )}
        </section>

        {/* Important Links */}
        <section className="section">
          <h2 className="section-title">Important Portals</h2>
          <div className="portals-grid">
            <a href="https://mpedistrict.gov.in" target="_blank" rel="noopener noreferrer" className="portal-card">
              <h3>🌐 MP e-District</h3>
              <p>Online certificate and services portal</p>
            </a>
            <a href="https://samagra.gov.in" target="_blank" rel="noopener noreferrer" className="portal-card">
              <h3>🆔 Samagra Portal</h3>
              <p>Samagra ID and family details</p>
            </a>
            <a href="https://mpbhuabhilekh.nic.in" target="_blank" rel="noopener noreferrer" className="portal-card">
              <h3>🗺️ Bhu Abhilekh</h3>
              <p>Land records and maps</p>
            </a>
            <a href="https://food.mp.gov.in" target="_blank" rel="noopener noreferrer" className="portal-card">
              <h3>🍚 Food Portal</h3>
              <p>Ration card and food security</p>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;