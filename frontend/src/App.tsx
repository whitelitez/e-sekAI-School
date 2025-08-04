// frontend/src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ManageCurriculum from "./pages/ManageCurriculum";
import Curriculum from "./pages/Curriculum";
import EditCourse from "./pages/EditCourse";
import EditLesson from "./pages/EditLesson";
import AttendanceSheet from "./pages/AttendanceSheet";
import AttendanceHistory from "./pages/AttendanceHistory";
import { getToken, getUser } from "./services/auth";

export default function App() {
  const token = getToken();
  const user = getUser();

  if (!token) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/attendance-history" element={<AttendanceHistory />} />
        {user?.role === "staff" && (
          <>
            <Route path="/manage-curriculum" element={<ManageCurriculum />} />
            <Route path="/edit-course/:courseId" element={<EditCourse />} />
            <Route path="/edit-lesson/:lessonId" element={<EditLesson />} />
            <Route path="/attendance-sheet" element={<AttendanceSheet />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}