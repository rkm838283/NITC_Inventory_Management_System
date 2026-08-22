import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "../styles/dashboardNew.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    document.body.classList.add("login-page");
    return () => document.body.classList.remove("login-page");
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      nav("/dashboard");
    } catch (err) {
      alert("❌ Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl min-h-[600px] grid md:grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-2xl">
        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-700/90 to-cyan-700/80">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
              <span className="text-2xl font-bold text-white">N</span>
            </div>

            <h1 className="text-5xl font-bold text-white leading-tight">
              NITC
              <br />
              Inventory
            </h1>

            <p className="mt-6 text-blue-100 text-lg leading-relaxed max-w-md">
              Smart and efficient inventory management for laboratories and
              departments.
            </p>
          </div>

          <div className="space-y-4 text-blue-100">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-300 rounded-full"></span>
              <span>Manage laboratory inventory</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-300 rounded-full"></span>
              <span>Track equipment and resources</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-300 rounded-full"></span>
              <span>Simple and secure management</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN */}
        <div className="flex items-center justify-center p-8 md:p-12 bg-slate-900/60">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="md:hidden text-center mb-8">
              <div className="inline-flex w-14 h-14 rounded-2xl bg-blue-600 items-center justify-center mb-4">
                <span className="text-2xl font-bold text-white">N</span>
              </div>

              <h1 className="text-3xl font-bold text-white">NITC Inventory</h1>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white">Welcome Back</h2>

              <p className="text-slate-400 mt-2">
                Sign in to access your inventory dashboard.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={submit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  required
                  className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-800/80
                  border border-slate-700
                  text-white
                  placeholder-slate-500
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  required
                  className="w-full px-4 py-3.5 rounded-xl
                  bg-slate-800/80
                  border border-slate-700
                  text-white
                  placeholder-slate-500
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl
                bg-gradient-to-r from-blue-600 to-cyan-600
                hover:from-blue-500 hover:to-cyan-500
                text-white font-semibold
                transition-all duration-300
                shadow-lg shadow-blue-600/20
                disabled:opacity-60
                disabled:cursor-not-allowed"
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>

              {/* Clear */}
              <button
                type="button"
                onClick={() =>
                  setForm({
                    email: "",
                    password: "",
                  })
                }
                className="w-full py-3.5 rounded-xl
                bg-slate-800
                border border-slate-700
                text-slate-300
                hover:bg-slate-700
                transition-all duration-300"
              >
                Clear
              </button>
            </form>

            {/* Register */}
            <div className="mt-8 text-center">
              <p className="text-slate-400 text-sm">Don't have an account?</p>

              <button
                onClick={() => nav("/register")}
                className="mt-2 text-cyan-400
                font-semibold
                hover:text-cyan-300
                hover:underline
                transition"
              >
                Create an Account →
              </button>
            </div>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-slate-800 text-center">
              <p className="text-xs text-slate-500">
                NITC Inventory Management Portal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
