import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router";

export default function AdminUserForm() {
  const { id } = useParams(); // check edit mode
  const navigate = useNavigate();

  // form state
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // -------------------------
  // SUBMIT HANDLER
  // -------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (id) {
        // UPDATE USER
        res = await axios.put(
          `/api/iam/users/${id}`,
          { name, email, role, password },
          { headers: { "x-mock-user": "u1" } }
        );
      } else {
        // CREATE USER
        res = await axios.post(
          "/api/iam/users",
          { name, email, role, password },
          { headers: { "x-mock-user": "u1" } }
        );
      }

      // success redirect
      if (res.status === 201 || res.status === 200) {
        navigate("/Users");
      }

      setMessage("User saved successfully!");

    } catch (err) {
      console.error(err);
      setMessage("Error saving user");
    }
  };

  // -------------------------
  // LOAD USER WHEN EDIT
  // -------------------------
  useEffect(() => {
    if (!id) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get(`/api/iam/users/${id}`, {
          headers: { "x-mock-user": "u1" }
        });

        if (res.status === 200) {
          setEmail(res.data.email);
          setName(res.data.name);
          setPassword(res.data.password || "");
          setRole(res.data.role);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    fetchUser();
  }, [id]);

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">
        {id ? "Edit User" : "Create User"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="border p-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        <button className="bg-blue-600 text-white p-2 rounded">
          {id ? "Update" : "Create"}
        </button>

        {message && <p className="mt-2">{message}</p>}
      </form>
    </div>
  );
}
