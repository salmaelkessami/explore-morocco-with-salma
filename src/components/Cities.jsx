import React from 'react';
import citiesData from '../data/cities.json';

const Cities = () => {
  return (
    <div className="page-container">
      <h2 className="page-title">Top Destinations</h2>
      <div className="cities-grid">
        {citiesData.map((city) => (
          <div key={city.id} id={city.id} className="city-card">
            
            <div className="city-images-scroll">
               {city.images.map((imgUrl, i) => (
                 <img key={i} src={imgUrl} alt={`${city.name} scenery ${i+1}`} className="city-card-image-multi" />
               ))}
            </div>
            
            <div className="city-content">
              <h3 className="city-name">{city.name}</h3>
              <p className="city-description">{city.description}</p>
              
              <div className="city-attractions">
                <h4>Main Attractions</h4>
                <ul>
                  {city.attractions.map((attraction, idx) => (
                    <li key={idx}>{attraction}</li>
                  ))}
                </ul>
              </div>

              <div className="hotels-section">
                <h4>Hotels Nearby</h4>
                {city.hotels.map((hotel, hIdx) => (
                   <div key={hIdx} className="hotel-card">
                      <div className="hotel-header">
                        <img src={hotel.image} alt={hotel.name} className="hotel-thumbnail"/>
                        <h5>{hotel.name}</h5>
                      </div>
                      
                      <div className="hotel-activities">
                        <strong>Activities: </strong>
                        {hotel.activities.join(' • ')}
                      </div>

                      <div className="hotel-map">
                        <iframe 
                          title={`${hotel.name} Location`}
                          width="100%" 
                          height="150" 
                          frameBorder="0" 
                          style={{border: 0, borderRadius: '8px', marginTop: '10px'}}
                          src={`https://maps.google.com/maps?q=${hotel.location.lat},${hotel.location.lng}&hl=en&z=14&output=embed`} 
                          allowFullScreen
                        />
                      </div>
                   </div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cities;
