import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFinancialSummaryRequest } from "../../store/mitra/mitraSlice";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";

export default function Laporan() {
  const dispatch = useDispatch();
  const { financialSummary, summaryLoading } = useSelector(
    (state) => state.mitra
  );

  useEffect(() => {
    dispatch(fetchFinancialSummaryRequest());
  }, [dispatch]);

  if (summaryLoading) {
    return (
      <Card>
        <p>Memuat laporan...</p>
      </Card>
    );
  }

  if (!financialSummary) {
    return (
      <Card>
        <p>Data laporan tidak tersedia.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Laporan & Keuangan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Pendapatan (Selesai)"
          value={`Rp ${financialSummary.totalRevenue.toLocaleString("id-ID")}`}
          valueColor="text-teal-600"
        />
        <StatCard
          title="Transaksi Selesai"
          value={financialSummary.totalCompletedTransactions}
        />
        <StatCard
          title="Transaksi Menunggu"
          value={financialSummary.totalPendingTransactions}
        />
      </div>
      <Card>
        <h3 className="font-semibold mb-4 text-slate-800">
          Riwayat Pencairan Dana
        </h3>
        <p className="text-slate-500">
          Fitur riwayat pencairan dana akan tersedia di pembaruan selanjutnya.
        </p>
      </Card>
    </div>
  );
}
