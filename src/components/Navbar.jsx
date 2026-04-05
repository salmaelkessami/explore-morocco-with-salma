import React from 'react';
import { NavLink } from 'react-router-dom';
import citiesData from '../data/cities.json';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">Explore Morocco with Salma</NavLink>
      <ul className="nav-links">
        <li><NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Home</NavLink></li>
        
        <li className="dropdown">
          <NavLink to="/cities" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Cities
          </NavLink>
          <div className="dropdown-content">
            {citiesData.map(city => (
               <a key={city.id} href={`/cities#${city.id}`} className="dropdown-item">
                 {city.name}
               </a>
            ))}
          </div>
        </li>
        
        <li><NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Gallery</NavLink></li>
        <li><a href="/#hotels" className="nav-link">Hotels</a></li>
        <li><a href="/#about" className="nav-link">About Salma</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
