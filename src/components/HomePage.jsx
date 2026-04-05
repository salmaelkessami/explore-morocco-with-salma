import React from 'react';
import { Link } from 'react-router-dom';
import citiesData from '../data/cities.json';

const HomePage = () => {
  // Extract all hotels across the cities map
  const allHotels = citiesData.map(city => ({
    ...city.hotels[0], // Extract primary hotel
    cityName: city.name
  }));

  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Explore Morocco with Salma</h1>
          <p className="hero-subtitle">
            Experience the vibrant colors, rich history, and breathtaking landscapes of Morocco. 
            Join me as we journey through the most enchanting cities in North Africa.
          </p>
          <div className="hero-buttons">
             <Link to="/cities" className="btn-primary" style={{marginRight: '15px'}}>Explore Destinations</Link>
             <Link to="/gallery" className="btn-secondary">View Gallery</Link>
          </div>
        </div>
      </div>
      
      {/* HOTELS SECTION */}
      <div id="hotels" className="hotels-section">
        <h2 className="section-title text-center">Premium Accommodations</h2>
        <p className="section-subtitle text-center color-faded">Discover the most luxurious stays curated specifically for you.</p>
        
        <div className="hotels-grid">
          {allHotels.map((hotel, index) => (
             <div key={index} className="hotel-premium-card">
                <img src={hotel.image} alt={hotel.name} className="hotel-img-large" />
                <div className="hotel-info-large">
                  <h3 className="text-primary">{hotel.name}</h3>
                  <span className="hotel-city">{hotel.cityName}</span>
                  <p className="hotel-activities">
                     <strong>Activities:</strong> {hotel.activities.join(', ')}
                  </p>
                </div>
             </div>
          ))}
        </div>
      </div>
      
      {/* ABOUT SALMA SECTION */}
      <div id="about" className="about-section">
        <div className="about-content">
          <h2 className="section-title text-primary text-center">About Salma</h2>
          <p className="about-text">
            Welcome! I'm Salma, your personal guide to the wonders of Morocco. From the winding blue streets of Chefchaouen 
            to the bustling souks of Marrakech, I've spent years documenting the authentic beauty and culture of my homeland. 
            My mission is to provide you with a curated, professional window into exactly what makes Morocco an unforgettable reality.
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default HomePage;
