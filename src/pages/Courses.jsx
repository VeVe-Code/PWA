import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export default function CoursesList() {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCourses = async () => {
    setLoading(true);
    const res = await axios.get("/api/courses/list", {
      params: { type },
      headers: { "x-mock-user": user.id },
    });
    setCourses(Array.isArray(res.data) ? res.data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCourses();
  }, [type]);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">
          Courses
        </h1>

        {/* 🔐 Teacher / Admin only */}
        {(user.role === "teacher" || user.role === "admin") && (
          <Link to="/CreateCourses">
            <button className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition">
              + Create Course
            </button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Types</option>
          <option value="doctor">Doctor</option>
          <option value="nurse">Nurse</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading courses...
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-4 text-left">Ref ID</th>
                <th className="px-6 py-4 text-left">Title</th>
                <th className="px-6 py-4 text-left">Type</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-10 text-center text-gray-400">
                    No courses found
                  </td>
                </tr>
              ) : (
                courses.map((c) => (
                  <tr
                    key={c.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-medium">
                      {c.refId}
                    </td>
                    <td className="px-6 py-4">
                      {c.title}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                        {c.clinicianType}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
