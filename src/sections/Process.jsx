
import "../styles/process.css";

function Process() {
  return (
    <section className="process" id="process">

      <div className="process-heading">
        <p className="process-tag">HOW WE WORK</p>

        <h2>
          Our Working <span>Process</span>
        </h2>

        <p>
          We follow a simple process to turn your ideas
          into successful digital experiences.
        </p>
      </div>

      <div className="process-container">

        <div className="process-card">
          <span>01</span>
          <h3>Research</h3>
          <p>
            First, we understand your business,
            goals and project requirements.
          </p>
        </div>

        <div className="process-card">
          <span>02</span>
          <h3>Planning</h3>
          <p>
            We create a clear plan and strategy
            according to your requirements.
          </p>
        </div>

        <div className="process-card">
          <span>03</span>
          <h3>Development</h3>
          <p>
            We build your project using modern
            tools and technologies.
          </p>
        </div>

        <div className="process-card">
          <span>04</span>
          <h3>Delivery</h3>
          <p>
            We test the final product and deliver
            a quality solution.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Process;
