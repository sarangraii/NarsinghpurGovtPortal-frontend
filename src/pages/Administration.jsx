import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OfficialCard from '../components/OfficialCard';
import './Administration.css';

const Administration = () => {
  const [officials, setOfficials] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [lastUpdate, setLastUpdate] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAdministrationData();
    
    // Check last update time
    const lastCheck = localStorage.getItem('lastAdminCheck');
    if (lastCheck) {
      setLastUpdate(new Date(lastCheck));
    }
  }, []);

  const fetchAdministrationData = async () => {
    try {
      setLoading(true);
      
      // Fetch officials
      const officialsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}/officials`
      );
      setOfficials(officialsResponse.data);
      
      // Fetch departments
      const departmentsResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}/departments`
      );
      setDepartments(departmentsResponse.data);
      
      const now = new Date();
      setLastUpdate(now);
      localStorage.setItem('lastAdminCheck', now.toISOString());
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching administration data:', error);
      setLoading(false);
      
      // Load fallback departments if API fails
      if (departments.length === 0) {
        setDepartments(getFallbackDepartments());
      }
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      
      // Trigger backend to fetch fresh data
      await axios.post(`${process.env.REACT_APP_API_URL}/administration/fetch`);
      
      // Wait a bit for backend to process
      setTimeout(() => {
        fetchAdministrationData();
        setRefreshing(false);
      }, 3000);
    } catch (error) {
      console.error('Error refreshing data:', error);
      setRefreshing(false);
      // Try to fetch anyway
      fetchAdministrationData();
    }
  };

  const getFallbackDepartments = () => [
    { 
      name: 'Revenue', 
      icon: '💰', 
      description: 'Land records, revenue collection, and property matters',
      head: 'Additional Collector',
      contactEmail: 'collector.narsinghpur@mp.gov.in'
    },
    { 
      name: 'Education', 
      icon: '📚', 
      description: 'Primary, secondary schools and educational institutions',
      head: 'District Education Officer',
      contactEmail: 'deo.narsinghpur@mp.gov.in'
    },
    { 
      name: 'Health', 
      icon: '🏥', 
      description: 'Public health, hospitals and medical services',
      head: 'Chief Medical Officer',
      contactEmail: 'cmo.narsinghpur@mp.gov.in'
    },
    { 
      name: 'Agriculture', 
      icon: '🌾', 
      description: 'Agricultural development and farmer welfare',
      head: 'District Agriculture Officer',
      contactEmail: 'dao.narsinghpur@mp.gov.in'
    },
    { 
      name: 'Police', 
      icon: '👮', 
      description: 'Law and order, crime prevention and public safety',
      head: 'Superintendent of Police',
      contactEmail: 'sp.narsinghpur@mp.gov.in'
    },
    { 
      name: 'PWD', 
      icon: '🏗️', 
      description: 'Public Works, infrastructure and construction',
      head: 'Executive Engineer',
      contactEmail: 'ee.pwd.narsinghpur@mp.gov.in'
    },
    {
      name: 'Rural Development',
      icon: '🏘️',
      description: 'Panchayat Raj and rural development programs',
      head: 'CEO Zila Panchayat',
      contactEmail: 'ceo.panchayat.narsinghpur@mp.gov.in'
    },
    {
      name: 'Forest',
      icon: '🌳',
      description: 'Forest conservation and wildlife protection',
      head: 'Divisional Forest Officer',
      contactEmail: 'dfo.narsinghpur@mp.gov.in'
    }
  ];

  const filteredOfficials = selectedDepartment === 'all' 
    ? officials 
    : officials.filter(official => 
        official.department.toLowerCase() === selectedDepartment.toLowerCase()
      );

  const getOfficialsByDepartment = (deptName) => {
    return officials.filter(official => 
      official.department.toLowerCase() === deptName.toLowerCase()
    ).length;
  };

  // Get unique departments from officials
  const uniqueDepartments = [...new Set(officials.map(o => o.department))];

  return (
    <div className="main-content">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1>District Administration</h1>
            <p className="subtitle">जिला प्रशासन</p>
          </div>
          <div className="header-actions">
            {lastUpdate && (
              <span className="last-update-badge">
                🕒 Updated: {lastUpdate.toLocaleTimeString('en-IN', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            )}
            <button 
              className="refresh-action-btn"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? '🔄 Refreshing...' : '🔄 Refresh Data'}
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Quick Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{officials.length}</h3>
              <p>Total Officials</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <h3>{departments.length}</h3>
              <p>Departments</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <h3>{uniqueDepartments.length}</h3>
              <p>Active Divisions</p>
            </div>
          </div>
        </div>

        {/* Department Filter */}
        {officials.length > 0 && (
          <div className="department-filter">
            <button 
              className={`filter-btn ${selectedDepartment === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedDepartment('all')}
            >
              All Departments ({officials.length})
            </button>
            {uniqueDepartments.sort().map((dept) => (
              <button
                key={dept}
                className={`filter-btn ${selectedDepartment === dept ? 'active' : ''}`}
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept} ({getOfficialsByDepartment(dept)})
              </button>
            ))}
          </div>
        )}

        {/* Key Officials */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">
              {selectedDepartment === 'all' 
                ? 'Key Officials' 
                : `${selectedDepartment} Department Officials`}
            </h2>
            {filteredOfficials.length > 0 && (
              <span className="section-count">{filteredOfficials.length} Official(s)</span>
            )}
          </div>
          
          {loading ? (
            <div className="loading-state">
              <div className="loader"></div>
              <p>Loading administration data...</p>
            </div>
          ) : filteredOfficials.length > 0 ? (
            <div className="card-grid">
              {filteredOfficials.map((official) => (
                <OfficialCard key={official._id} official={official} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">👤</div>
              <h3>No Officials Found</h3>
              <p>
                {selectedDepartment === 'all' 
                  ? 'No officials data available. Click refresh to fetch latest data.' 
                  : `No officials found in ${selectedDepartment} department.`}
              </p>
              <button className="refresh-action-btn" onClick={handleRefresh}>
                Refresh Data
              </button>
            </div>
          )}
        </section>

        {/* Departments */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Departments</h2>
            <span className="section-count">{departments.length} Department(s)</span>
          </div>
          <div className="departments-grid">
            {(departments.length > 0 ? departments : getFallbackDepartments()).map((dept, index) => (
              <div 
                key={index} 
                className="department-card"
                onClick={() => setSelectedDepartment(dept.name)}
              >
                <span className="dept-icon">{dept.icon}</span>
                <h3>{dept.name}</h3>
                <p className="dept-description">{dept.description}</p>
                {dept.head && (
                  <p className="dept-head">
                    <strong>Head:</strong> {dept.head}
                  </p>
                )}
                {dept.contactEmail && (
                  <a 
                    href={`mailto:${dept.contactEmail}`} 
                    className="dept-email"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📧 {dept.contactEmail}
                  </a>
                )}
                {getOfficialsByDepartment(dept.name) > 0 && (
                  <div className="dept-officials-count">
                    {getOfficialsByDepartment(dept.name)} Official(s)
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Organization Chart */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Organization Structure</h2>
          </div>
          <div className="org-chart">
            <div className="org-level">
              <div className="org-box org-top">
                <strong>District Collector</strong>
                <span>Head of District Administration</span>
              </div>
            </div>
            <div className="org-level org-level-2">
              <div className="org-box">
                <strong>Additional Collector</strong>
                <span>Revenue & Land Records</span>
              </div>
              <div className="org-box">
                <strong>CEO Zila Panchayat</strong>
                <span>Rural Development</span>
              </div>
              <div className="org-box">
                <strong>Superintendent of Police</strong>
                <span>Law & Order</span>
              </div>
            </div>
            <div className="org-level org-level-3">
              <div className="org-box org-small">SDM</div>
              <div className="org-box org-small">Tehsildar</div>
              <div className="org-box org-small">CMO</div>
              <div className="org-box org-small">DEO</div>
              <div className="org-box org-small">DAO</div>
              <div className="org-box org-small">EO</div>
            </div>
          </div>
        </section>

        {/* Contact Banner */}
        <section className="contact-banner">
          <div className="contact-icon">📞</div>
          <div className="contact-content">
            <h3>Need to Contact an Official?</h3>
            <p>For official inquiries and appointments, please contact the respective department</p>
            <div className="contact-details">
              <div className="contact-item">
                <strong>General Helpline:</strong> +91-7792-222000
              </div>
              <div className="contact-item">
                <strong>Email:</strong> collector.narsinghpur@mp.gov.in
              </div>
              <div className="contact-item">
                <strong>Office Hours:</strong> Monday to Friday, 10:00 AM - 5:00 PM
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Administration;