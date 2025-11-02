import React from 'react';
import './Tourism.css';

const Tourism = () => {
  const attractions = [
    {
      name: 'Ghughwa Fossil Park',
      nameHindi: 'घुघवा जीवाश्म उद्यान',
      image: '🦴',
      description: 'One of the most important fossil parks in India with plant fossils dating back to millions of years.',
      location: 'Ghughwa Village, 30 km from Narsinghpur'
    },
    {
      name: 'Barman Ghat',
      nameHindi: 'बरमान घाट',
      image: '🛕',
      description: 'Sacred ghat on the banks of Narmada river, known for its religious significance and natural beauty.',
      location: 'Barman, Narsinghpur'
    },
    {
      name: 'Narsimha Temple',
      nameHindi: 'नरसिम्हा मंदिर',
      image: '🕉️',
      description: 'Ancient temple dedicated to Lord Narsimha, a major pilgrimage site in the district.',
      location: 'Narsinghpur City'
    },
    {
      name: 'Dhakna Fort',
      nameHindi: 'धकना किला',
      image: '🏰',
      description: 'Historical fort with panoramic views of the surrounding landscape.',
      location: 'Dhakna Village'
    },
    {
      name: 'Satdhara',
      nameHindi: 'सतधारा',
      image: '💧',
      description: 'Natural spring with seven streams, a popular picnic spot.',
      location: 'Near Gadarwara'
    },
    {
      name: 'Hanumantal',
      nameHindi: 'हनुमानताल',
      image: '🙏',
      description: 'Religious site with a beautiful lake and Hanuman temple.',
      location: 'Hanumantal'
    }
  ];

  const activities = [
    { icon: '🚣', name: 'River Boating', description: 'Enjoy boating on Narmada river' },
    { icon: '📸', name: 'Photography', description: 'Capture scenic landscapes' },
    { icon: '🚶', name: 'Trekking', description: 'Explore hills and forests' },
    { icon: '🧘', name: 'Meditation', description: 'Peaceful religious sites' }
  ];

  return (
    <div className="main-content">
      <div className="page-header">
        <h1>Tourism in Narsinghpur</h1>
        <p>नरसिंहपुर में पर्यटन</p>
      </div>

      <div className="container">
        {/* Introduction */}
        <section className="tourism-intro">
          <h2>Explore Narsinghpur</h2>
          <p>
            Narsinghpur offers a unique blend of natural beauty, historical monuments, 
            and religious sites. From ancient fossils to sacred temples, the district 
            has something for every traveler.
          </p>
          <p className="intro-hindi">
            नरसिंहपुर प्राकृतिक सुंदरता, ऐतिहासिक स्मारक और धार्मिक स्थलों का अनूठा 
            मिश्रण प्रदान करता है।
          </p>
        </section>

        {/* Tourist Attractions */}
        <section className="section">
          <h2 className="section-title">Major Tourist Attractions</h2>
          <div className="attractions-grid">
            {attractions.map((place, index) => (
              <div key={index} className="attraction-card">
                <div className="attraction-image">
                  <span className="attraction-icon">{place.image}</span>
                </div>
                <div className="attraction-content">
                  <h3>{place.name}</h3>
                  <p className="attraction-hindi">{place.nameHindi}</p>
                  <p className="attraction-desc">{place.description}</p>
                  <p className="attraction-location">📍 {place.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Activities */}
        <section className="section">
          <h2 className="section-title">Things to Do</h2>
          <div className="activities-grid">
            {activities.map((activity, index) => (
              <div key={index} className="activity-card">
                <span className="activity-icon">{activity.icon}</span>
                <h3>{activity.name}</h3>
                <p>{activity.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Information */}
        <section className="section">
          <h2 className="section-title">Travel Information</h2>
          <div className="travel-info-grid">
            <div className="travel-card">
              <h3>🚂 By Train</h3>
              <p>Narsinghpur Railway Station is well connected to major cities</p>
              <ul>
                <li>Jabalpur: 55 km</li>
                <li>Bhopal: 250 km</li>
                <li>Nagpur: 300 km</li>
              </ul>
            </div>
            <div className="travel-card">
              <h3>🚌 By Road</h3>
              <p>Regular bus services from nearby cities</p>
              <ul>
                <li>NH 44 passes through district</li>
                <li>State Transport buses available</li>
                <li>Private taxis and cabs</li>
              </ul>
            </div>
            <div className="travel-card">
              <h3>✈️ By Air</h3>
              <p>Nearest airports</p>
              <ul>
                <li>Jabalpur Airport: 75 km</li>
                <li>Bhopal Airport: 270 km</li>
              </ul>
            </div>
            <div className="travel-card">
              <h3>🏨 Accommodation</h3>
              <p>Various options available</p>
              <ul>
                <li>Government guest houses</li>
                <li>Private hotels</li>
                <li>Budget lodges</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Best Time to Visit */}
        <section className="section">
          <h2 className="section-title">Best Time to Visit</h2>
          <div className="season-info">
            <div className="season-card best">
              <h3>🌤️ October to March</h3>
              <p className="season-label">Best Season</p>
              <p>Pleasant weather ideal for sightseeing and outdoor activities</p>
            </div>
            <div className="season-card">
              <h3>🌧️ July to September</h3>
              <p className="season-label">Monsoon</p>
              <p>Lush greenery but heavy rainfall may affect travel</p>
            </div>
            <div className="season-card">
              <h3>☀️ April to June</h3>
              <p className="season-label">Summer</p>
              <p>Hot weather, not recommended for extensive touring</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Tourism;