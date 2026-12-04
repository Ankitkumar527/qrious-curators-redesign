
import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-tag">
          WELCOME TO QRIOUS CURATORS
        </p>

        <h1>
          We Create <span>Digital</span>
          <br />
          Experiences That Matter.
        </h1>

        <p className="hero-description">
          We help businesses grow with creative ideas,
          modern technology and innovative digital solutions.
        </p>

        <div className="hero-buttons">

          <a href="#services" className="hero-btn">
            Explore Services
          </a>

          <a href="#contact" className="hero-link">
            Let's Talk →
          </a>

        </div>

      </div>

      <div className="hero-design">

        <div className="design-circle">
          <span>Q</span>
        </div>

        <p>CREATIVE THINKING</p>

      </div>

    </section>
  );
}

export default Hero;
