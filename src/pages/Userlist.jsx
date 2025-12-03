import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/api/iam/users", {
        headers: { "x-mock-user": "u1" } // Admin
      });

      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(`/api/iam/users/${id}`, {
        headers: { "x-mock-user": "u1" },
      });

      fetchUsers(); // refresh users
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Manage Users</h1>
        <Link to="/Users/UsersCreate">
          <button className="bg-blue-600 text-white rounded-3xl p-4">
            Create User
          </button>
        </Link>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Role</th>
            <th className="border px-3 py-2">Password</th>
            <th className="border px-3 py-2">Email</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="border px-3 py-2">{u.id}</td>
              <td className="border px-3 py-2">{u.name}</td>
              <td className="border px-3 py-2">{u.role}</td>
              <td className="border px-3 py-2">{u.password}</td>
              <td className="border px-3 py-2">{u.email}</td>

              <td className="border px-3 py-2">
                <Link to={`/Users/UsersEdit/${u.id}`}>
                  <button className="px-2 py-1 bg-blue-500 text-white mr-2">
                    Edit
                  </button>
                </Link>

                <button
                  onClick={() => handleDelete(u.id)}
                  className="px-2 py-1 bg-red-500 text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
