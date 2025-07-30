import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to your Dashboard!</h1>
      <p>You are now logged in.</p>

      <nav style={{ marginTop: "2rem" }}>
        <ul>
          <li><Link to="/curriculum">Go to Curriculum</Link></li>
          <li><Link to="/manage-curriculum">Manage Curriculum</Link></li>
          <li><button onClick={logout}>Logout</button></li>
        </ul>
      </nav>
    </div>
  );
};

export default Dashboard;