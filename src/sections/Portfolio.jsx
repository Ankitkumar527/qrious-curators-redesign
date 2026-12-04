
import "../styles/portfolio.css";

function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-heading">
        <p className="portfolio-tag">OUR RECENT WORK</p>
        <h2>Our Creative <span>Portfolio</span></h2>
        <p>
          Take a look at some of our recent projects and creative work.
        </p>
      </div>

      <div className="portfolio-container">
        <div className="portfolio-card">
          <div className="portfolio-image project-one">
            <span>01</span>
          </div>
          <div className="portfolio-info">
            <h3>Business Website</h3>
            <p>Web Development</p>
          </div>
        </div>

        <div className="portfolio-card">
          <div className="portfolio-image project-two">
            <span>02</span>
          </div>
          <div className="portfolio-info">
            <h3>Creative Design</h3>
            <p>UI/UX Design</p>
          </div>
        </div>

        <div className="portfolio-card">
          <div className="portfolio-image project-three">
            <span>03</span>
          </div>
          <div className="portfolio-info">
            <h3>Digital Branding</h3>
            <p>Branding</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
