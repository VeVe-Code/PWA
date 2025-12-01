import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function CreateAssessment() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("formative");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  let Navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "/api/assessments/create",
        {
          title: title,
          formType: type
        },
        {
          headers: {
            "x-mock-user": "u2" // Teacher ID
          }
        }
      );

      setMessage("Created successfully!");
       Navigate("/assessment");
      setTitle("");

    } catch (err) {
      setMessage("Failed to create assessment");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Create Assessment</h1>

      {message && (
        <p className="mb-4 text-green-600 font-medium">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Assessment Title</label>
          <input
            type="text"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Enter assessment title..."
          />
        </div>

        {/* Type */}
        <div>
          <label className="block mb-1 font-medium">Assessment Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          >
            <option value="formative">Formative</option>
            <option value="summative">Summative</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Assessment"}
        </button>
      </form>
    </div>
  );
}
