import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';



import arsenalLogo from '../assets/images/logos/arsenal.png';



const Header = () => {
 const teamLogos = [
  { name: 'Arsenal', logo: arsenalLogo },
 ];



 return (
  <header className="header">
   <div className="header-top">
    <div className="header-logo">
      <h1>Premier League</h1>
    </div>
    <div className="team-icons">
    </div>
   </div>
   <nav className="header-nav">
    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
    <NavLink to="/standing" className={({ isActive }) => isActive ? 'active' : ''}>Standing</NavLink>
    <NavLink to="/matches" className={({ isActive }) => isActive ? 'active' : ''}>Matches</NavLink>
    <NavLink to="/clubs" className={({ isActive }) => isActive ? 'active' : ''}>Club</NavLink>
    <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About Us</NavLink>
   </nav>
  </header>
 );
};



export default Header;