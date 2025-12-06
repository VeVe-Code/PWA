import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function NewsList() {
  const [news, setNews] = useState([]);

  const fetchNews = async () => {
    try {
      const res = await axios.get("/api/news", {
        headers: { "x-mock-user": "u1" } // admin
      });

      let data = res.data;

      if (!Array.isArray(data)) {
        console.warn("API did not return array:", data);
        data = [];
      }

      setNews(data);
    } catch (err) {
      console.error("Error fetching news:", err);
      setNews([]);
    }
  };

  // ✅ DELETE API
  const deleteNews = async (id) => {
    if (!window.confirm("Are you sure you want to delete this news item?"))
      return;

    try {
      await axios.delete(`/api/news/${id}`, {
        headers: { "x-mock-user": "u1" } // admin
      });

      // Refresh list after deletion
      fetchNews();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete news.");
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Manage News</h1>
        <Link to="/News/create">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Create News
          </button>
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Title</th>
            <th className="border px-3 py-2">Status</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {news.map((n) => (
            <tr key={n.id}>
              <td className="border px-3 py-2">{n.id}</td>
              <td className="border px-3 py-2">{n.title}</td>
              <td className="border px-3 py-2">{n.status}</td>
              <td className="border px-3 py-2">
                <Link to={`/News/edit/${n.id}`}>
                  <button className="px-2 py-1 bg-blue-500 text-white mr-2">
                    Edit
                  </button>
                </Link>

                {/* ✅ DELETE BUTTON */}
                <button
                  onClick={() => deleteNews(n.id)}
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
