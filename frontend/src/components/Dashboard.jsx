import { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  FaCheckCircle,
  FaClock,
  FaList,
  FaTasks,
} from "react-icons/fa";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "active",
  });
  const [editId, setEditId] = useState(null);

  const fetchItems = async () => {
    const res = await axios.get("/items");
    setItems(res.data);
  };

  const fetchStats = async () => {
    const res = await axios.get("/items/stats");
    setStats(res.data);
  };

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.description) return;

    if (editId) {
      await axios.put(`/items/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("/items", form);
    }

    setForm({ title: "", description: "", status: "active" });
    fetchItems();
    fetchStats();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await axios.delete(`/items/${id}`);
    fetchItems();
    fetchStats();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const statusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-600";
      case "pending":
        return "bg-yellow-100 text-yellow-600";
      case "completed":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-700 flex items-center gap-2">
          <FaTasks /> Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        <StatCard icon={<FaList />} label="Total" value={stats.total} color="blue" />
        <StatCard icon={<FaCheckCircle />} label="Active" value={stats.active} color="green" />
        <StatCard icon={<FaClock />} label="Pending" value={stats.pending} color="yellow" />
        <StatCard icon={<FaTasks />} label="Completed" value={stats.completed} color="purple" />
      </div>

      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow mb-8 flex flex-wrap gap-3">
        <input
          placeholder="Title"
          className="border p-2 rounded flex-1 min-w-[150px]"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          className="border p-2 rounded flex-1 min-w-[150px]"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <select
          className="border p-2 rounded"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* ITEMS */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>

              <span
                className={`text-xs px-2 py-1 rounded mt-1 inline-block ${statusColor(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🔥 STAT CARD COMPONENT */
function StatCard({ icon, label, value, color }) {
  const colors = {
    blue: "text-blue-500",
    green: "text-green-500",
    yellow: "text-yellow-500",
    purple: "text-purple-500",
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow hover:scale-105 transition text-center">
      <div className={`text-2xl mb-2 ${colors[color]}`}>{icon}</div>
      <h3 className="text-gray-500">{label}</h3>
      <p className={`text-2xl font-bold ${colors[color]}`}>
        {value || 0}
      </p>
    </div>
  );
}