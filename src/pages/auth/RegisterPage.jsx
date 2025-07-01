/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { registerRequest, resetAuthStatus } from "../../store/auth/authSlice";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutationLoading, error, registerSuccess } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    agreeTerms: false,
  });

  useEffect(() => {
    if (registerSuccess) {
      toast.success(
        "Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi."
      );
      navigate("/verify-email", { state: { email: formData.email } });
      dispatch(resetAuthStatus());
    }
  }, [registerSuccess, navigate, dispatch, formData.email]);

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
      toast.error("Anda harus menyetujui Syarat & Ketentuan.");
      return;
    }

    const { agreeTerms, ...userData } = formData;
    const finalUserData = { ...userData, role: "PARTNER" };

    dispatch(registerRequest({ userData: finalUserData }));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-panel-bg p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center mb-1 text-teal-600 font-poppins">
          Daftar Sebagai Mitra
        </h2>
        <p className="text-center text-slate-500 mb-6">
          Mulai kembangkan bisnis rental Anda bersama kami.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-600">
              Username
            </label>
            <input
              name="username"
              type="text"
              onChange={handleChange}
              className="w-full p-2.5 border border-slate-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-600">
              Email
            </label>
            <input
              name="email"
              type="email"
              onChange={handleChange}
              className="w-full p-2.5 border border-slate-300 rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-600">
              Password
            </label>
            <input
              name="password"
              type="password"
              onChange={handleChange}
              className="w-full p-2.5 border border-slate-300 rounded-lg"
              required
            />
            <p className="text-xs text-slate-400 mt-1">Minimal 8 karakter.</p>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-600">
              Nomor Telepon
            </label>
            <input
              name="phoneNumber"
              type="tel"
              onChange={handleChange}
              className="w-full p-2.5 border border-slate-300 rounded-lg"
              required
            />
          </div>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          <div className="flex items-center">
            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              onChange={handleChange}
              checked={formData.agreeTerms}
              className="h-4 w-4 rounded border-gray-300 text-teal-600"
            />
            <label
              htmlFor="agreeTerms"
              className="ml-2 block text-sm text-gray-900"
            >
              Saya setuju dengan{" "}
              <a
                href="#"
                className="font-medium text-brand-primary hover:underline"
              >
                Syarat & Ketentuan
              </a>
              .
            </label>
          </div>

          <button
            type="submit"
            disabled={mutationLoading}
            className="w-full bg-brand-primary hover:bg-brand-hover text-white font-bold py-3 px-4 rounded-lg"
          >
            {mutationLoading ? "Mendaftar..." : "Registrasi"}
          </button>
        </form>
      </div>
    </section>
  );
}
