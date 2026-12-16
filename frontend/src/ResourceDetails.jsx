
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ResourceDetails() {
  const { id } = useParams();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/resources/${id}`);

        if (!response.ok) {
          throw new Error("Resource not found.");
        }

        const data = await response.json();
        setResource(data.resource || data);
      } catch (err) {
        setError(err.message || "Unable to load resource details.");
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const getCategoryName = (category) => {
    const names = {
      Rights: "Women's Rights",
      Scheme: "Government Schemes",
      Helpline: "Helplines",
      Organization: "Support Organizations"
    };

    return names[category] || category;
  };

  if (loading) {
    return (
      <main className="hv-resource-details">
        <div className="hv-details-message">
          Loading resource details...
        </div>
      </main>
    );
  }

  if (error || !resource) {
    return (
      <main className="hv-resource-details">
        <div className="hv-details-message">
          <h2>Resource Not Found</h2>
          <p>{error || "The requested resource is unavailable."}</p>
          <Link to="/resources" className="hv-details-back">
            ← Back to Resources
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="hv-resource-details">

      <section className="hv-details-hero">
        <span className="hv-section-label">HER VOICE • HER RIGHTS</span>
        <h1>Resource Details</h1>
        <p>Learn more about available information and support.</p>
      </section>

      <section className="hv-details-container">

        <article className="hv-details-card">

          <span className="hv-details-category">
            {getCategoryName(resource.category)}
          </span>

          <h2>{resource.title}</h2>

          <div className="hv-details-divider"></div>

          <h3>About This Resource</h3>
          <p className="hv-details-description">
            {resource.description}
          </p>

          {resource.contactNumber && (
            <div className="hv-details-info">
              <span className="hv-details-info-icon">☎</span>
              <div>
                <h4>Contact Number</h4>
                <a href={`tel:${resource.contactNumber}`}>
                  {resource.contactNumber}
                </a>
              </div>
            </div>
          )}

          {resource.websiteLink && (
            <div className="hv-details-info">
              <span className="hv-details-info-icon">🌐</span>
              <div>
                <h4>Official Website</h4>
                <a
                  href={resource.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Website →
                </a>
              </div>
            </div>
          )}

          {resource.dateAdded && (
            <div className="hv-details-date">
              Added on:{" "}
              {new Date(resource.dateAdded).toLocaleDateString("en-IN")}
            </div>
          )}

          <Link to="/resources" className="hv-details-back">
            ← Back to All Resources
          </Link>

        </article>

      </section>

    </main>
  );
}

export default ResourceDetails;
