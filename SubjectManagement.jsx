import { useState, useEffect } from "react";
import axios from "axios";
import "./management.css";

const SubjectManagement = () => {
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    code: "",
    name: "",
    units: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });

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

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects");
      setSubjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // ADD
  const addSubject = async () => {
    try {
      await axios.post("http://localhost:5000/api/subjects", {
        code: form.code,
        name: form.name,
        units: form.units,
      });

      fetchSubjects();

      setForm({
        code: "",
        name: "",
        units: "",
      });

      showToast("Subject added successfully!");
    } catch (err) {
      showToast("Failed to add subject", "error");
    }
  };

  // START EDIT
  const startEdit = (subject) => {
    setEditingId(subject.id);

    setForm({
      code: subject.code,
      name: subject.name,
      units: subject.units,
    });
  };

  // UPDATE
  const updateSubject = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/subjects/${editingId}`,
        {
          code: form.code,
          name: form.name,
          units: form.units,
        }
      );

      fetchSubjects();

      setEditingId(null);

      setForm({
        code: "",
        name: "",
        units: "",
      });

      showToast("Subject updated successfully!");
    } catch (err) {
      showToast("Failed to update subject", "error");
    }
  };

  // DELETE MODAL
  const openDeleteModal = (subject) => {
    setSelectedSubject(subject);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/subjects/${selectedSubject.id}`
      );

      fetchSubjects();

      showToast("Subject deleted successfully!");

      setShowDeleteModal(false);
      setSelectedSubject(null);
    } catch (err) {
      showToast("Failed to delete subject", "error");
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

        <h3>Subject Management</h3>

        <div className="form-grid">
          <input
            name="code"
            placeholder="Subject Code"
            value={form.code}
            onChange={handleChange}
          />

          <input
            name="name"
            placeholder="Subject Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="units"
            placeholder="Units"
            value={form.units}
            onChange={handleChange}
          />
        </div>

        {editingId ? (
          <button className="primary-btn" onClick={updateSubject}>
            Update Subject
          </button>
        ) : (
          <button className="primary-btn" onClick={addSubject}>
            + Add Subject
          </button>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Units</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((s) => (
                <tr key={s.id}>
                  <td>{s.code}</td>
                  <td>{s.name}</td>
                  <td>{s.units}</td>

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

        {showDeleteModal && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>⚠ Delete Subject</h3>

              <p>
                Are you sure you want to delete this subject?
              </p>

              <div className="modal-actions">
                <button
                  className="cancel-btn"
                  onClick={() => setShowDeleteModal(false)}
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

export default SubjectManagement;