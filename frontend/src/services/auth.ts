// frontend/src/services/auth.ts
const AUTH_BASE = "http://127.0.0.1:8000/v1/auth";

export async function login(email: string, password: string) {
  const res = await fetch(`${AUTH_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username: email, password }),
  });
  if (!res.ok) throw new Error("Login failed");
  const { access_token } = await res.json();
  localStorage.setItem("token", access_token);

  const meRes = await fetch(`${AUTH_BASE}/me`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  if (!meRes.ok) throw new Error("Could not fetch user");
  const user = await meRes.json();
  localStorage.setItem("user", JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function getUser(): { role: string } | null {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
}

export async function fetchStudents() {
  const token = getToken();
  if (!token) throw new Error("No token");
  const res = await fetch(`${AUTH_BASE}/students`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Cannot load students");
  return res.json();
}