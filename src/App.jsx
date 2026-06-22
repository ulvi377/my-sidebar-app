import React, { useState } from 'react';
import { 
  FaHome, FaInfoCircle, FaCopy, 
  FaBriefcase, FaQuestionCircle, 
  FaEnvelope, FaTimes,
  FaAlignLeft 
} from 'react-icons/fa';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { text: 'Home', icon: <FaHome />, hasSub: true },
    { text: 'About', icon: <FaInfoCircle />, hasSub: false },
    { text: 'Pages', icon: <FaCopy />, hasSub: true },
    { text: 'Portfolio', icon: <FaBriefcase />, hasSub: false },
    { text: 'FAQ', icon: <FaQuestionCircle />, hasSub: false },
    { text: 'Contact', icon: <FaEnvelope />, hasSub: false },
  ];

  return (
    <div className="d-flex wrapper">
      
      {/* SIDEBAR (SOL MENYU) */}
      <div className={`sidebar-wrapper text-white ${
        isOpen ? 'show' : ''
      }`}>
        <div className="p-4">
          <h3 className="m-0 fw-normal fs-4">Bootstrap Sidebar</h3>
        </div>
        
        <div className="px-4 py-2 text-white-50 small">
          Dummy Heading
        </div>

        <ul className="list-unstyled px-2">
          {menuItems.map((item, index) => (
            <li key={index} className="mb-1">
              <a href="#" className="nav-link text-white 
                d-flex justify-content-between 
                align-items-center p-2 rounded hover-effect">
                <span className="d-flex align-items-center gap-3">
                  {item.icon} {item.text}
                </span>
                {item.hasSub && <span className="small">▼</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* ƏSAS SAHƏ */}
      <div className="main-content-wrapper flex-grow-1 bg-light">
        
        {/* YUXARIDAKI NAVBAR */}
        <nav className="navbar navbar-expand bg-white 
          shadow-sm m-4 p-2 rounded d-flex justify-content-between align-items-center">
          
          {/* Firuzyi Rəngli Kitabxana/Siyahı Düyməsi */}
          <button 
            className="btn d-flex align-items-center justify-content-center p-2 text-white" 
            onClick={toggleSidebar}
            style={{ 
              backgroundColor: '#2ca6b3', 
              border: 'none',
              borderRadius: '4px',
              fontSize: '18px',
              width: '38px',
              height: '34px'
            }}
          >
            <FaAlignLeft />
          </button>
          
          <ul className="navbar-nav gap-3 text-secondary">
            <li className="nav-item"><a href="#" className="nav-link p-0 text-muted">page 1</a></li>
            <li className="nav-item"><a href="#" className="nav-link p-0 text-muted">page 2</a></li>
            <li className="nav-item"><a href="#" className="nav-link p-0 text-muted">page 3</a></li>
            <li className="nav-item"><a href="#" className="nav-link p-0 text-muted">page 4</a></li>
          </ul>
        </nav>

        {/* ORTADAKI KART */}
        <div className="p-4 d-flex justify-content-center">
          <div className="bg-white p-5 rounded shadow-sm card-box my-4">
            
            <div className="d-flex align-items-center 
              justify-content-center gap-4 flex-wrap">
              
              {/* Ortası Boş Dairəli React Loqosu */}
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="-11.5 -10.23174 23 20.46348" 
                style={{ width: '160px' }}
              >
                <circle cx="0" cy="0" r="2.05" stroke="#555555" strokeWidth="0.8" fill="none"/>
                <g stroke="#555555" strokeWidth="0.8" fill="none">
                  <ellipse rx="11" ry="4.2"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                  <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                </g>
              </svg>

              {/* Ultra Nazik Şriftli reactstrap Yazısı */}
              <h1 
                className="text-dark m-0" 
                style={{ 
                  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                  letterSpacing: '-3px',
                  fontWeight: '100',
                  fontSize: '4.6rem',
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale'
                }}
              >
                reactstrap
              </h1>
            </div>

            <p className="lead text-muted text-center mt-4 fs-4">
              Responsive Sidebar Template
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;