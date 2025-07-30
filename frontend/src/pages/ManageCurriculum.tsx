// frontend/src/pages/ManageCurriculum.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createCourse, createLesson } from "../services/curriculum";

export default function ManageCurriculum() {
  // State for course form
  const [cTitle, setCTitle] = useState("");
  const [cDesc, setCDesc] = useState("");
  const [courseMsg, setCourseMsg] = useState("");

  // State for lesson form
  const [lCourseId, setLCourseId] = useState(1);
  const [lTitle, setLTitle] = useState("");
  const [lUrl, setLUrl] = useState("");
  const [lRelease, setLRelease] = useState("");
  const [lessonMsg, setLessonMsg] = useState("");

  const handleCourse = async () => {
    try {
      await createCourse(cTitle, cDesc);
      setCourseMsg("Course created successfully!");
      setCTitle("");
      setCDesc("");
    } catch {
      setCourseMsg("Error creating course.");
    }
  };

  const handleLesson = async () => {
    try {
      await createLesson({
        course_id: lCourseId,
        title: lTitle,
        content_url: lUrl,
        release_datetime: lRelease,
      });
      setLessonMsg("Lesson created successfully!");
      setLTitle("");
      setLUrl("");
      setLRelease("");
    } catch {
      setLessonMsg("Error creating lesson.");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      {/* Back to Dashboard */}
      <Link to="/dashboard">← Back to Dashboard</Link>

      <h1>Manage Curriculum</h1>

      <section>
        <h2>Create Course</h2>
        <input
          placeholder="Course Title"
          value={cTitle}
          onChange={e => setCTitle(e.target.value)}
        /><br/>
        <textarea
          placeholder="Description"
          value={cDesc}
          onChange={e => setCDesc(e.target.value)}
        /><br/>
        <button onClick={handleCourse}>Create Course</button>
        {courseMsg && <p>{courseMsg}</p>}
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Create Lesson</h2>
        <input
          type="number"
          placeholder="Course ID"
          value={lCourseId}
          onChange={e => setLCourseId(+e.target.value)}
        /><br/>
        <input
          placeholder="Lesson Title"
          value={lTitle}
          onChange={e => setLTitle(e.target.value)}
        /><br/>
        <input
          placeholder="Content URL (e.g. https://example.com/lesson.pdf)"
          value={lUrl}
          onChange={e => setLUrl(e.target.value)}
        /><br/>
        <input
          type="datetime-local"
          value={lRelease}
          onChange={e => setLRelease(e.target.value)}
        /><br/>
        <button onClick={handleLesson}>Create Lesson</button>
        {lessonMsg && <p>{lessonMsg}</p>}
      </section>
    </div>
  );
}