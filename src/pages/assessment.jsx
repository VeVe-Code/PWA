import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";

export default function TeacherAssessments() {
  const [type, setType] = useState("formative"); // default selected tab
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(false);

const fetchAssessments = async (selectedType) => {
  try {
    setLoading(true);

    const response = await axios.get(
      `/api/students/assessments/${selectedType}`,
      {
        headers: {
          "x-mock-user": "u2"
        }
      }
    );

    let data = response.data;

    // safety check: ensure array
    if (!Array.isArray(data)) {
      console.warn("API did not return array:", data);
      data = [];
    }

    setAssessments(data);

  } catch (err) {
    console.error(err);
    setAssessments([]); // prevent crash
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchAssessments(type);
  }, [type]);

  return (
    <div className="p-6">
      {/* Header */}
      <h1 className="text-2xl font-semibold mb-4">Teacher Assessments</h1>
      

      {/* Tabs for assessment type */}
      <div className="flex justify-between  mb-6">
        <div className="flex gap-4">
            <button
          onClick={() => setType("formative")}
          className={`px-4 py-2 rounded-lg ${
            type === "formative"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Formative
        </button>

        <button
          onClick={() => setType("summative")}
          className={`px-4 py-2 rounded-lg ${
            type === "summative"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Summative
        </button>
        </div>
        <div><Link to="/CreateAssessment"><button className="px-5 rounded-2xl py-3 bg-blue-600 text-white">Create</button></Link></div>
      </div>

      {/* Loading state */}
      {loading && <p className="text-gray-600">Loading...</p>}

      {/* Table */}
      <div className="overflow-x-auto shadow rounded-lg">
        <table className="w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Title</th>
              <th className="px-4 py-2 border">Type</th>
              <th className="px-4 py-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {assessments.length === 0 && !loading && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No assessments found
                </td>
              </tr>
            )}

            {assessments.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{a.id}</td>
                <td className="px-4 py-2 border">{a.title}</td>
                <td className="px-4 py-2 border">{a.formType}</td>
                <td className="px-4 py-2 border">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}