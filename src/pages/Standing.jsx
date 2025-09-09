import React from 'react';
import './Standing.css';

// --- !! สำคัญ !! ---
// แก้ไขชื่อไฟล์โลโก้ข้างล่างนี้ให้ตรงกับชื่อไฟล์จริงที่คุณมี
import arsenalLogo from '../assets/images/logos/arsenal.png';
import mancityLogo from '../assets/images/logos/manchestercity.png';
import liverpoolLogo from '../assets/images/logos/liverpool.png';
import astonvillaLogo from '../assets/images/logos/astonvilla.png';
import spursLogo from '../assets/images/logos/spurs.png';
import manchesterunitedLogo from '../assets/images/logos/manchesterunited.svg';
import newcastleLogo from '../assets/images/logos/newcastle.png';
import chelseaLogo from '../assets/images/logos/chelsea.png';
import westhamLogo from '../assets/images/logos/westham.png';
import brightonLogo from '../assets/images/logos/brighton.png';
import wolvesLogo from '../assets/images/logos/wolves.png';
import fulhamLogo from '../assets/images/logos/fulham.svg';
import bournemouthLogo from '../assets/images/logos/bournemouth.png';
import crystalpalaceLogo from '../assets/images/logos/crystalpalace.png';
import brentfordLogo from '../assets/images/logos/brentford.png';
import evertonLogo from '../assets/images/logos/everton.png';
import nottinghamLogo from '../assets/images/logos/nottingham.png';

// ข้อมูลจำลองตารางคะแนน 17 ทีม
const standingData = [
  { pos: 1, logo: mancityLogo, club: 'Manchester City', mp: 5, w: 5, d: 0, l: 0, gf: 15, ga: 2, gd: 13, pts: 15, form: ['W', 'W', 'W'] },
  { pos: 2, logo: arsenalLogo, club: 'Arsenal', mp: 5, w: 4, d: 1, l: 0, gf: 12, ga: 4, gd: 8, pts: 13, form: ['W', 'W', 'D'] },
  { pos: 3, logo: liverpoolLogo, club: 'Liverpool', mp: 5, w: 4, d: 1, l: 0, gf: 11, ga: 4, gd: 7, pts: 13, form: ['W', 'D', 'W'] },
  { pos: 4, logo: spursLogo, club: 'Tottenham Hotspur', mp: 5, w: 4, d: 0, l: 1, gf: 13, ga: 5, gd: 8, pts: 12, form: ['W', 'L', 'W'] },
  { pos: 5, logo: astonvillaLogo, club: 'Aston Villa', mp: 5, w: 4, d: 0, l: 1, gf: 10, ga: 6, gd: 4, pts: 12, form: ['L', 'W', 'W'] },
  { pos: 6, logo: brightonLogo, club: 'Brighton', mp: 5, w: 3, d: 1, l: 1, gf: 9, ga: 5, gd: 4, pts: 10, form: ['W', 'W', 'L'] },
  { pos: 7, logo: westhamLogo, club: 'West Ham', mp: 5, w: 3, d: 1, l: 1, gf: 8, ga: 5, gd: 3, pts: 10, form: ['D', 'W', 'W'] },
  { pos: 8, logo: newcastleLogo, club: 'Newcastle', mp: 5, w: 3, d: 0, l: 2, gf: 14, ga: 7, gd: 7, pts: 9, form: ['W', 'L', 'L'] },
  { pos: 9, logo: manchesterunitedLogo, club: 'Manchester United', mp: 5, w: 3, d: 0, l: 2, gf: 7, ga: 8, gd: -1, pts: 9, form: ['L', 'W', 'L'] },
  { pos: 10, logo: chelseaLogo, club: 'Chelsea', mp: 5, w: 2, d: 1, l: 2, gf: 6, ga: 6, gd: 0, pts: 7, form: ['W', 'D', 'L'] },
  { pos: 11, logo: crystalpalaceLogo, club: 'Crystal Palace', mp: 5, w: 2, d: 1, l: 2, gf: 5, ga: 6, gd: -1, pts: 7, form: ['L', 'D', 'W'] },
  { pos: 12, logo: fulhamLogo, club: 'Fulham', mp: 5, w: 2, d: 0, l: 3, gf: 4, ga: 10, gd: -6, pts: 6, form: ['W', 'L', 'W'] },
  { pos: 13, logo: brentfordLogo, club: 'Brentford', mp: 5, w: 1, d: 2, l: 2, gf: 7, ga: 8, gd: -1, pts: 5, form: ['D', 'L', 'D'] },
  { pos: 14, logo: nottinghamLogo, club: 'Nottingham Forest', mp: 5, w: 1, d: 1, l: 3, gf: 5, ga: 9, gd: -4, pts: 4, form: ['L', 'W', 'L'] },
  { pos: 15, logo: wolvesLogo, club: 'Wolves', mp: 5, w: 1, d: 0, l: 4, gf: 4, ga: 11, gd: -7, pts: 3, form: ['L', 'L', 'W'] },
  { pos: 16, logo: bournemouthLogo, club: 'Bournemouth', mp: 5, w: 0, d: 2, l: 3, gf: 3, ga: 9, gd: -6, pts: 2, form: ['D', 'L', 'D'] },
  { pos: 17, logo: evertonLogo, club: 'Everton', mp: 5, w: 0, d: 1, l: 4, gf: 2, ga: 12, gd: -10, pts: 1, form: ['L', 'D', 'L'] },
];

const Standing = () => {
  return (
    <div className="standing-page">
      <h2>Premier League Standings 2025/26</h2>
      <table className="standing-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th className="club-header">Club</th>
            <th>MP</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>GD</th>
            <th>Pts</th>
            <th>Form</th>
          </tr>
        </thead>
        <tbody>
          {standingData.map((team) => (
            <tr key={team.pos}>
              <td>{team.pos}</td>
              <td className="team-cell">
                {team.logo && <img src={team.logo} alt={team.club} className="team-logo-small" />}
                <span>{team.club}</span>
              </td>
              <td>{team.mp}</td>
              <td>{team.w}</td>
              <td>{team.d}</td>
              <td>{team.l}</td>
              <td>{team.gf}</td>
              <td>{team.ga}</td>
              <td>{team.gd}</td>
              <td className="points">{team.pts}</td>
              <td className="form-cell">
                {team.form.map((result, index) => (
                  <span key={index} className={`form-indicator form-${result.toLowerCase()}`}>{result}</span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Standing;