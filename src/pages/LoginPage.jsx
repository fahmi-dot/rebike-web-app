import { Link } from "react-router-dom";
import { UserCog, LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-panel-bg">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
        <div className="flex items-center justify-center mb-4">
          <img src="/vite.svg" alt="Rebike Logo" className="h-10 w-auto mr-3" />
          <h2 className="text-3xl font-extrabold text-brand-primary font-poppins">
            Rebike Login
          </h2>
        </div>
        <p className="text-slate-500 mb-8">
          Silakan pilih peran Anda untuk melanjutkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/login/mitra"
            className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-all duration-300"
          >
            <LogIn className="w-12 h-12 text-teal-600 mb-3" />
            <span className="font-semibold text-lg text-slate-800">
              Login Mitra
            </span>
            <p className="text-sm text-slate-500 mt-1">
              Untuk manajemen rental motor.
            </p>
          </Link>
          <Link
            to="/login/admin"
            className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-all duration-300"
          >
            <UserCog className="w-12 h-12 text-slate-600 mb-3" />
            <span className="font-semibold text-lg text-slate-800">
              Login Admin
            </span>
            <p className="text-sm text-slate-500 mt-1">
              Untuk manajemen platform.
            </p>
          </Link>
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-teal-600 transition"
          >
            Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </section>
  );
}
