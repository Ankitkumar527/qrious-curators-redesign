
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>Qrious<span>Curators.</span></h2>
          <p>
            We create modern digital experiences with creativity,
            technology and innovation.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: hello@qriouscurators.com</p>
          <p>Location: India</p>
          <a href="#contact" className="footer-button">
            Let's Talk
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Qrious Curators. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
