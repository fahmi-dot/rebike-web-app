import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllPayoutsRequest,
  processPayoutRequest,
} from "../../store/admin/adminSlice";
import Card from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";
import toast from "react-hot-toast";

const PayoutActions = ({ payout, onProcess }) => {
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [reason, setReason] = useState("");

  const handleApprove = () => {
    if (
      window.confirm(
        `Anda yakin ingin menyetujui pencairan dana sebesar Rp ${payout.amount.toLocaleString(
          "id-ID"
        )}?`
      )
    ) {
      onProcess(payout.id, "APPROVED", "Approved by admin");
    }
  };

  const handleReject = () => {
    if (!reason.trim()) {
      toast.error("Alasan penolakan harus diisi.");
      return;
    }
    onProcess(payout.id, "REJECTED", reason);
    setIsRejectModalOpen(false);
  };

  if (payout.status !== "PENDING") {
    return <span className="text-xs text-slate-500">Telah Diproses</span>;
  }

  return (
    <>
      <button
        onClick={handleApprove}
        className="text-teal-600 hover:text-teal-800 text-xs font-semibold"
      >
        Setujui
      </button>
      <button
        onClick={() => setIsRejectModalOpen(true)}
        className="text-red-600 hover:text-red-800 ml-4 text-xs font-semibold"
      >
        Tolak
      </button>
      <Modal
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        title="Tolak Pencairan Dana"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Alasan Penolakan
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-1 block w-full rounded-md"
              rows="3"
            ></textarea>
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsRejectModalOpen(false)}
              className="px-4 py-2 bg-slate-200 rounded-md"
            >
              Batal
            </button>
            <button
              onClick={handleReject}
              className="px-4 py-2 bg-red-600 text-white rounded-md"
            >
              Tolak
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default function FinanceManagement() {
  const dispatch = useDispatch();
  // eslint-disable-next-line no-unused-vars
  const { allPayouts, payoutsLoading, mutationLoading } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(fetchAllPayoutsRequest());
  }, [dispatch]);

  const handleProcessPayout = (payoutId, status, notes) => {
    dispatch(processPayoutRequest({ payoutId, status, notes }));
  };

  const getStatusChip = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "APPROVED":
        return "bg-green-100 text-green-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <Card>
      <h3 className="font-semibold mb-4 text-slate-800">
        Manajemen Keuangan & Pencairan Dana
      </h3>
      {payoutsLoading ? (
        <p>Memuat data...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Nama Mitra</th>
                <th className="p-3">Jumlah</th>
                <th className="p-3">Info Bank</th>
                <th className="p-3">Status</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {allPayouts.map((payout) => (
                <tr key={payout.id} className="border-b last:border-b-0">
                  <td className="p-3">
                    {new Date(payout.requestedAt).toLocaleString("id-ID")}
                  </td>
                  <td className="p-3 font-medium">{payout.partnerName}</td>
                  <td className="p-3">
                    Rp {payout.amount.toLocaleString("id-ID")}
                  </td>
                  <td className="p-3 text-xs">{payout.bankDetailsSnapshot}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusChip(
                        payout.status
                      )}`}
                    >
                      {payout.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <PayoutActions
                      payout={payout}
                      onProcess={handleProcessPayout}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
