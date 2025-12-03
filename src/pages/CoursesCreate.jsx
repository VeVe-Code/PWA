import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function CourseCreate() {
  const [refId, setRefId] = useState("");
  const [title, setTitle] = useState("");
  const [clinicianType, setClinicianType] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); // ✔ FIXED

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/api/courses/create",
        { refId, title, clinicianType },
        {
          headers: { "x-mock-user": "u1" } // Admin role
        }
      );

      if (res.status === 201) {   // ✔ FIXED
        navigate("/Courses");
      }

      setMessage("Course created successfully!");
      console.log(res.data);

    } catch (err) {
      setMessage("Error creating course");
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Create Course</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Ref ID"
          value={refId}
          onChange={(e) => setRefId(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border p-2"
          value={clinicianType}
          onChange={(e) => setClinicianType(e.target.value)}
        >
          <option value="">Select Clinician Type</option>
          <option value="doctor">Doctor</option>
          <option value="nurse">Nurse</option>
        </select>

        <button className="bg-blue-600 text-white p-2 rounded">
          Create
        </button>

        {message && <p className="mt-2">{message}</p>}
      </form>
    </div>
  );
}
