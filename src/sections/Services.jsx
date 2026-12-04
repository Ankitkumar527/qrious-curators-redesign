
import "../styles/services.css";

function Services() {
  return (
    <section className="services" id="services">

      <div className="services-heading">
        <p className="services-tag">WHAT WE DO</p>

        <h2>
          Our <span>Services</span>
        </h2>

        <p className="services-description">
          We provide creative digital solutions to help
          businesses grow and build their online presence.
        </p>
      </div>

      <div className="services-container">

        <div className="service-card">
          <span className="service-number">01</span>
          <h3>Web Development</h3>
          <p>
            We create modern, responsive and user-friendly
            websites for businesses.
          </p>
          <a href="#contact">Learn More →</a>
        </div>

        <div className="service-card">
          <span className="service-number">02</span>
          <h3>UI/UX Design</h3>
          <p>
            We design attractive and simple user interfaces
            for better user experiences.
          </p>
          <a href="#contact">Learn More →</a>
        </div>

        <div className="service-card">
          <span className="service-number">03</span>
          <h3>Digital Marketing</h3>
          <p>
            We help brands reach more people through
            creative digital marketing strategies.
          </p>
          <a href="#contact">Learn More →</a>
        </div>

        <div className="service-card">
          <span className="service-number">04</span>
          <h3>Branding</h3>
          <p>
            We help businesses build a strong identity
            with creative branding solutions.
          </p>
          <a href="#contact">Learn More →</a>
        </div>

      </div>

    </section>
  );
}

export default Services;
