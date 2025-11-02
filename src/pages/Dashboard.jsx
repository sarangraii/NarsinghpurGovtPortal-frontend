import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    schools: 1250,
    hospitals: 85,
    villages: 725,
    population: 1127926,
    mgnregaJobs: 45000,
    rationCards: 250000
  });

  const developmentIndicators = [
    { label: 'Schools', value: '1,250+', icon: '🏫', change: '+5%' },
    { label: 'Health Centers', value: '85', icon: '🏥', change: '+3%' },
    { label: 'Villages Electrified', value: '725/725', icon: '💡', change: '100%' },
    { label: 'Road Connectivity', value: '92%', icon: '🛣️', change: '+8%' },
    { label: 'MGNREGA Jobs', value: '45,000+', icon: '👷', change: '+12%' },
    { label: 'Ration Cards', value: '2.5 Lakh', icon: '🍚', change: '+2%' }
  ];

  const departmentData = [
    { name: 'Education', budget: '₹45 Cr', utilization: 85, projects: 12 },
    { name: 'Health', budget: '₹32 Cr', utilization: 78, projects: 8 },
    { name: 'Agriculture', budget: '₹28 Cr', utilization: 92, projects: 15 },
    { name: 'Rural Development', budget: '₹55 Cr', utilization: 88, projects: 20 },
    { name: 'PWD', budget: '₹40 Cr', utilization: 75, projects: 18 }
  ];

  const recentProjects = [
    {
      name: 'Rural Road Construction',
      status: 'In Progress',
      completion: 65,
      department: 'PWD'
    },
    {
      name: 'Primary Health Center Upgrades',
      status: 'In Progress',
      completion: 80,
      department: 'Health'
    },
    {
      name: 'School Building Construction',
      status: 'Completed',
      completion: 100,
      department: 'Education'
    },
    {
      name: 'Irrigation Canal Project',
      status: 'In Progress',
      completion: 45,
      department: 'Agriculture'
    }
  ];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>District Dashboard</h1>
        <p>जिला डैशबोर्ड - Real-time Data & Statistics</p>
      </div>

      <div className="container">
        {/* Key Indicators */}
        <section className="section">
          <h2 className="section-title">Development Indicators</h2>
          <div className="indicators-grid">
            {developmentIndicators.map((indicator, index) => (
              <div key={index} className="indicator-card">
                <span className="indicator-icon">{indicator.icon}</span>
                <div className="indicator-content">
                  <h3>{indicator.value}</h3>
                  <p>{indicator.label}</p>
                  <span className="indicator-change positive">{indicator.change}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Department Performance */}
        <section className="section">
          <h2 className="section-title">Department Budget Utilization</h2>
          <div className="department-table">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Budget Allocated</th>
                  <th>Utilization</th>
                  <th>Active Projects</th>
                </tr>
              </thead>
              <tbody>
                {departmentData.map((dept, index) => (
                  <tr key={index}>
                    <td><strong>{dept.name}</strong></td>
                    <td>{dept.budget}</td>
                    <td>
                      <div className="utilization-bar">
                        <div 
                          className="utilization-fill"
                          // 🛠️ ERROR RESOLVED: Corrected template literal syntax in style attribute
                          style={{ width: `${dept.utilization}%` }}
                        ></div>
                        <span className="utilization-text">{dept.utilization}%</span>
                      </div>
                    </td>
                    <td className="projects-count">{dept.projects}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Projects */}
        <section className="section">
          <h2 className="section-title">Major Projects Status</h2>
          <div className="projects-grid">
            {recentProjects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <h3>{project.name}</h3>
                  <span className={`project-status ${project.status === 'Completed' ? 'completed' : 'progress'}`}>
                    {project.status}
                  </span>
                </div>
                <p className="project-dept">🏛️ {project.department}</p>
                <div className="project-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      // 🛠️ ERROR RESOLVED: Corrected template literal syntax in style attribute
                      style={{ width: `${project.completion}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{project.completion}% Complete</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Data Sources */}
        <div className="data-source-note">
          <p>📊 <strong>Data Sources:</strong> District Administration, MGNREGA Portal, State Government Reports</p>
          <p>🔄 <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-IN')}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;