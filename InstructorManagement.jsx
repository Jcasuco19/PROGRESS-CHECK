import { useState, useEffect } from "react";
import axios from "axios";
import "./InstructorManagement.css";

const InstructorManagement = () => {
  const [instructors, setInstructors] = useState([]);

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
  });

  const [editingId, setEditingId] = useState(null);

  // =========================
  // TOAST STATE
  // =========================
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // =========================
  // DELETE MODAL STATE
  // =========================
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });

    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 2500);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =========================
  // GET ALL
  // =========================
  const fetchInstructors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/instructors");
      setInstructors(res.data);
    } catch (err) {
      console.log(err);
      showToast("Failed to fetch instructors", "error");
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  // =========================
  // ADD
  // =========================
  const addInstructor = async () => {
    if (!form.id || !form.name) return;

    try {
      await axios.post("http://localhost:5000/api/instructors", {
        instructor_id: form.id,
        name: form.name,
        email: form.email,
        department: form.department,
      });

      fetchInstructors();
      setForm({ id: "", name: "", email: "", department: "" });

      showToast("Instructor added successfully!", "success");
    } catch (err) {
      console.log(err);
      showToast("Failed to add instructor", "error");
    }
  };

  // =========================
  // START EDIT
  // =========================
  const startEdit = (ins) => {
    setEditingId(ins.id);
    setForm({
      id: ins.instructor_id,
      name: ins.name,
      email: ins.email,
      department: ins.department,
    });
  };

  // =========================
  // UPDATE
  // =========================
  const updateInstructor = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/instructors/${editingId}`,
        {
          instructor_id: form.id,
          name: form.name,
          email: form.email,
          department: form.department,
        }
      );

      setEditingId(null);
      setForm({ id: "", name: "", email: "", department: "" });

      fetchInstructors();

      showToast("Instructor updated successfully!", "success");
    } catch (err) {
      console.log(err);
      showToast("Failed to update instructor", "error");
    }
  };

  // =========================
  // DELETE MODAL HANDLERS
  // =========================
  const openDeleteModal = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/instructors/${selectedId}`
      );

      fetchInstructors();
      setShowDeleteModal(false);
      setSelectedId(null);

      showToast("Instructor deleted successfully!", "success");
    } catch (err) {
      console.log(err);
      showToast("Failed to delete instructor", "error");
    }
  };

  return (
    <div className="management-page">
      <div className="card">

        {/* ================= TOAST ================= */}
        {toast.show && (
          <div className={`toast ${toast.type}`}>
            {toast.message}
          </div>
        )}

        {/* ================= DELETE MODAL ================= */}
        {showDeleteModal && (
          <div className="modal-overlay">
            <div className="modal-box">

              <h3>Delete Instructor</h3>
              <p>Are you sure you want to delete this instructor?</p>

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

        {/* TITLE */}
        <h3>Instructor Management</h3>

        {/* FORM */}
        <div className="form-grid">
          <input name="id" placeholder="ID" value={form.id} onChange={handleChange} />
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
        </div>

        {/* BUTTON */}
        {editingId ? (
          <button className="primary-btn" onClick={updateInstructor}>
            Update Instructor
          </button>
        ) : (
          <button className="primary-btn" onClick={addInstructor}>
            + Add Instructor
          </button>
        )}

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {instructors.map((i) => (
                <tr key={i.id}>
                  <td>{i.instructor_id}</td>
                  <td>{i.name}</td>
                  <td>{i.email}</td>
                  <td>{i.department}</td>
                  <td>
                    <button className="edit-btn" onClick={() => startEdit(i)}>
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => openDeleteModal(i.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default InstructorManagement;