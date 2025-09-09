import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-card">
        <h2>About This Project</h2>
        <p>
          This website is a Premier League dashboard created using <strong>React</strong>, a popular JavaScript library for building user interfaces. 
          The project demonstrates key React concepts including:
        </p>
        <ul>
          <li><strong>Component-Based Architecture:</strong> Breaking down the UI into reusable components like Headers, Cards, and Tables.</li>
          <li><strong>Client-Side Routing:</strong> Using <code>react-router-dom</code> to navigate between pages without a full page reload, creating a smooth user experience.</li>
          <li><strong>State Management:</strong> (Although simple in this version) Handling data within components.</li>
          <li><strong>Styling:</strong> Applying modern CSS techniques for a responsive and visually appealing design.</li>
        </ul>
        <h3>Technology Stack</h3>
        <p>
          - React.js<br/>
          - Vite (Build Tool)<br/>
          - React Router DOM (Routing)<br/>
          - JavaScript (ES6+)<br/>
          - CSS3
        </p>
        <hr />
        <p className="credit">
          Developed by NutKunG And Kashizd as a coding practice project. 
          All data is for demonstration purposes only.
        </p>
      </div>
    </div>
  );
};

export default About;