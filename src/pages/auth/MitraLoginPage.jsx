// src/pages/auth/MitraLoginPage.jsx

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest } from "../../store/auth/authSlice";
import { X, Eye, EyeOff } from "lucide-react";

export default function MitraLoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("mitra@example.com");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Jika sudah login sebagai mitra, langsung redirect ke dashboard
    if (isAuthenticated && user?.roles.includes("ROLE_PARTNER")) {
      navigate("/mitra/dashboard", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginRequest({ credentials: { email, password } }));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-panel-bg p-4">
      {/* Container dengan desain seperti modal */}
      <div className="relative bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
        {/* Tombol Close diganti menjadi link Kembali */}
        <Link
          to="/login"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
        >
          <X size={24} />
        </Link>

        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <img src="/vite.svg" alt="ReBike Logo" className="h-14 w-auto mb-3" />
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome to <span className="text-brand-primary">ReBike</span>
          </h2>
          <p className="text-slate-500 text-center text-sm mt-1">
            Kelola bisnismu dengan lebih mudah dengan e-panel
          </p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-slate-700 text-sm font-semibold mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="border border-slate-300 rounded-lg w-full py-2.5 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="masukan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-slate-700 text-sm font-semibold mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="border border-slate-300 rounded-lg w-full py-2.5 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="text-red-500 text-xs italic mt-1">
              *password must 8 character
            </p>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-primary hover:bg-brand-hover text-white font-bold py-2.5 px-4 rounded-lg focus:outline-none focus:shadow-outline transition disabled:bg-slate-400"
          >
            {loading ? "Logging in..." : "Next"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-500 text-sm">
            Don't have an Account?{" "}
            <a
              href="#"
              className="text-brand-primary font-semibold hover:underline"
            >
              Registrasi
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
