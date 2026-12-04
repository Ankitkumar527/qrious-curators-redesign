
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        <h2 className="logo">
          Qrious<span>Curators.</span>
        </h2>

        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "✕" : "☰"}
        </button>

        <div className={menu ? "nav-links show" : "nav-links"}>
          <a href="#home" onClick={() => setMenu(false)}>Home</a>
          <a href="#about" onClick={() => setMenu(false)}>About</a>
          <a href="#services" onClick={() => setMenu(false)}>Services</a>
          <a href="#portfolio" onClick={() => setMenu(false)}>Portfolio</a>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
          <a href="#contact" className="nav-button" onClick={() => setMenu(false)}>
            Let's Talk
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
