import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import AdminLoginPage from "./pages/auth/AdminLoginPage.jsx";
import MitraPanel from "./pages/MitraPanel.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import MitraDashboard from "./features/mitra/MitraDashboard.jsx";
import PesananManagement from "./features/mitra/PesananManagement.jsx";
import ArmadaManagement from "./features/mitra/ArmadaManagement.jsx";
import Laporan from "./features/mitra/Laporan.jsx";
import Profil from "./features/mitra/Profil.jsx";
import AdminDashboard from "./features/admin/AdminDashboard.jsx";
import UserManagement from "./features/admin/UserManagement.jsx";
import TransactionManagement from "./features/admin/TransactionManagement.jsx";
import ContentManagement from "./features/admin/ContentManagement.jsx";
import FinanceManagement from "./features/admin/FinanceManagement.jsx";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage.jsx";
import RegisterPage from "./pages/auth/RegisterPage.jsx";
import VerifyEmailPage from "./pages/auth/VerifyEmailPage.jsx";
import SsoCallbackPage from "./pages/auth/SsoCallbackPage.jsx";
import PlatformSettings from "./features/admin/PlatformSettings.jsx";
import BikeListPage from "./pages/BikeListPage.jsx";
import BikeDetailPage from "./pages/BikeDetailPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/bikes" element={<BikeListPage />} />
      <Route path="/bikes/:id" element={<BikeDetailPage />} />
      <Route path="/login/admin" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/auth/sso-callback" element={<SsoCallbackPage />} />

      <Route
        path="/mitra/*"
        element={
          <ProtectedRoute requiredRole="ROLE_PARTNER">
            <Routes>
              <Route path="/" element={<MitraPanel />}>
                <Route index element={<MitraDashboard />} />
                <Route path="dashboard" element={<MitraDashboard />} />
                <Route path="pesanan" element={<PesananManagement />} />
                <Route path="armada" element={<ArmadaManagement />} />
                <Route path="laporan" element={<Laporan />} />
                <Route path="profil" element={<Profil />} />
              </Route>
            </Routes>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requiredRole="ROLE_ADMIN">
            <Routes>
              <Route path="/" element={<AdminPanel />}>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="pengguna" element={<UserManagement />} />
                <Route path="transaksi" element={<TransactionManagement />} />
                <Route path="konten" element={<ContentManagement />} />
                <Route path="keuangan" element={<FinanceManagement />} />
                <Route path="settings" element={<PlatformSettings />} />
              </Route>
            </Routes>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
