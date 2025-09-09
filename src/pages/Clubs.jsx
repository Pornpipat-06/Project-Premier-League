import React from 'react';
import './Clubs.css';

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
  { name: 'Arsenal', stadiumImg: stadiumArsenal, stadiumName: 'Emrites Stadium' },
  { name: 'Aston Villa', stadiumImg: stadiumAstonVilla, stadiumName: 'วิลลาพาร์ก' },
  { name: 'Bournemouth', stadiumImg: stadiumBournemouth, stadiumName: 'Vitality Stadium' },
  { name: 'Brentford', stadiumImg: stadiumBrentford, stadiumName: 'Gtech Community Stadium' },
  { name: 'Brighton', stadiumImg: stadiumBrighton, stadiumName: 'American Express Community Stadium' },
  { name: 'Chelsea', stadiumImg: stadiumChelsea, stadiumName: 'Stamford Bridge' },
  { name: 'Crystal Palace', stadiumImg: stadiumCrystalPalace, stadiumName: 'Selhurst Park' },
  { name: 'Everton', stadiumImg: stadiumEverton, stadiumName: 'Goodison Park' },
  { name: 'Fulham', stadiumImg: stadiumFulham, stadiumName: 'Craven Cottage' },
  { name: 'Liverpool', stadiumImg: stadiumLiverpool, stadiumName: 'Anfield' },
  { name: 'Manchester City', stadiumImg: stadiumManCity, stadiumName: 'Etihad Stadium' },
  { name: 'Manchester United', stadiumImg: stadiumManUtd, stadiumName: 'Old Trafford' },
  { name: 'Newcastle United', stadiumImg: stadiumNewcastle, stadiumName: 'St. James\' Park' },
  { name: 'Nottingham Forest', stadiumImg: stadiumNottingham, stadiumName: 'The City Ground' },
  { name: 'Tottenham Hotspur', stadiumImg: stadiumSpurs, stadiumName: 'Tottenham Hotspur Stadium' },
  { name: 'West Ham United', stadiumImg: stadiumWestHam, stadiumName: 'London Stadium' },
  { name: 'Wolverhampton Wanderers', stadiumImg: stadiumWolves, stadiumName: 'Molineux Stadium' },
];

const Clubs = () => {
  return (
    <div className="clubs-page">
      <h2>Clubs & Stadiums</h2>
      <div className="clubs-grid">
        {clubsData.map((club) => {
          const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(club.stadiumName)}`;

          return (
            <a 
              href={googleMapsUrl} 
              key={club.name} 
              className="club-card-link"
              target="_blank" 
              rel="noopener noreferrer" 
            >
              <div className="club-card">
                {club.stadiumImg && (
                  <img src={club.stadiumImg} alt={`Stadium of ${club.name}`} className="stadium-img" />
                )}
                <div className="club-info">
                  <h3>{club.name}</h3>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Clubs;