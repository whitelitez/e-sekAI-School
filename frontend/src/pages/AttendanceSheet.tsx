// frontend/src/pages/AttendanceSheet.tsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStudents } from "../services/auth";
import { fetchCourses, CourseOut, LessonOut } from "../services/curriculum";
import {
  fetchLessonAttendance,
  markAttendance,
  AttendanceRecord,
} from "../services/attendance";

type Student = {
  id: number;
  email: string;
  full_name: string | null;
};

const AttendanceSheet: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<LessonOut[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<number>(0);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [message, setMessage] = useState<string>("");

  // Load students & lessons once
  useEffect(() => {
    fetchStudents().then(setStudents).catch(console.error);
    fetchCourses()
      .then((courses: CourseOut[]) => setLessons(courses.flatMap(c => c.lessons)))
      .catch(console.error);
  }, []);

  // When lesson changes, fetch existing attendance or default all present
  useEffect(() => {
    if (selectedLesson === 0) return;
    fetchLessonAttendance(selectedLesson)
      .then(existing => {
        const initial: AttendanceRecord[] = students.map(s => {
          const rec = existing.find(r => r.user_id === s.id);
          return { user_id: s.id, status: rec?.status ?? "present" };
        });
        setRecords(initial);
      })
      .catch(console.error);
  }, [selectedLesson, students]);

  const handleStatusChange = (idx: number, status: AttendanceRecord["status"]) => {
    setRecords(prev => {
      const copy = [...prev];
      copy[idx].status = status;
      return copy;
    });
  };

  const handleSubmit = () => {
    if (selectedLesson === 0) return;
    markAttendance(selectedLesson, records)
      .then(() => setMessage("Attendance saved"))
      .catch(() => setMessage("Error saving attendance"));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/dashboard">← Back to Dashboard</Link>
      <h1>Attendance Sheet</h1>

      <label>
        Select Lesson:&nbsp;
        <select
          value={selectedLesson}
          onChange={e => setSelectedLesson(Number(e.target.value))}
        >
          <option value={0}>-- choose --</option>
          {lessons.map(l => (
            <option key={l.id} value={l.id}>
              {l.title} (Lesson {l.id})
            </option>
          ))}
        </select>
      </label>

      {selectedLesson !== 0 && (
        <>
          <table style={{ marginTop: "1rem", width: "100%" }}>
            <thead>
              <tr>
                <th>Student</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.id}>
                  <td>{s.full_name || s.email}</td>
                  <td>
                    <select
                      value={records[i]?.status}
                      onChange={e =>
                        handleStatusChange(i, e.target.value as AttendanceRecord["status"])
                      }
                    >
                      <option value="present">Present</option>
                      <option value="absent">Absent</option>
                      <option value="late">Late</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button style={{ marginTop: "1rem" }} onClick={handleSubmit}>
            Save Attendance
          </button>
          {message && <p>{message}</p>}
        </>
      )}
    </div>
  );
};

export default AttendanceSheet;