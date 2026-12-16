
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.subject.trim() || !form.message.trim()) {
      return;
    }

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <main className="hv-contact-page">

      <section className="hv-contact-hero">
        <span className="hv-section-label">WE ARE HERE FOR YOU</span>
        <h1>Contact Us</h1>
        <p>
          Have a question or suggestion? We would love to hear from you.
        </p>
      </section>

      <section className="hv-contact-container">

        <div className="hv-contact-info">
          <span className="hv-section-label">GET IN TOUCH</span>

          <h2>Let's Start A Conversation</h2>

          <p>
            HerVoice aims to make women's awareness and support
            information easier to access. Share your thoughts,
            questions or suggestions with us.
          </p>

          <div className="hv-contact-info-card">
            <span>💗</span>
            <div>
              <h3>Our Purpose</h3>
              <p>Awareness, equality and empowerment.</p>
            </div>
          </div>

          <div className="hv-contact-info-card">
            <span>📚</span>
            <div>
              <h3>Explore Resources</h3>
              <p>Find information about rights, schemes and support.</p>
            </div>
          </div>

          <div className="hv-contact-info-card">
            <span>🤝</span>
            <div>
              <h3>Stay Connected</h3>
              <p>Your feedback helps us improve this platform.</p>
            </div>
          </div>
        </div>

        <div className="hv-contact-form-card">

          <h2>Send Us A Message</h2>
          <p>Fill in the details below.</p>

          {submitted && (
            <div className="hv-contact-success">
              Thank you! Your message has been recorded in this form.
              Please note that this demo does not send or store messages.
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Enter message subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="hv-contact-submit">
              Submit Message →
            </button>

          </form>
        </div>

      </section>

      <section className="hv-contact-bottom">
        <h2>Every Voice Deserves To Be Heard</h2>
        <p>
          Together, we can encourage awareness and create a more
          supportive environment for women.
        </p>
        <Link to="/resources" className="hv-primary-btn">
          Explore Resources →
        </Link>
      </section>

    </main>
  );
}

export default Contact;
