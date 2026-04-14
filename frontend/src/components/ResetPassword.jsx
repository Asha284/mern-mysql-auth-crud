import { useState } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const tokenFromState = location.state?.token || "";

  const [form, setForm] = useState({
    token: tokenFromState,
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.token || !form.password || !form.confirmPassword) {
      return toast.error("All fields required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      await axios.post("/auth/reset-password", {
        token: form.token,
        password: form.password,
      });

      toast.success("Password reset successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-green-500 to-blue-500">
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 p-8 rounded-xl text-white w-80"
      >
        <h2 className="text-2xl mb-4 text-center">Reset Password</h2>

        <input
          placeholder="Token"
          className="w-full p-2 mb-2 rounded bg-white/30"
          value={form.token}
          onChange={(e) => setForm({ ...form, token: e.target.value })}
        />

        <input
          type="password"
          placeholder="New Password"
          className="w-full p-2 mb-2 rounded bg-white/30"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-2 mb-4 rounded bg-white/30"
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />

        <button className="w-full bg-white text-green-600 py-2 rounded">
          Reset
        </button>
      </form>
    </div>
  );
}