import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchFinancialSummaryRequest,
  fetchPayoutsRequest,
  requestPayoutRequest,
} from "../../store/mitra/mitraSlice";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import Modal from "../../components/ui/Modal";
import toast from "react-hot-toast";

const PayoutHistoryTable = ({ payouts, loading }) => (
  <div className="overflow-x-auto rounded-lg border border-slate-200 mt-6">
    <table className="w-full text-sm text-left">
      <thead className="bg-slate-50">
        <tr>
          <th className="p-3">Tanggal</th>
          <th className="p-3">Jumlah</th>
          <th className="p-3">Status</th>
          <th className="p-3">Info Bank</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr>
            <td colSpan="4" className="p-4 text-center">
              Memuat riwayat...
            </td>
          </tr>
        ) : (
          payouts.map((payout) => (
            <tr key={payout.id} className="border-b last:border-b-0">
              <td className="p-3">
                {new Date(payout.requestedAt).toLocaleDateString("id-ID")}
              </td>
              <td className="p-3">
                Rp {payout.amount.toLocaleString("id-ID")}
              </td>
              <td className="p-3">{payout.status}</td>
              <td className="p-3 text-xs">{payout.bankDetailsSnapshot}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

export default function Laporan() {
  const dispatch = useDispatch();
  const {
    financialSummary,
    summaryLoading,
    payouts,
    payoutsLoading,
    mutationLoading,
  } = useSelector((state) => state.mitra);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState(0);

  useEffect(() => {
    dispatch(fetchFinancialSummaryRequest());
    dispatch(fetchPayoutsRequest());
  }, [dispatch]);

  const handleRequestPayout = () => {
    if (payoutAmount <= 0) {
      toast.error("Jumlah pencairan harus lebih dari nol.");
      return;
    }
    dispatch(
      requestPayoutRequest({
        amount: payoutAmount,
        closeModal: () => setIsModalOpen(false),
      })
    );
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Laporan & Keuangan
          </h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-primary text-white font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition"
          >
            Ajukan Pencairan Dana
          </button>
        </div>
        {summaryLoading ? (
          <p>Memuat ringkasan...</p>
        ) : (
          financialSummary && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Pendapatan (Selesai)"
                value={`Rp ${financialSummary.totalRevenue.toLocaleString(
                  "id-ID"
                )}`}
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
          )
        )}
        <Card>
          <h3 className="font-semibold mb-4 text-slate-800">
            Riwayat Pencairan Dana
          </h3>
          <PayoutHistoryTable payouts={payouts} loading={payoutsLoading} />
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajukan Pencairan Dana"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Jumlah Pencairan (Rp)
            </label>
            <input
              type="number"
              value={payoutAmount}
              onChange={(e) => setPayoutAmount(Number(e.target.value))}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            />
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-slate-200 rounded-md"
            >
              Batal
            </button>
            <button
              onClick={handleRequestPayout}
              disabled={mutationLoading}
              className="px-4 py-2 bg-brand-primary text-white rounded-md disabled:bg-slate-400"
            >
              {mutationLoading ? "Mengajukan..." : "Ajukan"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
