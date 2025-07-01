// src/components/auth/MitraLoginModal.jsx

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest } from "../../store/auth/authSlice";
import { X, Eye, EyeOff } from "lucide-react";

const MitraLoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("mitra@example.com");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isOpen && isAuthenticated && user?.roles.includes("ROLE_PARTNER")) {
      navigate("/mitra/dashboard", { replace: true });
    }
  }, [isAuthenticated, user, navigate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    dispatch(loginRequest({ credentials: { email, password } }));
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      {/* KONTEN MODAL BARU DENGAN DUA KOLOM */}
      <div
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition z-10"
        >
          <X size={24} />
        </button>

        {/* Kolom Kiri - Logo */}
        <div className="hidden md:flex flex-col items-center justify-center bg-brand-inset p-12">
          <img src="/vite.svg" alt="ReBike Logo" className="w-48 h-auto" />
          {/* Jika Anda punya logo versi teks, bisa ditambahkan di bawahnya */}
        </div>

        {/* Kolom Kanan - Form */}
        <div className="p-8 sm:p-10">
          <div className="flex flex-col items-center md:items-start mb-6 text-center md:text-left">
            {/* Logo untuk tampilan mobile */}
            <img
              src="/vite.svg"
              alt="ReBike Logo"
              className="h-12 w-auto mb-4 md:hidden"
            />
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-800">
              Welcome to <span className="text-orange-500">ReBike</span>
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Kelola bisnismu dengan lebih mudah dengan e-panel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-slate-700 text-sm font-bold mb-1"
              >
                *email
              </label>
              <input
                type="email"
                id="email"
                className="border border-slate-300 rounded-lg w-full py-2.5 px-4 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="masukan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-slate-700 text-sm font-bold mb-1"
              >
                *password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="border border-slate-300 rounded-lg w-full py-2.5 px-4 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-teal-500"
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
              {error ? (
                <p className="text-red-500 text-xs mt-1">{error}</p>
              ) : (
                <p className="text-red-500 text-xs italic mt-1">
                  *password must 8 character
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-all duration-300 disabled:bg-slate-400"
            >
              {loading ? "Loading..." : "Next"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-500 text-sm">
              Don't have an Account?{" "}
              <Link
                to="/register"
                className="text-brand-primary font-semibold hover:underline"
              >
                Registrasi
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MitraLoginModal;
