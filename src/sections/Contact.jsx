
import "../styles/contact.css";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Thank you! Your message has been received.");
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <p className="contact-tag">GET IN TOUCH</p>
        <h2>Let's Work <span>Together</span></h2>
        <p>Have a project in mind? We would love to hear from you.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Talk About Your Project</h3>
          <p>
            Tell us about your ideas and requirements. We will try our
            best to help you find the right digital solution.
          </p>

          <div className="contact-detail">
            <h4>Email</h4>
            <p>hello@qriouscurators.com</p>
          </div>

          <div className="contact-detail">
            <h4>Location</h4>
            <p>India</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea placeholder="Your Message" rows="5" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
