import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx'; // 1. Import Footer เข้ามา
import Home from './pages/Home.jsx';
import Standing from './pages/Standing.jsx';
import Matches from './pages/Matches.jsx';
import Clubs from './pages/Clubs.jsx';
import About from './pages/About.jsx';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/standing" element={<Standing />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer /> {/* 2. เพิ่มคอมโพเนนต์ Footer ตรงนี้ */}
      </div>
    </Router>
  );
}

export default App;