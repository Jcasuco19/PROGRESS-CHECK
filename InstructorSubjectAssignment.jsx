import { useEffect, useState } from "react";
import axios from "axios";
import "./management.css";

const InstructorSubjectAssignment = () => {
  const [instructors, setInstructors] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [sections, setSections] = useState([]);

  // LEFT SIDE FORM
  const [selectedInstructor, setSelectedInstructor] = useState("");
  const [form, setForm] = useState({
    subject_id: "",
    section_id: "",
  });

  // TEMP BUILD LIST (per instructor)
  const [tempAssignments, setTempAssignments] = useState([]);

  // FINAL SAVED GROUPED BY INSTRUCTOR
  const [instructorBundles, setInstructorBundles] = useState([]);

  // VIEW DETAILS
  const [selectedBundle, setSelectedBundle] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [ins, sub, sec] = await Promise.all([
      axios.get("http://localhost:5000/api/instructors"),
      axios.get("http://localhost:5000/api/subjects"),
      axios.get("http://localhost:5000/api/sections"),
    ]);

    setInstructors(ins.data);
    setSubjects(sub.data);
    setSections(sec.data);
  };

  // =========================
  // ADD SUBJECT+SECTION TEMP
  // =========================
  const addToTemp = () => {
    if (!selectedInstructor || !form.subject_id || !form.section_id) return;

    const instructor = instructors.find(i => i.id == selectedInstructor);
    const subject = subjects.find(s => s.id == form.subject_id);
    const section = sections.find(s => s.id == form.section_id);

    setTempAssignments([
      ...tempAssignments,
      {
        subject,
        section,
      }
    ]);

    setForm({ subject_id: "", section_id: "" });
  };

  // =========================
  // SAVE INSTRUCTOR BUNDLE (RIGHT SIDE LIST)
  // =========================
  const saveInstructorBundle = () => {
    if (!selectedInstructor || tempAssignments.length === 0) return;

    const instructor = instructors.find(i => i.id == selectedInstructor);

    setInstructorBundles([
      ...instructorBundles,
      {
        instructor,
        assignments: tempAssignments,
        status: "draft"
      }
    ]);

    setTempAssignments([]);
    setSelectedInstructor("");
  };

  // =========================
  // SUBMIT TO VPAA
  // =========================
  const submitToVPAA = (index) => {
    const updated = [...instructorBundles];
    updated[index].status = "submitted";
    setInstructorBundles(updated);

    alert("Submitted to VPAA");
  };

  return (
    <div className="assignment-layout">

      {/* ================= LEFT SIDE (BUILD) ================= */}
      <div className="card">

        <h3>Build Instructor Assignment</h3>

        {/* Instructor */}
        <select
          value={selectedInstructor}
          onChange={(e) => setSelectedInstructor(e.target.value)}
        >
          <option value="">Select Instructor</option>
          {instructors.map(i => (
            <option key={i.id} value={i.id}>{i.name}</option>
          ))}
        </select>

        {/* Subject */}
        <select
          value={form.subject_id}
          onChange={(e) => setForm({ ...form, subject_id: e.target.value })}
        >
          <option value="">Subject</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>
              {s.code} - {s.name}
            </option>
          ))}
        </select>

        {/* Section */}
        <select
          value={form.section_id}
          onChange={(e) => setForm({ ...form, section_id: e.target.value })}
        >
          <option value="">Section</option>
          {sections.map(sec => (
            <option key={sec.id} value={sec.id}>
              {sec.program} {sec.year_level} - {sec.section}
            </option>
          ))}
        </select>

        <button className="primary-btn" onClick={addToTemp}>
          + Add Subject/Section
        </button>

        {/* TEMP LIST */}
        <ul>
          {tempAssignments.map((t, i) => (
            <li key={i}>
              {t.subject?.name} - {t.section?.section}
            </li>
          ))}
        </ul>

        {tempAssignments.length > 0 && (
          <button className="primary-btn" onClick={saveInstructorBundle}>
            Add to List
          </button>
        )}

      </div>

      {/* ================= RIGHT SIDE (INSTRUCTORS LIST) ================= */}
      <div className="card">

        <h3>Instructor Bundles</h3>

        {instructorBundles.map((b, i) => (
          <div key={i} className="bundle-card">

            <h4>{b.instructor.name}</h4>

            <button onClick={() => setSelectedBundle(b)}>
              View
            </button>

            <button onClick={() => submitToVPAA(i)}>
              Submit
            </button>

          </div>
        ))}

      </div>

      {/* ================= DETAILS MODAL ================= */}
      {selectedBundle && (
        <div className="modal">
          <div className="modal-box">

            <h3>{selectedBundle.instructor.name}</h3>

            <ul>
              {selectedBundle.assignments.map((a, i) => (
                <li key={i}>
                  {a.subject.name} - {a.section.section}
                </li>
              ))}
            </ul>

            <button onClick={() => setSelectedBundle(null)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default InstructorSubjectAssignment;