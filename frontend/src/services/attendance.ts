// frontend/src/services/attendance.ts
import { getToken } from "./auth";

const BASE = "http://127.0.0.1:8000/v1/attendance";

async function authorizedFetch(path: string, opts: RequestInit = {}) {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");
  const headers = { Authorization: `Bearer ${token}`, ...(opts.headers || {}) };
  const res = await fetch(`${BASE}${path}`, { ...opts, headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

// A single attendance record
export interface AttendanceRecord {
  lesson_id: number;                       // ← now required
  user_id: number;
  status: "pending" |"present" | "absent" | "late";
  timestamp: string;
}

// Student: get your own history
export function fetchMyAttendance(): Promise<AttendanceRecord[]> {
  return authorizedFetch("/mine");
}

// Staff: get attendance for a lesson
export function fetchLessonAttendance(lesson_id: number): Promise<AttendanceRecord[]> {
  return authorizedFetch(`/lesson/${lesson_id}`);
}

// Staff: mark (or update) attendance for many students
export function markAttendance(
  lesson_id: number,
  records: { user_id: number; status: string }[]
): Promise<AttendanceRecord[]> {
  return authorizedFetch(`/lesson/${lesson_id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ records }),
  });
}

// Student: check in themselves for a lesson
export function checkinLesson(lesson_id: number): Promise<AttendanceRecord> {
  return authorizedFetch(`/lesson/${lesson_id}/checkin`, {
    method: "POST",
  });
}