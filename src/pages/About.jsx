import React from 'react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: '🏛️',
      title: 'History',
      description: 'Rich historical heritage dating back to ancient times'
    },
    {
      icon: '🌾',
      title: 'Agriculture',
      description: 'Major producer of wheat, soybean, and gram'
    },
    {
      icon: '🏞️',
      title: 'Geography',
      description: 'Located on banks of Narmada River'
    },
    {
      icon: '🎓',
      title: 'Education',
      description: 'Home to numerous schools and colleges'
    }
  ];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>About Narsinghpur District</h1>
        <p>जिला नरसिंहपुर के बारे में</p>
      </div>

      <div className="container">
        {/* Overview */}
        <section className="about-section">
          <h2>District Overview</h2>
          <p>
            Narsinghpur is a district in the Indian state of Madhya Pradesh. 
            The district is located in the center of the state and forms part 
            of the Jabalpur Division. The city of Narsinghpur is the district 
            headquarters.
          </p>
          <p>
            नरसिंहपुर मध्य प्रदेश राज्य का एक जिला है। यह जिला राज्य के मध्य में 
            स्थित है और जबलपुर संभाग का हिस्सा है। नरसिंहपुर शहर जिला मुख्यालय है।
          </p>
        </section>

        {/* Highlights */}
        <section className="highlights-section">
          <div className="highlights-grid">
            {highlights.map((item, index) => (
              <div key={index} className="highlight-card">
                <span className="highlight-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demographics */}
        <section className="about-section">
          <h2>Demographics</h2>
          <div className="demo-grid">
            <div className="demo-item">
              <h3>Population</h3>
              <p className="demo-value">11,27,926</p>
              <p className="demo-label">Total Population (2011 Census)</p>
            </div>
            <div className="demo-item">
              <h3>Area</h3>
              <p className="demo-value">5,133 km²</p>
              <p className="demo-label">Total Geographic Area</p>
            </div>
            <div className="demo-item">
              <h3>Literacy</h3>
              <p className="demo-value">69.60%</p>
              <p className="demo-label">Literacy Rate</p>
            </div>
            <div className="demo-item">
              <h3>Density</h3>
              <p className="demo-value">220/km²</p>
              <p className="demo-label">Population Density</p>
            </div>
          </div>
        </section>

        {/* Geography */}
        <section className="about-section">
          <h2>Geography & Climate</h2>
          <p>
            Narsinghpur district is situated on the banks of the holy river 
            Narmada. The district experiences a tropical climate with hot 
            summers and moderate winters. The monsoon season brings good 
            rainfall which is essential for agriculture.
          </p>
          <div className="climate-info">
            <div className="climate-item">
              <span>☀️ Summer</span>
              <p>March to June (25°C - 45°C)</p>
            </div>
            <div className="climate-item">
              <span>🌧️ Monsoon</span>
              <p>July to September (23°C - 35°C)</p>
            </div>
            <div className="climate-item">
              <span>❄️ Winter</span>
              <p>October to February (10°C - 25°C)</p>
            </div>
          </div>
        </section>

        {/* Economy */}
        <section className="about-section">
          <h2>Economy</h2>
          <p>
            The economy of Narsinghpur is primarily based on agriculture. 
            Major crops include wheat, soybean, gram, and maize. The district 
            also has small-scale industries and is known for its mineral 
            resources including limestone and bauxite.
          </p>
        </section>

        {/* Culture */}
        <section className="about-section">
          <h2>Culture & Heritage</h2>
          <p>
            Narsinghpur has a rich cultural heritage with numerous temples, 
            historical monuments, and natural attractions. The district celebrates 
            various festivals with great enthusiasm including Diwali, Holi, 
            Navratri, and local festivals.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;