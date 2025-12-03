import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

export default function CoursesList() {
  const [courses, setCourses] = useState([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  let Naviagte = useState();

const fetchCourses = async () => {
  setLoading(true);

  const res = await axios.get("/api/courses/list", {
    params: { type },
    headers: { "x-mock-user": "u2" }
  });

  let data = res.data;
  console.log("API response:", data);

  if (!Array.isArray(data)) {
    console.warn("API did not return array:", data);
    data = [];
  }
  
  setCourses(data);
  setLoading(false);
};


  useEffect(() => {
    fetchCourses();
  }, [type]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Courses</h1>
     
     <div className="flex items-center gap-4 mb-4 justify-between">
        <div>
             <select
        className="border px-3 py-2 mb-4"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All Types</option>
        <option value="doctor">Doctor</option>
        <option value="nurse">Nurse</option>
      </select>
       
        </div>
       <Link to="/CreateCourses">
        <div>
            <button className="bg-blue-600 border px-3 py-2 mb-4 text-white">create courses</button>
        </div></Link>
     </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2">RefID</th>
              <th className="border px-3 py-2">Title</th>
              <th className="border px-3 py-2">Type</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{c.refId}</td>
                <td className="border px-3 py-2">{c.title}</td>
                <td className="border px-3 py-2">{c.clinicianType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
