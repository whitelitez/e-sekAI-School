// frontend/src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ManageCurriculum from "./pages/ManageCurriculum";
import Curriculum from "./pages/Curriculum";
import EditCourse from "./pages/EditCourse";
import EditLesson from "./pages/EditLesson";
import { getToken } from "./services/auth";

function App() {
  const token = getToken();

  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root based on login status */}
        <Route
          path="/"
          element={<Navigate to={token ? "/dashboard" : "/login"} replace />}
        />

        {/* Public login route */}
        <Route path="/login" element={<Login />} />

        {token ? (
          <>
            {/* Protected routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/manage-curriculum" element={<ManageCurriculum />} />
            <Route path="/edit-course/:courseId" element={<EditCourse />} />
            <Route path="/edit-lesson/:lessonId" element={<EditLesson />} />

            {/* Fallback for any other path */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          /* If not logged in, redirect everything else to login */
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;