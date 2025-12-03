import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function NewsCreate() {
  let { id } = useParams();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState("active");
  const [contentPath, setContentPath] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;
      if (id) {
        res = await axios.put(
          "/api/news/" + id,
          { title, slug, status, contentPath },
          { headers: { "x-mock-user": "u1" } }
        );
      } else {
        res = await axios.post(
          "/api/news",
          { title, slug, status, contentPath },
          { headers: { "x-mock-user": "u1" } }
        );
      }

      if (res.status === 201) {
        navigate("/News");
      }
    } catch (err) {
      console.error("News create error:", err);
    }
  };

  useEffect(() => {
    if (id) {
      let fetchNews = async () => {
        try {
          // ❌ WRONG: /api/news/item/${id}
          // ✅ FIXED:
          const res = await axios.get(`/api/news/${id}`, {
            headers: { "x-mock-user": "u1" }
          });

          let data = res.data;

          setTitle(data.title || "");
          setSlug(data.slug || "");
          setContentPath(data.contentPath || "");
          setStatus(data.status || "active");
        } catch (err) {
          console.error("Error fetching news:", err);
        }
      };
      fetchNews();
    }
  }, [id]);

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Create News</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Content Path"
          value={contentPath}
          onChange={(e) => setContentPath(e.target.value)}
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
          Create
        </button>
      </form>
    </div>
  );
}
