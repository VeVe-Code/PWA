import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";


export default function OrderList() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("/api/orders", {
        headers: { "x-mock-user": "u1" }
      });

      const data = res.data;

      setOrders(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("Error loading orders:", err);
      setOrders([]);
    }
  };
  
  const cancelOrder = async (id) => {
    if (!window.confirm("Cancel this order?")) return;

    try {
      await axios.post(`/api/orders/${id}/cancel`, {}, {
        headers: { "x-mock-user": "u1" }
      });

      alert("Order cancelled");
      fetchOrders();
    } catch (err) {
      console.error("Cancel error:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-6">
   <div className="flex justify-between items-center mb-6">
        <div><h1 className="text-xl font-bold mb-4">Order List</h1></div>
        <div><Link to="/orderlist/create"><button className="px-2 py-1 bg-blue-400 text-zinc-50 rounded-2xl">create</button></Link></div>
   </div>
     

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Type</th>
            <th className="border px-3 py-2">Status</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="border px-3 py-2">{o.id}</td>
              <td className="border px-3 py-2">{o.orderType}</td>
              <td className="border px-3 py-2">{o.status}</td>
              <Link to={`/orderdetail/${o.id}`}>
  <button className="px-2 py-1 bg-green-600 text-white mr-2">View</button>
</Link>
              <td className="border px-3 py-2">
                <button
                  className="px-2 py-1 bg-red-500 text-white"
                  onClick={() => cancelOrder(o.id)}
                  disabled={o.status === "cancelled"}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
