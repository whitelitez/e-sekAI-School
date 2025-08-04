// frontend/src/pages/AttendanceHistory.tsx
import React, { useState, useEffect } from "react";
import { fetchMyAttendance } from "../services/attendance";
import { Link } from "react-router-dom";

export default function AttendanceHistory() {
  const [records, setRecords] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMyAttendance()
      .then(setRecords)
      .catch(() => setError("Failed to load attendance"));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/dashboard">← Back</Link>
      <h1>My Attendance</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {records.length === 0 ? (
        <p>No attendance records.</p>
      ) : (
        <ul>
          {records.map(r => (
            <li key={r.id}>
              {new Date(r.timestamp).toLocaleString()} — Lesson {r.lesson_id} — {r.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}