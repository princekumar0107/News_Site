import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./menu.css";

function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo / Brand */}
      <div className="logo">Samachar 360</div>

      {/* Hamburger button (mobile) */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      {/* Links */}
      <div className={`nav-links ${isOpen ? "active" : ""}`}>
        <Link to="/" className="mylink" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/business" className="mylink" onClick={() => setIsOpen(false)}>Business</Link>
        <Link to="/technology" className="mylink" onClick={() => setIsOpen(false)}>Technology</Link>
        <Link to="/sports" className="mylink" onClick={() => setIsOpen(false)}>Sports</Link>
        <Link to="/politics" className="mylink" onClick={() => setIsOpen(false)}>Politics</Link>
      </div>
    </nav>
  );
}

export default Menu;






// import React from 'react'
// import {Link} from 'react-router-dom'
// import './menu.css'


// function Menu() {
//   return (
//     <>
//     <div className='menu'>
//     <Link to='/' className='mylink'>Home</Link>
//     <Link to='/business' className='mylink'>Business</Link>
//     <Link to='/technology' className='mylink'>Technology</Link>
//     <Link to='/sports' className='mylink'>Sports</Link>
//     <Link to='/politics' className='mylink'>Politics</Link>
//     </div>
//     </>
//   )
// }

// export default Menu