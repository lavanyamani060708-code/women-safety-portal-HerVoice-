
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="hv-home">

      {/* HERO SECTION */}
      <section className="hv-hero">
        <div className="hv-hero-content">
          <span className="hv-hero-tag">
            WOMEN SUPPORT AND AWARENESS PORTAL
          </span>

          <h1>
            Empowering Women Through
            <span> Awareness and Support</span>
          </h1>

          <p>
            HerVoice is a platform dedicated to helping women discover
            their rights, government schemes, helplines and support
            organizations. Knowledge creates confidence, and every
            woman deserves access to support.
          </p>

          <div className="hv-hero-buttons">
            <Link to="/resources" className="hv-primary-btn">
              Explore Resources →
            </Link>

            <Link to="/about" className="hv-secondary-btn">
              Learn About Us
            </Link>
          </div>

          <p className="hv-hero-note">
            Your voice matters. Your rights matter. You matter.
          </p>
        </div>

        <div className="hv-hero-visual">
          <div className="hv-hero-circle">
            <div className="hv-hero-symbol">♀</div>
            <span>HerVoice</span>
            <p>
              Awareness, Equality,
              Empowerment and Support
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="hv-intro">
        <span className="hv-section-label">
          WELCOME TO H ERVOICE
        </span>

        <h2>Knowledge Is The First Step Towards Empowerment</h2>

        <p>
          Every woman should know her rights and have access to
          reliable information and support. HerVoice brings
          important awareness resources together in one place
          to make information easier to discover and understand.
        </p>
      </section>

      {/* RESOURCE CATEGORIES */}
      <section className="hv-categories">
        <div className="hv-section-heading">
          <span className="hv-section-label">
            EXPLORE OUR PLATFORM
          </span>

          <h2>Awareness Resources</h2>

          <p>
            Discover information and support across important
            areas of women's empowerment.
          </p>
        </div>

        <div className="hv-category-grid">

          <div className="hv-category-card">
            <div className="hv-category-icon">⚖️</div>
            <h3>Women's Rights</h3>
            <p>
              Understand women's legal rights, equality,
              protection and opportunities.
            </p>
            <Link to="/resources">
              Explore Resources →
            </Link>
          </div>

          <div className="hv-category-card">
            <div className="hv-category-icon">📋</div>
            <h3>Government Schemes</h3>
            <p>
              Discover government initiatives and schemes
              designed to support women.
            </p>
            <Link to="/resources">
              Explore Resources →
            </Link>
          </div>

          <div className="hv-category-card">
            <div className="hv-category-icon">☎️</div>
            <h3>Helplines</h3>
            <p>
              Find important helpline numbers and emergency
              assistance information.
            </p>
            <Link to="/resources">
              Explore Resources →
            </Link>
          </div>

          <div className="hv-category-card">
            <div className="hv-category-icon">🤝</div>
            <h3>Support Organizations</h3>
            <p>
              Learn about organizations that provide legal,
              social and other support.
            </p>
            <Link to="/resources">
              Explore Resources →
            </Link>
          </div>

        </div>
      </section>

      {/* WHY H ERVOICE */}
      <section className="hv-why">
        <div className="hv-section-heading">
          <span className="hv-section-label">
            WHY H ERVOICE
          </span>

          <h2>Making Awareness Accessible</h2>

          <p>
            We aim to make useful information easier to find
            through a simple and accessible platform.
          </p>
        </div>

        <div className="hv-feature-grid">

          <div className="hv-feature-card">
            <div>📚</div>
            <h3>Reliable Information</h3>
            <p>
              Explore educational resources about women's
              rights, schemes and support services.
            </p>
          </div>

          <div className="hv-feature-card">
            <div>🔎</div>
            <h3>Easy Discovery</h3>
            <p>
              Search and filter resources to find information
              based on your needs.
            </p>
          </div>

          <div className="hv-feature-card">
            <div>💗</div>
            <h3>Empowerment</h3>
            <p>
              Encourage awareness, confidence and informed
              decisions through knowledge.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="hv-cta">
        <h2>Your Awareness Can Make A Difference</h2>

        <p>
          Take a step towards knowledge. Explore the available
          resources and learn more about the support services
          available for women.
        </p>

        <Link to="/resources" className="hv-primary-btn">
          Explore All Resources →
        </Link>
      </section>

    </main>
  );
}

export default Home;
