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
            <LogIn className="w-10 h-10 text-teal-600 mb-2" />
            <span className="font-semibold text-lg">Login Mitra</span>
          </Link>
          <Link
            to="/login/admin"
            className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-all duration-300"
          >
            <UserCog className="w-10 h-10 text-slate-600 mb-2" />
            <span className="font-semibold text-lg">Login Admin</span>
          </Link>
        </div>
        <div className="mt-8 text-center text-sm">
          <Link
            to="/"
            className="text-slate-500 hover:text-teal-600 transition"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
