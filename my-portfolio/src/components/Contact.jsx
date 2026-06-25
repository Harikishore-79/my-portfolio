import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <h2>Contact Me</h2>

        <p>
          I'm open to opportunities as a Java Backend Developer.
          Feel free to connect with me.
        </p>

        <div className="contact-links">

          <a href="mailto:yourmail@gmail.com">
            Email
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/"
            target="_blank"
          >
            GitHub
          </a>

        </div>

      </div>


      <footer>
        <p>
          © 2026 Hari Kishore. All Rights Reserved.
        </p>
      </footer>

    </section>
  );
}

export default Contact;