import { useState } from "react";
import axios from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return toast.error("Please fill all fields");
    }

    try {
      const res = await axios.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      login(res.data);

      // remember me logic
      if (form.remember) {
        localStorage.setItem("token", res.data.token);
      }

      toast.success("Login successful 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-gradient">
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-80 text-white"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Login 🔐
        </h2>

        {/* EMAIL */}
        <div className="flex items-center bg-white/30 p-2 rounded mb-3">
          <FaEnvelope className="mr-2" />
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center bg-white/30 p-2 rounded mb-2">
          <FaLock className="mr-2" />
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          <span
            onClick={() => setShow(!show)}
            className="cursor-pointer ml-2"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* REMEMBER + FORGOT */}
        <div className="flex justify-between items-center text-sm mb-4">
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(e) =>
                setForm({ ...form, remember: e.target.checked })
              }
            />
            Remember me
          </label>

          <Link to="/forgot-password" className="underline">
            Forgot?
          </Link>
        </div>

        {/* BUTTON */}
        <button className="w-full bg-white text-purple-600 py-2 rounded font-semibold hover:scale-105 transition">
          Login
        </button>

        {/* REGISTER LINK */}
        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}