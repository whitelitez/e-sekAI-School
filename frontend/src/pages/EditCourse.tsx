// frontend/src/pages/EditCourse.tsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchCourse, updateCourse, CourseOut } from "../services/curriculum";

export default function EditCourse() {
  const { courseId } = useParams<{ courseId: string }>();
  const id = Number(courseId);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchCourse(id)
      .then((c: CourseOut) => {
        setTitle(c.title);
        setDescription(c.description ?? "");
      })
      .catch(() => setMsg("Failed to load course"));
  }, [id]);

  const handleSave = async () => {
    try {
      await updateCourse(id, { title, description });
      setMsg("Course updated!");
      setTimeout(() => navigate("/manage-curriculum"), 1000);
    } catch {
      setMsg("Error updating course");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/manage-curriculum">← Back to Manage Curriculum</Link>
      <h1>Edit Course #{id}</h1>
      {msg && <p style={{ marginBottom: "1rem" }}>{msg}</p>}
      <div style={{ marginBottom: "1rem" }}>
        <label>
          Title<br/>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <label>
          Description<br/>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: "100%", height: "6rem", padding: "0.5rem" }}
          />
        </label>
      </div>
      <button onClick={handleSave} style={{ padding: "0.5rem 1rem" }}>
        Save Changes
      </button>
    </div>
  );
}