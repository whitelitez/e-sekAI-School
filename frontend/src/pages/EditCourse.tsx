import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchCourse, updateCourse } from "../services/curriculum";

export default function EditCourse() {
  const { courseId } = useParams<{ courseId: string }>();
  const id = Number(courseId);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchCourse(id)
      .then((c: any) => {
        setTitle(c.title);
        setDescription(c.description || "");
      })
      .catch(() => setMsg("Failed to load course"));
  }, [id]);

  const handleSave = async () => {
    try {
      await updateCourse(id, { title, description });
      setMsg("Course updated!");
      setTimeout(() => navigate("/curriculum"), 1000);
    } catch {
      setMsg("Error updating course");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/curriculum">← Back to Curriculum</Link>
      <h1>Edit Course #{id}</h1>
      <div>
        <label>Title<br/>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ width: "100%" }}
          />
        </label>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <label>Description<br/>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: "100%", height: "6rem" }}
          />
        </label>
      </div>
      <button onClick={handleSave} style={{ marginTop: "1rem" }}>
        Save Changes
      </button>
      {msg && <p style={{ marginTop: "1rem" }}>{msg}</p>}
    </div>
  );
}