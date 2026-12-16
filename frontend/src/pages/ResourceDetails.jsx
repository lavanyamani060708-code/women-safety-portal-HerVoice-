import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(`${API_URL}/resources/${id}`);

        if (!response.ok) {
          throw new Error("Resource not found.");
        }

        const data = await response.json();
        setResource(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const categoryNames = {
    Rights: "Women's Rights",
    Scheme: "Government Schemes",
    Helpline: "Helplines",
    Organization: "Support Organizations"
  };

  if (loading) return <div>Loading resource...</div>;

  if (error || !resource) {
    return (
      <div className="hv-details-page">
        <h2>Resource Not Found</h2>
        <p>{error}</p>
        <Link to="/resources">Back to Resources</Link>
      </div>
    );
  }

  return (
    <div className="hv-details-page">
      <div className="hv-details-card">
        <span>
          {categoryNames[resource.category] || resource.category}
        </span>

        <h1>{resource.title}</h1>
        <p>{resource.description}</p>

        {resource.contactNumber && (
          <p>
            Contact: <a href={`tel:${resource.contactNumber}`}>
              {resource.contactNumber}
            </a>
          </p>
        )}

        {resource.websiteLink && (
          <p>
            Website:{" "}
            <a href={resource.websiteLink} target="_blank" rel="noreferrer">
              Visit Official Website
            </a>
          </p>
        )}

        <Link to="/resources">Back to Resources</Link>
      </div>
    </div>
  );
}

export default ResourceDetails;
