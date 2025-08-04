// frontend/src/pages/Dashboard.tsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout, getUser } from "../services/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to your Dashboard!</h1>
      <p>You are logged in as <strong>{user?.role}</strong>.</p>
      <nav style={{ marginTop: "2rem" }}>
        <ul>
          <li><Link to="/curriculum">Curriculum</Link></li>
          {user?.role === "staff" && (
            <>
              <li><Link to="/manage-curriculum">Manage Curriculum</Link></li>
              <li><Link to="/attendance-sheet">Attendance Sheet</Link></li>
            </>
          )}
          <li><Link to="/attendance-history">Attendance History</Link></li>
          <li><button onClick={onLogout}>Logout</button></li>
        </ul>
      </nav>
    </div>
  );
}