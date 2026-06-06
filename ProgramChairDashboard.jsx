import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./ProgramChairDashboard.css";

import InstructorManagement from "./InstructorManagement";
import SubjectManagement from "./SubjectManagement";
import SectionManagement from "./SectionManagement";
import SubmitScheduling from "./InstructorSubjectAssignment";
import InstructorSubjectAssignment from "./InstructorSubjectAssignment";

const ProgramChairDashboard = () => {
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [collegeTab, setCollegeTab] = useState("instructors");

  if (!user) return <div>Loading...</div>;

  const menuItems = [
    { key: "dashboard", label: "Dashboard" },
    { key: "college", label: "College Data" },
    { key: "schedule", label: "Submit Scheduling" },
    { key: "view", label: "View Schedule" },
    { key: "notif", label: "Notification" },
    { key: "profile", label: "Profile" },
  ];

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>PROGRAM CHAIR</h2>
          <p className="sidebar-user">{user.name}</p>
        </div>

        <div className="menu">
          {menuItems.map((item) => (
            <button
              key={item.key}
              className={activeTab === item.key ? "active" : ""}
              onClick={() => setActiveTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <>
            <div className="page-title">
              <h1>Dashboard</h1>
              <p className="muted">
                Welcome back, {user.name}
              </p>
            </div>

            <div className="dashboard-cards">

              <div className="dashboard-card">
                <h3>College Data</h3>
                <p>Manage instructors, subjects, and sections.</p>
              </div>

              <div className="dashboard-card">
                <h3>Scheduling</h3>
                <p>Review and submit scheduling data.</p>
              </div>

              <div className="dashboard-card">
                <h3>Schedule Status</h3>
                <p>Track approvals and schedule progress.</p>
              </div>

            </div>
          </>
        )}

        {/* COLLEGE DATA */}
        {activeTab === "college" && (
          <>
            <div className="page-title">
              <h1>College Data Management</h1>
              <p className="muted">
                Manage instructors, subjects, and sections
              </p>
            </div>

            <div className="card action-buttons">

              <button
                className={
                  collegeTab === "instructors"
                    ? "active-tab"
                    : ""
                }
                onClick={() => setCollegeTab("instructors")}
              >
                Instructors
              </button>

              <button
                className={
                  collegeTab === "subjects"
                    ? "active-tab"
                    : ""
                }
                onClick={() => setCollegeTab("subjects")}
              >
                Subjects
              </button>

              <button
                className={
                  collegeTab === "sections"
                    ? "active-tab"
                    : ""
                }
                onClick={() => setCollegeTab("sections")}
              >
                Sections
              </button>

            </div>

            <div className="module-container">
              {collegeTab === "instructors" && (
                <InstructorManagement />
              )}

              {collegeTab === "subjects" && (
                <SubjectManagement />
              )}

              {collegeTab === "sections" && (
                <SectionManagement />
              )}
            </div>
          </>
        )}

        {/* SUBMIT SCHEDULING */}
        {activeTab === "schedule" && (
          <SubmitScheduling />
        )}

        {/* VIEW SCHEDULE */}
        {activeTab === "view" && (
          <div className="card">
            <h3>View Schedule</h3>
            <p className="muted">
              Generated schedules will appear here.
            </p>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {activeTab === "notif" && (
          <div className="card">
            <h3>Notifications</h3>
            <p className="muted">
              No new notifications.
            </p>
          </div>
        )}

        {/* PROFILE */}
        {activeTab === "profile" && (
          <div className="card">
            <h3>User Profile</h3>

            <div className="profile-info">
              <p>
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Role:</strong> Program Chairperson
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProgramChairDashboard;