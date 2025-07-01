import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  forgotPasswordRequest,
  resetAuthStatus,
} from "../../store/auth/authSlice";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutationLoading, forgotPasswordSuccess, error } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (forgotPasswordSuccess) {
      toast.success("Jika email terdaftar, instruksi reset telah dikirim.");
      dispatch(resetAuthStatus());
      navigate("/reset-password", { state: { email } });
    }
  }, [forgotPasswordSuccess, navigate, dispatch, email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgotPasswordRequest({ email }));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-panel-bg">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center mb-1 text-teal-600 font-poppins">
          Lupa Password
        </h2>
        <p className="text-center text-slate-500 mb-6">
          Masukkan email Anda untuk menerima kode OTP.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="anda@email.com"
            />
          </div>
          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
          )}
          <button
            type="submit"
            disabled={mutationLoading}
            className="w-full bg-teal-600 text-white py-2.5 rounded-lg hover:bg-teal-700 transition font-semibold shadow-md disabled:bg-slate-400"
          >
            {mutationLoading ? "Mengirim..." : "Kirim OTP"}
          </button>
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm text-slate-500 hover:text-teal-600 transition"
            >
              Kembali ke Login
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
