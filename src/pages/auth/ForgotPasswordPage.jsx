import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import toast from "react-hot-toast";
import { forgotPasswordRequest } from "../../store/auth/authSlice";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    dispatch(
      forgotPasswordRequest({
        email,
        onComplete: () => navigate("/reset-password-otp", { state: { email } }),
      })
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-panel-bg">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-brand-primary">
            Lupa Password
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Masukkan email Anda untuk menerima instruksi reset password.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700"
            >
              Alamat Email
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-3 py-2 placeholder-slate-400 border border-slate-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                placeholder="anda@email.com"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="relative flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-brand-primary border border-transparent rounded-md group hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-slate-400"
            >
              {loading ? "Mengirim..." : "Kirim Instruksi"}
            </button>
          </div>
        </form>
        <div className="text-sm text-center">
          <Link
            to="/"
            className="font-medium text-slate-600 hover:text-brand-primary"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
