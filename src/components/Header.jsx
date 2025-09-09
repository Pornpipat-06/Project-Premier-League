import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css'; // เราจะสร้างไฟล์ CSS นี้ต่อไป

// Import โลโก้ทีม (ตัวอย่าง)
// คุณต้องไปหารูปมาใส่ใน assets/images/logos นะครับ
import arsenalLogo from '../assets/images/logos/arsenal.png';
// ... import โลโก้ทีมอื่นๆ ...

const Header = () => {
  // สมมติว่านี่คือรายการโลโก้ทีมทั้งหมด
  const teamLogos = [
    { name: 'Arsenal', logo: arsenalLogo },
    // เพิ่มทีมอื่นๆ ที่นี่
  ];

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-logo">
            {/* คุณสามารถใส่โลโก้ Premier League ที่นี่ */}
            <h1>Premier League</h1>
        </div>
        <div className="team-icons">
          {/* แสดงไอคอนทีมเล็กๆ (ตัวอย่าง) */}
          {/* {teamLogos.map(team => <img key={team.name} src={team.logo} alt={team.name} />)} */}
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