import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  resetPasswordRequest,
  resetAuthStatus,
  forgotPasswordRequest,
} from "../../store/auth/authSlice";
import toast from "react-hot-toast";
import CountdownTimer from "../../components/ui/CountdownTimer";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { mutationLoading, resetPasswordSuccess, error } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (resetPasswordSuccess) {
      toast.success("Password berhasil direset! Silakan login kembali.");
      dispatch(resetAuthStatus());
      navigate("/login");
    }
  }, [resetPasswordSuccess, navigate, dispatch]);

  if (!email) {
    return <Navigate to="/forgot-password" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newPassword.length < 8) {
      toast.error("Password baru minimal harus 8 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Password dan konfirmasi tidak cocok.");
      return;
    }

    dispatch(resetPasswordRequest({ email, otp, newPassword }));
  };

  const handleResend = () => {
    dispatch(forgotPasswordRequest({ email }));
    toast.success("OTP baru untuk reset password telah dikirim.");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-panel-bg">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center mb-2 text-teal-600">
          Atur Ulang Password
        </h2>
        <p className="text-center text-slate-500 mb-6">
          Masukkan OTP dan password baru Anda (minimal 8 karakter).
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="otp"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Kode OTP
            </label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label
              htmlFor="password_baru"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Password Baru
            </label>
            <input
              type="password"
              id="password_baru"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label
              htmlFor="konfirmasi_password"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Konfirmasi Password Baru
            </label>
            <input
              type="password"
              id="konfirmasi_password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={mutationLoading}
            className="w-full bg-teal-600 text-white py-2.5 rounded-lg hover:bg-teal-700 transition font-semibold disabled:bg-slate-400"
          >
            {mutationLoading ? "Menyimpan..." : "Reset Password"}
          </button>
        </form>

        <CountdownTimer
          initialSeconds={60}
          onTimeout={() => toast.info("Waktu habis, silakan kirim ulang OTP.")}
          onResend={handleResend}
        />
      </div>
    </section>
  );
}
