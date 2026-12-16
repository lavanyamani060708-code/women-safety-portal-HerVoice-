
import React from "react";
import { Link } from "react-router-dom";

function About() {
  const objectives = [
    {
      icon: "⚖️",
      title: "Promote Legal Awareness",
      description:
        "Help women understand their fundamental rights, legal protections and available support."
    },
    {
      icon: "🏛️",
      title: "Share Government Schemes",
      description:
        "Provide information about government initiatives and welfare schemes for women."
    },
    {
      icon: "📞",
      title: "Provide Helpline Information",
      description:
        "Make important support and emergency contact information easier to find."
    },
    {
      icon: "🤝",
      title: "Connect Support Organizations",
      description:
        "Introduce organizations that offer guidance, assistance and legal support."
    }
  ];

  return (
    <main className="hv-about">

      {/* PAGE HERO */}
      <section className="hv-about-hero">
        <span>ABOUT OUR PLATFORM</span>
        <h1>About HerVoice</h1>
        <p>
          An information platform dedicated to women's awareness,
          rights, safety and empowerment.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="hv-about-intro">
        <div className="hv-about-intro-content">
          <span className="hv-section-label">WHO WE ARE</span>
          <h2>Creating Awareness, Encouraging Empowerment</h2>

          <p>
            HerVoice is a Women Support and Awareness Portal
            developed to make important information accessible
            through a single platform.
          </p>

          <p>
            The platform brings together information about
            women's rights, government schemes, helplines and
            support organizations. Visitors can explore resources
            and discover useful official websites and contact details.
          </p>

          <p>
            Our aim is to encourage awareness and help women
            make informed decisions by providing organized
            and accessible information.
          </p>

          <Link to="/resources" className="hv-primary-btn">
            Explore Resources →
          </Link>
        </div>

        <div className="hv-about-highlight">
          <div className="hv-about-highlight-icon">♀</div>
          <h3>Every Voice Deserves to Be Heard</h3>
          <p>
            Awareness is an important step towards equality,
            confidence and independence.
          </p>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="hv-about-purpose">
        <div className="hv-purpose-card">
          <span>🌸</span>
          <h2>Our Vision</h2>
          <p>
            To create a more informed and supportive environment
            where women can access important information about
            their rights, safety and opportunities.
          </p>
        </div>

        <div className="hv-purpose-card">
          <span>🎯</span>
          <h2>Our Mission</h2>
          <p>
            To organize and share reliable awareness resources
            through an accessible digital platform that connects
            visitors with useful information and support services.
          </p>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="hv-about-objectives">
        <div className="hv-section-heading">
          <span className="hv-section-label">WHAT WE AIM TO DO</span>
          <h2>Our Objectives</h2>
          <p>
            Four important areas that guide the HerVoice platform.
          </p>
        </div>

        <div className="hv-objective-grid">
          {objectives.map((item, index) => (
            <article className="hv-objective-card" key={index}>
              <div>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PLATFORM VALUES */}
      <section className="hv-about-values">
        <h2>Our Core Values</h2>

        <div className="hv-values-list">
          <span>Awareness</span>
          <span>Equality</span>
          <span>Accessibility</span>
          <span>Respect</span>
          <span>Empowerment</span>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="hv-about-cta">
        <h2>Knowledge Makes a Difference</h2>
        <p>
          Start exploring the information and support resources
          available through HerVoice.
        </p>

        <Link to="/resources" className="hv-primary-btn">
          View All Resources →
        </Link>
      </section>

    </main>
  );
}

export default About;
