// src/pages/auth/RegisterPage.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerRequest } from "../../store/auth/authSlice";
import LandingLayout from "../../components/layout/LandingLayout";
import MitraLoginModal from "../../components/auth/MitraLoginModal"; // 1. Import Modal

export default function RegisterPage() {
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { mutationLoading, error } = useSelector((state) => state.auth);

  // 2. Tambahkan state dan handler untuk modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenLoginModal = () => setIsModalOpen(true);
  const handleCloseLoginModal = () => setIsModalOpen(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert("Anda harus menyetujui Syarat & Ketentuan.");
      return;
    }
    // eslint-disable-next-line no-unused-vars
    const { agreeTerms, ...userData } = formData;
    dispatch(
      registerRequest({
        userData: { ...userData, phoneNumber: `+62${userData.phoneNumber}` },
        // Setelah registrasi berhasil, kita buka modal login
        onComplete: () => handleOpenLoginModal(),
      })
    );
  };

  return (
    // 3. Teruskan fungsi onLoginClick ke LandingLayout
    <LandingLayout onLoginClick={handleOpenLoginModal}>
      <div className="flex min-h-screen pt-16">
        {" "}
        {/* pt-16 untuk memberi ruang dari header */}
        <div
          className="hidden lg:flex w-1/2 items-center justify-center p-12 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 w-1/2 bg-black/50"></div>
          <div className="relative text-white text-left">
            <h1 className="text-5xl font-extrabold font-poppins leading-tight">
              Siap Kembangkan <br /> Usahamu?
            </h1>
            <p className="mt-4 text-2xl font-semibold">
              Ayo Jadi Mitra Rebike!
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-right mb-4">
              <span className="text-sm text-slate-500">Sudah punya akun? </span>
              {/* Tombol ini juga sekarang membuka modal */}
              <button
                onClick={handleOpenLoginModal}
                className="text-sm font-semibold text-brand-primary hover:underline"
              >
                Login di sini
              </button>
            </div>
            <h2 className="text-3xl font-bold mb-2">Registrasi</h2>
            <p className="text-slate-500 mb-6">
              Daftar Sekarang dan Biarkan Kami yang Mencari Pelanggan untuk
              Anda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1 text-slate-600">
                  *username
                </label>
                <input
                  name="username"
                  type="text"
                  onChange={handleChange}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">
                  Username minimal 8 karakter
                </p>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 text-slate-600">
                  *email
                </label>
                <input
                  name="email"
                  type="email"
                  onChange={handleChange}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">
                  email harus menyertakan '@'
                </p>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 text-slate-600">
                  *password
                </label>
                <input
                  name="password"
                  type="password"
                  onChange={handleChange}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">
                  password harus 8 karakter
                </p>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 text-slate-600">
                  *no telfon
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 text-sm text-slate-900 bg-slate-200 border border-r-0 border-slate-300 rounded-l-lg">
                    +62
                  </span>
                  <input
                    name="phoneNumber"
                    type="tel"
                    onChange={handleChange}
                    className="w-full p-2.5 border border-slate-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
              )}

              <div className="flex items-center">
                <input
                  id="agreeTerms"
                  name="agreeTerms"
                  type="checkbox"
                  onChange={handleChange}
                  checked={formData.agreeTerms}
                  className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                <label
                  htmlFor="agreeTerms"
                  className="ml-2 block text-sm text-gray-900"
                >
                  I agree to the{" "}
                  <a
                    href="#"
                    className="font-medium text-brand-primary hover:underline"
                  >
                    terms and condition
                  </a>{" "}
                  of Rebike
                </label>
              </div>

              <button
                type="submit"
                disabled={mutationLoading}
                className="w-full bg-brand-primary hover:bg-brand-hover text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition disabled:bg-slate-400"
              >
                {mutationLoading ? "Mendaftar..." : "Registrasi"}
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* 4. Render modal di sini */}
      <MitraLoginModal isOpen={isModalOpen} onClose={handleCloseLoginModal} />
    </LandingLayout>
  );
}
