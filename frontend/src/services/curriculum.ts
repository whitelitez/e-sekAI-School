// frontend/src/services/curriculum.ts
import { getToken } from "./auth";

const BASE = "http://127.0.0.1:8000/v1/curriculum";

async function authorizedFetch(path: string, opts: RequestInit = {}) {
  const token = getToken();
  if (!token) throw new Error("No authentication token");
  const headers = {
    Authorization: `Bearer ${token}`,
    ...(opts.headers || {}),
  };
  const res = await fetch(`${BASE}${path}`, { ...opts, headers });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function fetchCourses(): Promise<CourseOut[]> {
  return authorizedFetch("/courses");
}

export function fetchMyLessons(): Promise<LessonOut[]> {
  return authorizedFetch("/my-lessons");
}

export function fetchCourse(id: number): Promise<CourseOut> {
  return authorizedFetch(`/courses/${id}`);
}

export function fetchLesson(id: number): Promise<LessonOut> {
  return authorizedFetch(`/lessons/${id}`);
}

export function createCourse(title: string, description: string | null): Promise<CourseOut> {
  return authorizedFetch("/courses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
}

export function updateCourse(id: number, data: {
  title: string;
  description: string | null;
}): Promise<CourseOut> {
  return authorizedFetch(`/courses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function createLesson(data: {
  course_id: number;
  title: string;
  content_url: string;
  release_datetime: string;
}): Promise<LessonOut> {
  return authorizedFetch("/lessons", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateLesson(id: number, data: {
  course_id: number;
  title: string;
  content_url: string;
  release_datetime: string;
}): Promise<LessonOut> {
  return authorizedFetch(`/lessons/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// Types for responses
export interface CourseOut {
  id: number;
  title: string;
  description: string | null;
  lessons: LessonOut[];
}

export interface LessonOut {
  id: number;
  course_id: number;
  title: string;
  content_url: string;
  release_datetime: string;
}