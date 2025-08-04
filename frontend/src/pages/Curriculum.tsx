// frontend/src/pages/Curriculum.tsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchCourses, fetchMyLessons } from "../services/curriculum";
import {
  fetchMyAttendance,
  checkinLesson,
  AttendanceRecord
} from "../services/attendance";
import { getUser } from "../services/auth";

type Course = {
  id: number;
  title: string;
  description: string | null;
};

type Lesson = {
  id: number;
  title: string;
  content_url: string;
  release_datetime: string;
};

export default function Curriculum() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    fetchCourses()
      .then(cs => setCourses(cs))
      .catch(() => setError("Failed to load courses"));

    fetchMyLessons()
      .then(ls => setLessons(ls))
      .catch(() => setError("Failed to load lessons"));

    fetchMyAttendance()
      .then(records =>
        setAttendance(records.map(r => ({ lesson_id: r.lesson_id, status: r.status })))
      )
      .catch(() => setError("Failed to load attendance"));
  }, []);

  const handleCheckIn = (lessonId: number) => {
    checkinLesson(lessonId)
      .then(rec => {
        setAttendance(prev => {
          const others = prev.filter(a => a.lesson_id !== rec.lesson_id);
          return [...others, { lesson_id: rec.lesson_id, status: rec.status }];
        });
      })
      .catch(() => alert("Check-in failed"));
  };

  if (error) {
    return (
      <div style={{ padding: "2rem", color: "red" }}>
        {error}
        <br />
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/dashboard">← Back to Dashboard</Link>
        <button
          onClick={logout}
          style={{ marginLeft: "1rem", padding: "0.25rem 0.5rem" }}
        >
          Logout
        </button>
      </div>

      <h1>Curriculum</h1>

      <section>
        <h2>Courses</h2>
        {courses.length === 0 ? (
          <p>No courses available.</p>
        ) : (
          <ul>
            {courses.map(c => (
              <li key={c.id} style={{ marginBottom: "0.5rem" }}>
                <strong>{c.title}</strong><br />
                <span>{c.description}</span><br />
                {user?.role === "staff" && (
                  <Link to={`/edit-course/${c.id}`}>Edit Course</Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Your Lessons</h2>
        {lessons.length === 0 ? (
          <p>No lessons unlocked yet.</p>
        ) : (
          lessons.map(l => {
            const rec = attendance.find(a => a.lesson_id === l.id);
            return (
              <div key={l.id} style={{ marginBottom: "1rem" }}>
                <h3>{l.title}</h3>
                {rec ? (
                  <span>
                    {rec.status === "pending"
                      ? "⏳ Pending confirmation"
                      : rec.status === "present"
                      ? "✅ Present"
                      : rec.status === "late"
                      ? "🟠 Late"
                      : "❌ Absent"}
                  </span>
                ) : (
                  <button onClick={() => handleCheckIn(l.id)}>
                    Check In
                  </button>
                )}
                <br />
                {user?.role === "staff" && (
                  <>
                    <Link to={`/edit-lesson/${l.id}`}>Edit Lesson</Link>
                    <br />
                  </>
                )}
                <a href={l.content_url} target="_blank" rel="noopener noreferrer">
                  View Material
                </a>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}