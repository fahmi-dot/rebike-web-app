import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProfileRequest,
  updateProfileRequest,
} from "../../store/mitra/mitraSlice";
import { changePasswordRequest } from "../../store/auth/authSlice";
import Card from "../../components/ui/Card";
import toast from "react-hot-toast";

export default function Profil() {
  const dispatch = useDispatch();
  const { profile, profileLoading, mutationLoading } = useSelector(
    (state) => state.mitra
  );
  const authMutationLoading = useSelector(
    (state) => state.auth.mutationLoading
  );

  const [formData, setFormData] = useState({
    bankName: "",
    bankAccountName: "",
    bankAccountNumber: "",
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        bankName: profile.bankName || "",
        bankAccountName: profile.bankAccountName || "",
        bankAccountNumber: profile.bankAccountNumber || "",
        isVerified: profile.isVerified,
      });
    }
  }, [profile]);

  const handleInfoChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.bankName ||
      !formData.bankAccountName ||
      !formData.bankAccountNumber
    ) {
      toast.error("Semua field informasi bank harus diisi.");
      return;
    }
    dispatch(updateProfileRequest({ profileData: formData }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (
      !passwordData.oldPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      toast.error("Semua field password harus diisi.");
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Password baru dan konfirmasi tidak cocok.");
      return;
    }
    dispatch(changePasswordRequest(passwordData));
    setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <div className="space-y-8">
      {!profileLoading && profile && !profile.isVerified && (
        <Card className="bg-yellow-50 border-yellow-300">
          <div className="flex items-center gap-4">
            <span className="text-3xl">⚠️</span>
            <div>
              <h4 className="font-bold text-yellow-800">
                Akun Belum Terverifikasi
              </h4>
              <p className="text-sm text-yellow-700">
                Akun Anda sedang dalam proses peninjauan oleh Admin. Anda belum
                bisa menambah armada atau melakukan pencairan dana. Silakan
                hubungi admin untuk informasi lebih lanjut.
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="font-semibold mb-6 text-slate-800 text-xl">
          Informasi Bank & Pencairan Dana
        </h3>
        {profileLoading ? (
          <p>Memuat profil...</p>
        ) : (
          <form onSubmit={handleInfoSubmit} className="max-w-lg space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Nama Bank
              </label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleInfoChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Nama Pemilik Rekening
              </label>
              <input
                type="text"
                name="bankAccountName"
                value={formData.bankAccountName}
                onChange={handleInfoChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Nomor Rekening
              </label>
              <input
                type="text"
                name="bankAccountNumber"
                value={formData.bankAccountNumber}
                onChange={handleInfoChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={mutationLoading}
                className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-teal-700 disabled:bg-slate-400"
              >
                {mutationLoading ? "Menyimpan..." : "Simpan Info Bank"}
              </button>
            </div>
          </form>
        )}
      </Card>

      <Card>
        <h3 className="font-semibold mb-6 text-slate-800 text-xl">
          Ubah Password
        </h3>
        <form onSubmit={handlePasswordSubmit} className="max-w-lg space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password Lama
            </label>
            <input
              type="password"
              name="oldPassword"
              value={passwordData.oldPassword}
              onChange={handlePasswordChange}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password Baru
            </label>
            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Konfirmasi Password Baru
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            />
          </div>
          <div className="pt-2">
            <button
              type="submit"
              disabled={authMutationLoading}
              className="px-4 py-2 bg-slate-700 text-white rounded-md hover:bg-slate-800 disabled:bg-slate-400"
            >
              {authMutationLoading ? "Menyimpan..." : "Ubah Password"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
