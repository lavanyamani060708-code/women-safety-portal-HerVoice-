
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const categories = [
  { value: "All", label: "All Resources" },
  { value: "Rights", label: "Women's Rights" },
  { value: "Scheme", label: "Government Schemes" },
  { value: "Helpline", label: "Helplines" },
  { value: "Organization", label: "Support Organizations" }
];

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/resources`);

        if (!response.ok) {
          throw new Error("Unable to load resources.");
        }

        const data = await response.json();

        setResources(Array.isArray(data) ? data : data.resources || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesCategory =
        category === "All" || resource.category === category;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        resource.title?.toLowerCase().includes(searchText) ||
        resource.description?.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [resources, search, category]);

  const getCategoryName = (value) => {
    const found = categories.find((item) => item.value === value);
    return found ? found.label : value;
  };

  return (
    <main className="hv-resources-page">

      <section className="hv-resources-hero">
        <span className="hv-section-label">HER VOICE • HER RIGHTS</span>
        <h1>Explore Our Resources</h1>
        <p>
          Find useful information about women's rights, government
          schemes, helplines and organizations offering support.
        </p>
      </section>

      <section className="hv-resources-content">

        <div className="hv-resources-heading">
          <div>
            <span className="hv-section-label">INFORMATION AND SUPPORT</span>
            <h2>Available Resources</h2>
            <p>Discover information that can help you make informed decisions.</p>
          </div>

          <span className="hv-resource-count">
            {filteredResources.length} Resources
          </span>
        </div>

        <div className="hv-resource-filters">

          <input
            type="text"
            className="hv-resource-search"
            placeholder="Search resources by title or keyword..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            className="hv-resource-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

        </div>

        {loading && (
          <div className="hv-resources-message">
            <p>Loading resources...</p>
          </div>
        )}

        {!loading && error && (
          <div className="hv-resources-message hv-resources-error">
            <h3>Unable to load resources</h3>
            <p>{error}</p>
            <p>Please check whether the backend server is running.</p>
          </div>
        )}

        {!loading && !error && filteredResources.length === 0 && (
          <div className="hv-resources-message">
            <h3>No resources found</h3>
            <p>Try another search word or select a different category.</p>
          </div>
        )}

        {!loading && !error && filteredResources.length > 0 && (
          <div className="hv-resource-grid">
            {filteredResources.map((resource) => (
              <article className="hv-resource-card" key={resource._id}>

                <span className="hv-resource-category">
                  {getCategoryName(resource.category)}
                </span>

                <h3>{resource.title}</h3>

                <p className="hv-resource-description">
                  {resource.description}
                </p>

                <div className="hv-resource-card-footer">
                  <Link
                    to={`/resources/${resource._id}`}
                    className="hv-resource-details-btn"
                  >
                    View Details →
                  </Link>
                </div>

              </article>
            ))}
          </div>
        )}

      </section>

      <section className="hv-resources-bottom">
        <h2>Knowledge Is Power</h2>
        <p>
          Stay informed, understand your rights and explore the
          support available to you.
        </p>
        <Link to="/about" className="hv-primary-btn">
          Learn More About HerVoice →
        </Link>
      </section>

    </main>
  );
}

export default Resources;
