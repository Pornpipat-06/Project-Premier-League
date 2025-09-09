import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// --- Import รูปภาพและโลโก้ ---
import mainArticleImage from '../assets/images/main-article.png';
import arsenalLogo from '../assets/images/logos/arsenal.png';
import nottinghamLogo from '../assets/images/logos/nottingham.png';
import bournemouthLogo from '../assets/images/logos/bournemouth.png';
import brightonLogo from '../assets/images/logos/brighton.png';
import evertonLogo from '../assets/images/logos/everton.png';
import astonvillaLogo from '../assets/images/logos/astonvilla.png';
import liverpoolLogo from '../assets/images/logos/liverpool.png';
import chelseaLogo from '../assets/images/logos/chelsea.png';
import manchesterunitedLogo from '../assets/images/logos/manchesterunited.svg';
import spursLogo from '../assets/images/logos/spurs.png';

// --- ข้อมูลสำหรับ Sidebar ---
const fixturesData = [
  { homeTeam: 'ARS', awayTeam: 'NOT', homeLogo: arsenalLogo, awayLogo: nottinghamLogo, time: '18:30' },
  { homeTeam: 'BOU', awayTeam: 'BHA', homeLogo: bournemouthLogo, awayLogo: brightonLogo, time: '21:00' },
  { homeTeam: 'EVE', awayTeam: 'AVL', homeLogo: evertonLogo, awayLogo: astonvillaLogo, time: '21:00' },
];

const resultsData = [
  { homeTeam: 'LIV', awayTeam: 'CHE', homeLogo: liverpoolLogo, awayLogo: chelseaLogo, score: '2 - 1' },
  { homeTeam: 'MUN', awayTeam: 'TOT', homeLogo: manchesterunitedLogo, awayLogo: spursLogo, score: '3 - 0' },
];


const Home = () => {
  return (
    <div className="home-page">
      {/* Main Content (Left Column) */}
      <div className="main-content-area">
        <div className="featured-article card">
          <img src={mainArticleImage} alt="Featured analysis" className="featured-image"/>
          <div className="article-text">
            <h3>Analysis: Donnarumma arrival continues Pep's goalkeeper evolution</h3>
            <p>Opta Analyst explain how replacing Ederson with the Italian could signal a tactical change for Man City.</p>
          </div>
        </div>
      </div>

      {/* Sidebar (Right Column) */}
      <aside className="sidebar-area">
        <div className="sidebar-box card">
          <h4>Fixtures</h4>
          <div className="fixture-list">
            {fixturesData.map((match, index) => (
              <div key={index} className="mini-match-row">
                <img src={match.homeLogo} alt={match.homeTeam} className="sidebar-team-logo" />
                <span className="team-name">{match.homeTeam}</span>
                <span className="match-info-box">{match.time}</span>
                <span className="team-name">{match.awayTeam}</span>
                <img src={match.awayLogo} alt={match.awayTeam} className="sidebar-team-logo" />
              </div>
            ))}
          </div>
          <Link to="/matches" className="view-all-link">View All</Link>
        </div>

        <div className="sidebar-box card">
          <h4>Latest Results</h4>
          <div className="result-list">
            {resultsData.map((match, index) => (
              <div key={index} className="mini-match-row">
                <img src={match.homeLogo} alt={match.homeTeam} className="sidebar-team-logo" />
                <span className="team-name">{match.homeTeam}</span>
                <span className="match-info-box score">{match.score}</span>
                <span className="team-name">{match.awayTeam}</span>
                <img src={match.awayLogo} alt={match.awayTeam} className="sidebar-team-logo" />
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Home;