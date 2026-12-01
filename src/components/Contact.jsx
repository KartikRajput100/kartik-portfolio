
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <p className="contact-subtitle">GET IN TOUCH</p>

        <h2>Let's Work Together</h2>

        <p className="contact-description">
          Have a project or an opportunity? Feel free to contact me.
          I would love to connect with you.
        </p>

        <div className="contact-details">

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:rajputkartik571@gmail.com">
              rajputkartik571@gmail.com
            </a>
          </p>

          <p>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/KartikRajput100"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit My GitHub
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/kartik-rajput-996358197/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
          </p>

        </div>

        <a
          href="mailto:rajputkartik571@gmail.com"
          className="contact-button"
        >
          Send Me an Email
        </a>

      </div>
    </section>
  );
}

export default Contact;
