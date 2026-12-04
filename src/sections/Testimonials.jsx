
import "../styles/testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-heading">
        <p className="testimonials-tag">CLIENT FEEDBACK</p>
        <h2>What Our Clients <span>Say</span></h2>
        <p>Some words from people who have worked with us.</p>
      </div>

      <div className="testimonials-container">
        <div className="testimonial-card">
          <div className="quote">“</div>
          <p>
            The team understood our requirements and created a clean,
            modern website. We had a great experience working with them.
          </p>
          <h3>Rahul Sharma</h3>
          <span>Business Owner</span>
        </div>

        <div className="testimonial-card">
          <div className="quote">“</div>
          <p>
            Their creative ideas and attention to detail made our project
            look professional. The overall experience was smooth.
          </p>
          <h3>Priya Verma</h3>
          <span>Startup Founder</span>
        </div>

        <div className="testimonial-card">
          <div className="quote">“</div>
          <p>
            The design was simple, attractive and easy to use. I really
            appreciate the team's effort and support.
          </p>
          <h3>Amit Singh</h3>
          <span>Entrepreneur</span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
