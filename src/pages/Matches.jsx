import React from 'react';
import './Matches.css';

import arsenalLogo from '../assets/images/logos/arsenal.png';
import nottinghamLogo from '../assets/images/logos/nottingham.png';
import spursLogo from '../assets/images/logos/spurs.png';
import astonvillaLogo from '../assets/images/logos/astonvilla.png';
import bournemouthLogo from '../assets/images/logos/bournemouth.png';
import brightonLogo from '../assets/images/logos/brighton.png';
import evertonLogo from '../assets/images/logos/everton.png';
import manchestercityLogo from '../assets/images/logos/manchestercity.png';
import manchesterunitedLogo from '../assets/images/logos/manchesterunited.svg';
import newcastleLogo from '../assets/images/logos/newcastle.png';
import westhamLogo from '../assets/images/logos/westham.png';
import wolvesLogo from '../assets/images/logos/wolves.png';
import brentfordLogo from '../assets/images/logos/brentford.png';
import chelseaLogo from '../assets/images/logos/chelsea.png';
import crystalpalaceLogo from '../assets/images/logos/crystalpalace.png';
import fulhamLogo from '../assets/images/logos/fulham.svg';
import liverpoolLogo from '../assets/images/logos/liverpool.png';


// ข้อมูลจำลองโปรแกรมการแข่งขัน (อัปเดตสมบูรณ์แล้ว)
const matchesData = {
  "Saturday 13 September 2025": [
    { homeTeam: 'Arsenal', homeLogo: arsenalLogo, awayTeam: 'Nottingham Forest', awayLogo: nottinghamLogo, time: '18:30' },
    { homeTeam: 'Bournemouth', homeLogo: bournemouthLogo, awayTeam: 'Brighton', awayLogo: brightonLogo, time: '21:00' },
    { homeTeam: 'Everton', homeLogo: evertonLogo, awayTeam: 'Aston Villa', awayLogo: astonvillaLogo, time: '21:00' },
    { homeTeam: 'Newcastle', homeLogo: newcastleLogo, awayTeam: 'Wolves', awayLogo: wolvesLogo, time: '21:00' },
    { homeTeam: 'West Ham', homeLogo: westhamLogo, awayTeam: 'Spurs', awayLogo: spursLogo, time: '23:30' },
  ],
  "Sunday 14 September 2025": [
    { homeTeam: 'Chelsea', homeLogo: chelseaLogo, awayTeam: 'Fulham', awayLogo: fulhamLogo, time: '20:00' },
    { homeTeam: 'Liverpool', homeLogo: liverpoolLogo, awayTeam: 'Brentford', awayLogo: brentfordLogo, time: '20:00' },
    { homeTeam: 'Man City', homeLogo: manchestercityLogo, awayTeam: 'Crystal Palace', awayLogo: crystalpalaceLogo, time: '22:30' },
  ]
};

const Matches = () => {
  return (
    <div className="matches-page">
      <div className="match-filters card">
        {/* ส่วนของ Filter (ตอนนี้เป็นแค่ UI ยังไม่มีฟังก์ชัน) */}
        <select><option>Season 2025/2026</option></select>
        <select><option>Premier League</option></select>
        <select><option>All Match Day</option></select>
        <select><option>All Club</option></select>
      </div>

      {Object.keys(matchesData).map(date => (
        <div key={date} className="match-day-group card">
          <h3 className="match-date-header">Match Day 9</h3>
          <h4>{date}</h4>
          <div className="matches-list">
            {matchesData[date].map((match, index) => (
              <div key={index} className="match-row">
                <div className="team-info home-team">
                  <span>{match.homeTeam}</span>
                  {match.homeLogo && <img src={match.homeLogo} alt={match.homeTeam} className="team-logo" />}
                </div>
                <div className="match-time">{match.time}</div>
                <div className="team-info away-team">
                  {match.awayLogo && <img src={match.awayLogo} alt={match.awayTeam} className="team-logo" />}
                  <span>{match.awayTeam}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Matches;