import { useState, useEffect } from "react";
import axios from "axios";
import "./management.css";

const SectionManagement = () => {
  const [sections, setSections] = useState([]);

  const [form, setForm] = useState({
    section: "",
    yearLevel: "",
    program: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setToast({
        show: false,
        message: "",
        type: "success",
      });
    }, 2500);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // FETCH
  const fetchSections = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sections");
      setSections(res.data);
    } catch (err) {
      console.log(err);
      showToast("Failed to fetch sections", "error");
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  // ADD
  const addSection = async () => {
    try {
      await axios.post("http://localhost:5000/api/sections", {
        section: form.section,
        year_level: form.yearLevel,
        program: form.program,
      });

      fetchSections();

      setForm({
        section: "",
        yearLevel: "",
        program: "",
      });

      showToast("Section added successfully!");
    } catch (err) {
      console.log(err);
      showToast("Failed to add section", "error");
    }
  };

  // START EDIT
  const startEdit = (section) => {
    setEditingId(section.id);

    setForm({
      section: section.section,
      yearLevel: section.year_level,
      program: section.program,
    });
  };

  // UPDATE
  const updateSection = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/sections/${editingId}`,
        {
          section: form.section,
          year_level: form.yearLevel,
          program: form.program,
        }
      );

      fetchSections();

      setEditingId(null);

      setForm({
        section: "",
        yearLevel: "",
        program: "",
      });

      showToast("Section updated successfully!");
    } catch (err) {
      console.log(err);
      showToast("Failed to update section", "error");
    }
  };

  // DELETE MODAL
  const openDeleteModal = (section) => {
    setSelectedSection(section);
    setShowDeleteModal(true);
  };

  // CONFIRM DELETE
  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/sections/${selectedSection.id}`
      );

      fetchSections();

      setShowDeleteModal(false);
      setSelectedSection(null);

      showToast("Section deleted successfully!");
    } catch (err) {
      console.log(err);
      showToast("Failed to delete section", "error");
    }
  };

  return (
    <div className="management-page">
      <div className="card">

        {toast.show && (
          <div className={`toast ${toast.type}`}>
            {toast.message}
          </div>
        )}

        <h3>Section Management</h3>

        {/* FORM */}
        <div className="form-grid">

          <input
            name="program"
            placeholder="Program"
            value={form.program}
            onChange={handleChange}
          />

          <input
            name="yearLevel"
            placeholder="Year Level"
            value={form.yearLevel}
            onChange={handleChange}
          />

          <input
            name="section"
            placeholder="Section"
            value={form.section}
            onChange={handleChange}
          />

        </div>

        {/* BUTTON */}
        {editingId ? (
          <button
            className="primary-btn"
            onClick={updateSection}
          >
            Update Section
          </button>
        ) : (
          <button
            className="primary-btn"
            onClick={addSection}
          >
            + Add Section
          </button>
        )}

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Program</th>
                <th>Year Level</th>
                <th>Section</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sections.map((s) => (
                <tr key={s.id}>
                  <td>{s.program}</td>
                  <td>{s.year_level}</td>
                  <td>{s.section}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(s)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => openDeleteModal(s)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* DELETE MODAL */}
        {showDeleteModal && (
          <div className="modal-overlay">
            <div className="modal-box">

              <h3>⚠ Delete Section</h3>

              <p>
                Are you sure you want to delete this section?
              </p>

              <div className="modal-actions">

                <button
                  className="cancel-btn"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedSection(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  className="confirm-delete-btn"
                  onClick={confirmDelete}
                >
                  Delete
                </button>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SectionManagement;