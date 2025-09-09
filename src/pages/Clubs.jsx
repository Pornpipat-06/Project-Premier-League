import React from 'react';
import './Clubs.css';

// --- !! สำคัญ !! ---
// แก้ไขชื่อไฟล์รูปภาพข้างล่างนี้ให้ตรงกับชื่อไฟล์จริงที่คุณมี
// ผมจะใช้ชื่อไฟล์เป็นตัวอย่าง เช่น 'arsenal.jpg'
import stadiumArsenal from '../assets/images/stadiums/Arsenal.jpg';
import stadiumAstonVilla from '../assets/images/stadiums/Aston Villa.jpg';
import stadiumBournemouth from '../assets/images/stadiums/Bournemouth.jpg';
import stadiumBrentford from '../assets/images/stadiums/Brentford.jpg';
import stadiumBrighton from '../assets/images/stadiums/Brighton.jpg';
import stadiumChelsea from '../assets/images/stadiums/Chelsea.jpg';
import stadiumCrystalPalace from '../assets/images/stadiums/Crystal Palace.jpg';
import stadiumEverton from '../assets/images/stadiums/Everton.jpg';
import stadiumFulham from '../assets/images/stadiums/Fulham.jpg';
import stadiumLiverpool from '../assets/images/stadiums/Liverpool.jpg';
import stadiumManCity from '../assets/images/stadiums/Man City.jpg';
import stadiumManUtd from '../assets/images/stadiums/Man Utd.jpg';
import stadiumNewcastle from '../assets/images/stadiums/Newcastle.jpg';
import stadiumNottingham from '../assets/images/stadiums/Nottingham.jpg';
import stadiumSpurs from '../assets/images/stadiums/Spurs.jpg';
import stadiumWestHam from '../assets/images/stadiums/West Ham.jpg';
import stadiumWolves from '../assets/images/stadiums/Wolves.jpg';


const clubsData = [
  { name: 'Arsenal', stadiumImg: stadiumArsenal },
  { name: 'Aston Villa', stadiumImg: stadiumAstonVilla },
  { name: 'Bournemouth', stadiumImg: stadiumBournemouth },
  { name: 'Brentford', stadiumImg: stadiumBrentford },
  { name: 'Brighton', stadiumImg: stadiumBrighton },
  { name: 'Chelsea', stadiumImg: stadiumChelsea },
  { name: 'Crystal Palace', stadiumImg: stadiumCrystalPalace },
  { name: 'Everton', stadiumImg: stadiumEverton },
  { name: 'Fulham', stadiumImg: stadiumFulham },
  { name: 'Liverpool', stadiumImg: stadiumLiverpool },
  { name: 'Manchester City', stadiumImg: stadiumManCity },
  { name: 'Manchester United', stadiumImg: stadiumManUtd },
  { name: 'Newcastle United', stadiumImg: stadiumNewcastle },
  { name: 'Nottingham Forest', stadiumImg: stadiumNottingham },
  { name: 'Tottenham Hotspur', stadiumImg: stadiumSpurs },
  { name: 'West Ham United', stadiumImg: stadiumWestHam },
  { name: 'Wolverhampton Wanderers', stadiumImg: stadiumWolves },
];

const Clubs = () => {
  return (
    <div className="clubs-page">
      <h2>Clubs & Stadiums</h2>
      <div className="clubs-grid">
        {clubsData.map((club) => (
          <div key={club.name} className="club-card">
            {club.stadiumImg && (
              <img src={club.stadiumImg} alt={`Stadium of ${club.name}`} className="stadium-img" />
            )}
            <div className="club-info">
              <h3>{club.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;