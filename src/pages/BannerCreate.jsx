import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function BannerCreate() {
  let { id } = useParams();

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("active");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (id) {
        res = await axios.put(
          "/api/banners/" + id,
          { title, status },
          { headers: { "x-mock-user": "u1" } }
        );
      } else {
        res = await axios.post(
          "/api/banners",
          { title, status },
          { headers: { "x-mock-user": "u1" } }
        );
      }

      if (res.status === 200 || res.status === 201) {
        navigate("/banner");
      }
    } catch (err) {
      console.error("Banner save error:", err);
    }
  };

  useEffect(() => {
    if (id) {
      const fetchBanner = async () => {
        try {
          // FIXED: correct endpoint
          const res = await axios.get(`/api/banners/${id}`, {
            headers: { "x-mock-user": "u1" },
          });

          let data = res.data;

          setTitle(data.title || "");
          setStatus(data.status || "active");
        } catch (err) {
          console.error("Error fetching banner:", err);
        }
      };

      fetchBanner();
    }
  }, [id]);

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">
        {id ? "Edit Banner" : "Create Banner"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Banner Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border p-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="active">Active</option>
          <option value="draft">Draft</option>
        </select>

        <button className="bg-blue-600 text-white p-2 rounded">
          {id ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}
