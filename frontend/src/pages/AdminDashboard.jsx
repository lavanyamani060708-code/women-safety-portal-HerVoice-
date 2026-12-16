
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const initialForm = {
  title: "",
  category: "Rights",
  description: "",
  contactNumber: "",
  websiteLink: ""
};

const categoryNames = {
  Rights: "Women's Rights",
  Scheme: "Government Schemes",
  Helpline: "Helplines",
  Organization: "Support Organizations"
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("adminToken");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/admin");
  };

  const handleUnauthorized = (response) => {
    if (response.status === 401 || response.status === 403) {
      logout();
      return true;
    }
    return false;
  };

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/resources`);

      if (!response.ok) {
        throw new Error("Unable to fetch resources.");
      }

      const data = await response.json();
      setResources(Array.isArray(data) ? data : data.resources || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin");
      return;
    }

    fetchResources();
  }, []);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const url = editingId
        ? `${API_URL}/resources/${editingId}`
        : `${API_URL}/resources`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: authHeaders,
        body: JSON.stringify(form)
      });

      if (handleUnauthorized(response)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save resource.");
      }

      setSuccess(
        editingId
          ? "Resource updated successfully."
          : "Resource added successfully."
      );

      resetForm();
      await fetchResources();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (resource) => {
    setEditingId(resource._id);

    setForm({
      title: resource.title || "",
      category: resource.category || "Rights",
      description: resource.description || "",
      contactNumber: resource.contactNumber || "",
      websiteLink: resource.websiteLink || ""
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/resources/${id}`, {
        method: "DELETE",
        headers: authHeaders
      });

      if (handleUnauthorized(response)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete resource.");
      }

      setSuccess("Resource deleted successfully.");
      await fetchResources();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="hv-admin-dashboard">

      <section className="hv-dashboard-header">
        <div>
          <span className="hv-section-label">HERVOICE ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Manage women's awareness and support resources.</p>
        </div>

        <button
          type="button"
          className="hv-dashboard-logout"
          onClick={logout}
        >
          Logout
        </button>
      </section>

      <section className="hv-dashboard-content">

        <div className="hv-dashboard-stats">
          <div className="hv-dashboard-stat-card">
            <span>Total Resources</span>
            <h2>{resources.length}</h2>
          </div>

          <div className="hv-dashboard-stat-card">
            <span>Women's Rights</span>
            <h2>{resources.filter(r => r.category === "Rights").length}</h2>
          </div>

          <div className="hv-dashboard-stat-card">
            <span>Government Schemes</span>
            <h2>{resources.filter(r => r.category === "Scheme").length}</h2>
          </div>

          <div className="hv-dashboard-stat-card">
            <span>Helplines</span>
            <h2>{resources.filter(r => r.category === "Helpline").length}</h2>
          </div>
        </div>

        <div className="hv-dashboard-form-card">

          <h2>{editingId ? "Edit Resource" : "Add New Resource"}</h2>

          <p>
            {editingId
              ? "Update the selected resource information."
              : "Enter the details to add a new awareness resource."}
          </p>

          {error && <div className="hv-admin-error">{error}</div>}
          {success && <div className="hv-admin-success">{success}</div>}

          <form onSubmit={handleSubmit}>

            <label htmlFor="resource-title">Resource Title</label>
            <input
              id="resource-title"
              type="text"
              name="title"
              placeholder="Enter resource title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <label htmlFor="resource-category">Category</label>
            <select
              id="resource-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="Rights">Women's Rights</option>
              <option value="Scheme">Government Schemes</option>
              <option value="Helpline">Helplines</option>
              <option value="Organization">Support Organizations</option>
            </select>

            <label htmlFor="resource-description">Description</label>
            <textarea
              id="resource-description"
              name="description"
              rows="4"
              placeholder="Enter resource description (minimum 20 characters)"
              value={form.description}
              onChange={handleChange}
              minLength="20"
              required
            />

            <label htmlFor="resource-contact">Contact Number</label>
            <input
              id="resource-contact"
              type="text"
              name="contactNumber"
              placeholder="Enter contact number"
              value={form.contactNumber}
              onChange={handleChange}
            />

            <label htmlFor="resource-website">Website Link</label>
            <input
              id="resource-website"
              type="url"
              name="websiteLink"
              placeholder="https://example.com"
              value={form.websiteLink}
              onChange={handleChange}
            />

            <div className="hv-dashboard-form-actions">
              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Resource"
                    : "Add Resource"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="hv-dashboard-cancel"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>

          </form>
        </div>

        <div className="hv-dashboard-table-card">

          <div className="hv-dashboard-table-heading">
            <div>
              <h2>Manage Resources</h2>
              <p>View, edit or delete existing resources.</p>
            </div>

            <button type="button" onClick={fetchResources}>
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="hv-dashboard-loading">Loading resources...</p>
          ) : resources.length === 0 ? (
            <p className="hv-dashboard-loading">No resources available.</p>
          ) : (
            <div className="hv-dashboard-table-wrapper">
              <table className="hv-dashboard-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {resources.map((resource, index) => (
                    <tr key={resource._id}>
                      <td>{index + 1}</td>
                      <td>{resource.title}</td>
                      <td>{categoryNames[resource.category] || resource.category}</td>
                      <td>
                        <div className="hv-dashboard-actions">
                          <button
                            type="button"
                            className="hv-edit-btn"
                            onClick={() => handleEdit(resource)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="hv-delete-btn"
                            onClick={() => handleDelete(resource._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;
