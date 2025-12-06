import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OrderCreate() {
  const [orderType, setOrderType] = useState("");
  const [ownerId, setOwnerId] = useState("u1"); // default admin or selectable later

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/api/orders",
        { orderType, ownerId, status: "open" },
        { headers: { "x-mock-user": "u1" } }
      );

      if (res.status === 201) {
        alert("Order created!");
        navigate("/orderlist");
      }
    } catch (err) {
      console.error("Order create error:", err);
      alert("Failed to create order!");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Create Order</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <select
          className="border p-2"
          value={orderType}
          onChange={(e) => setOrderType(e.target.value)}
        >
          <option value="">Select Order Type</option>
          <option value="work">Work</option>
          <option value="leave">Leave</option>
          <option value="equipment">Equipment</option>
        </select>

        <input
          className="border p-2"
          placeholder="Owner ID (optional)"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
        />

        <button className="bg-blue-600 text-white p-2 rounded">
          Create
        </button>
      </form>
    </div>
  );
}
