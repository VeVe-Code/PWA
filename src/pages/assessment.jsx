import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export default function TeacherAssessments() {
  const { user } = useAuth();

  const [type, setType] = useState("formative");
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAssessments = async (selectedType) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `/api/students/assessments/${selectedType}`,
        { headers: { "x-mock-user": user.id } }
      );
      setAssessments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setAssessments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessments(type);
  }, [type]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Teacher Assessments
          </h1>
          <p className="text-gray-500 text-sm">
            Manage and monitor student assessments
          </p>
        </div>

        {/* 🔐 Teacher only */}
        {user.role === "teacher" && (
          <Link to="/create-assessment">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md">
              + Create Assessment
            </button>
          </Link>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm p-2 inline-flex mb-6">
        {["formative", "summative"].map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-6 py-2 rounded-xl text-sm font-medium ${
              type === t
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 text-sm">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Type</th>
              <th className="px-6 py-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="4" className="text-center py-10">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && assessments.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-10 text-gray-400">
                  No assessments found
                </td>
              </tr>
            )}

            {!loading &&
              assessments.map((a) => (
                <tr key={a.id} className="border-t">
                  <td className="px-6 py-4">#{a.id}</td>
                  <td className="px-6 py-4">{a.title}</td>
                  <td className="px-6 py-4">{a.formType}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        a.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
