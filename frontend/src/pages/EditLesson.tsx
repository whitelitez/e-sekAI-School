import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchLesson, updateLesson } from "../services/curriculum";

export default function EditLesson() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const id = Number(lessonId);
  const navigate = useNavigate();

  const [courseId, setCourseId] = useState(1);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [release, setRelease] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchLesson(id)
      .then((l: any) => {
        setCourseId(l.course_id);
        setTitle(l.title);
        setUrl(l.content_url);
        // ensure we drop the seconds for datetime-local
        setRelease(l.release_datetime.slice(0,16));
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
      setTimeout(() => navigate("/curriculum"), 1000);
    } catch {
      setMsg("Error updating lesson");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/curriculum">← Back to Curriculum</Link>
      <h1>Edit Lesson #{id}</h1>

      <div>
        <label>Course ID<br/>
          <input
            type="number"
            value={courseId}
            onChange={e => setCourseId(+e.target.value)}
            style={{ width: "100px" }}
          />
        </label>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <label>Title<br/>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ width: "100%" }}
          />
        </label>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <label>Content URL<br/>
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            style={{ width: "100%" }}
          />
        </label>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <label>Release Date/Time<br/>
          <input
            type="datetime-local"
            value={release}
            onChange={e => setRelease(e.target.value)}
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