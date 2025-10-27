import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../components/ui/Card";
import {
  fetchPlatformFeeRequest,
  updatePlatformFeeRequest,
} from "../../store/admin/adminSlice";

export default function PlatformSettings() {
  const dispatch = useDispatch();
  const { dashboardSummary, loading, mutationLoading } = useSelector(
    (state) => state.admin
  );
  const [fee, setFee] = useState("");

  useEffect(() => {
    dispatch(fetchPlatformFeeRequest());
  }, [dispatch]);

  useEffect(() => {
    if (dashboardSummary?.platformFee) {
      setFee(dashboardSummary.platformFee);
    }
  }, [dashboardSummary?.platformFee]);

  const handleSave = () => {
    dispatch(updatePlatformFeeRequest({ fee }));
  };

  return (
    <Card>
      <h3 className="font-semibold mb-6 text-slate-800 text-xl">
        Pengaturan Platform
      </h3>
      {loading && !dashboardSummary?.platformFee ? (
        <p>Memuat pengaturan...</p>
      ) : (
        <div className="max-w-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Persentase Keuntungan Platform (%)
            </label>
            <input
              type="number"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              placeholder="Contoh: 10"
            />
            <p className="text-xs text-slate-500 mt-1">
              Masukkan nilai antara 0 dan 100. Ini adalah potongan yang akan
              diambil dari setiap transaksi mitra.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={handleSave}
              disabled={mutationLoading}
              className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-teal-700 disabled:bg-slate-400"
            >
              {mutationLoading ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
