import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function BannerList() {
  const [banners, setBanners] = useState([]);
  const handleDelete = async (id) => {
  if (!confirm("Are you sure you want to delete this banner?")) return;

  try {
    await axios.delete(`/api/banners/${id}`, {
      headers: { "x-mock-user": "u1" }
    });

    // Refresh list
    fetchBanners();
  } catch (err) {
    console.error("Delete error:", err);
  }
};

  const fetchBanners = async () => {
    try {
      const res = await axios.get("/api/banners", {
        headers: { "x-mock-user": "u1" }
      });

      // API returns an array, so use res.data directly
      setBanners(Array.isArray(res.data) ? res.data : []);

    } catch (err) {
      console.error("Error fetching banners:", err);
      setBanners([]);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);


  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Manage Banners</h1>

        <Link to="/banner/create">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Create Banner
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
          {banners.map((b) => (
            <tr key={b.id}>
              <td className="border px-3 py-2">{b.id}</td>
              <td className="border px-3 py-2">{b.title}</td>
              <td className="border px-3 py-2">{b.status}</td>
              <td className="border px-3 py-2">
                <Link to={`/banner/edit/${b.id}`}>
                  <button className="px-2 py-1 bg-blue-500 text-white mr-2">
                    Edit
                  </button>
                </Link>

<button
  className="px-2 py-1 bg-red-500 text-white"
  onClick={() => handleDelete(b.id)}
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
