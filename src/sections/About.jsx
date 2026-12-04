
import "../styles/about.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-left">

        <p className="about-tag">ABOUT OUR AGENCY</p>

        <h2>
          We Turn Ideas Into
          <span> Digital Reality.</span>
        </h2>

        <p className="about-description">
          Qrious Curators is a creative digital agency
          focused on building modern websites and
          digital experiences for growing businesses.
        </p>

        <p className="about-description">
          We believe in creativity, innovation and
          technology to create meaningful solutions
          that help brands grow.
        </p>

        <a href="#services" className="about-btn">
          Discover More →
        </a>

      </div>

      <div className="about-right">

        <div className="about-card">
          <h3>01</h3>
          <h4>Creative Thinking</h4>
          <p>Fresh ideas for every digital challenge.</p>
        </div>

        <div className="about-card">
          <h3>02</h3>
          <h4>Modern Technology</h4>
          <p>Building with modern tools and technology.</p>
        </div>

        <div className="about-card">
          <h3>03</h3>
          <h4>Quality Work</h4>
          <p>Focused on quality and better experiences.</p>
        </div>

      </div>

    </section>
  );
}

export default About;
