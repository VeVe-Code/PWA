import React, { useEffect, useState } from "react";
import { Link } from "react-router";

export default function StudentsList() {
const [students, setStudents] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [search, setSearch] = useState("");

const fetchStudents = async () => {
try {
setLoading(true);
const res = await fetch("/api/students?teacherId=u2");
if (!res.ok) throw new Error("Failed to fetch students");


  const data = await res.json();
  setStudents(data.students || []);
} catch (err) {
  setError(err.message || "Something went wrong");
} finally {
  setLoading(false);
}


};




useEffect(() => {
fetchStudents();
}, []);



return ( <div className="p-6">
{/* Page Header */} <div className="flex justify-between items-center mb-6"> <h1 className="text-2xl font-semibold text-gray-800">Students</h1> <div className="flex gap-4">
  <button
       onClick={fetchStudents}
       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
     >
Refresh </button> 
 <Link to="/mystudents"> <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">My Students</button></Link></div></div>


  {/* Search */}
  <div className="mb-4">
    <input
      type="text"
      placeholder="Search by name or ID..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200"
    />
  </div>

  {/* Loading */}
  {loading && (
    <div className="text-center py-10 text-gray-500">Loading students...</div>
  )}

  {/* Error */}
  {error && (
    <div className="text-center text-red-600 py-4">{error}</div>
  )}

  {/* Students Table */}
  {!loading && !error && (
    <div className="overflow-x-auto shadow rounded-lg">
     
      <table className="w-full table-auto">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">teacherId</th>
            <th className="px-4 py-2 border">Course</th>
            <th className="px-4 py-2 border">year</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students
            .filter((s) =>
              s.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border text-center">{student.id}</td>
                <td className="px-4 py-2 border">{student.name}</td>
                <td className="px-4 py-2 border">{student.course}</td>
                <td className="px-4 py-2 border">{student.teacherId}</td>
                <td className="px-4 py-2 border">{student.year}</td>
                <td className="px-4 py-2 border text-center">
                  <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700">
                    View
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )}
</div>


);
}
