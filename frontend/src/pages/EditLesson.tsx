// frontend/src/pages/EditLesson.tsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchLesson, updateLesson, LessonOut } from "../services/curriculum";

const EditLesson: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const id = Number(lessonId);
  const navigate = useNavigate();

  const [courseId, setCourseId] = useState<number>(1);
  const [title, setTitle]       = useState<string>("");
  const [url, setUrl]           = useState<string>("");
  const [release, setRelease]   = useState<string>("");
  const [msg, setMsg]           = useState<string>("");

  useEffect(() => {
    if (!id) return;
    fetchLesson(id)
      .then((l: LessonOut & { course_id: number }) => {
        setCourseId(l.course_id);
        setTitle(l.title);
        setUrl(l.content_url);
        // Trim to "YYYY-MM-DDTHH:MM" for datetime-local
        setRelease(l.release_datetime.slice(0, 16));
      })
      .catch(() => setMsg("Failed to load lesson"));
  }, [id]);

  const handleSave = async () => {
    try {
      await updateLesson(id, {
        course_id: courseId,
        title,
        content_url: url,
        release_datetime: release,
      });
      setMsg("Lesson updated!");
      setTimeout(() => navigate("/manage-curriculum"), 1000);
    } catch {
      setMsg("Error updating lesson");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/manage-curriculum">← Back to Manage Curriculum</Link>
      <h1>Edit Lesson #{id}</h1>

      {msg && <p style={{ marginBottom: "1rem" }}>{msg}</p>}

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Course ID<br/>
          <input
            type="number"
            value={courseId}
            onChange={e => setCourseId(+e.target.value)}
            style={{ width: "100px", padding: "0.25rem" }}
          />
        </label>
      </div>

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
          Content URL<br/>
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Release Date/Time<br/>
          <input
            type="datetime-local"
            value={release}
            onChange={e => setRelease(e.target.value)}
            style={{ padding: "0.25rem" }}
          />
        </label>
      </div>

      <button onClick={handleSave} style={{ padding: "0.5rem 1rem" }}>
        Save Changes
      </button>
    </div>
  );
};

export default EditLesson;