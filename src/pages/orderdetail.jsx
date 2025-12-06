import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(`/api/orders/${id}`, {
        headers: { "x-mock-user": "u1" }
      });

      setOrder(res.data);
    } catch (err) {
      console.error("Error fetching order detail:", err);
      setOrder(null);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  if (!order) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        className="mb-4 px-3 py-1 bg-gray-300 rounded"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Order Detail</h1>

      <div className="border p-4 rounded-lg bg-white shadow">
        <p><strong>ID:</strong> {order.id}</p>
        <p><strong>Type:</strong> {order.orderType}</p>
        <p><strong>Status:</strong> {order.status}</p>

        {order.details && (
          <p className="mt-2">
            <strong>Details:</strong> {order.details}
          </p>
        )}
      </div>
    </div>
  );
}
