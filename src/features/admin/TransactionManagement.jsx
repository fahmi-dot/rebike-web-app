// eslint-disable-next-line no-unused-vars
import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { useDispatch, useSelector } from "react-redux";
import Card from "../../components/ui/Card";
import TransactionDetailModal from "./TransactionDetailModal";

export default function TransactionManagement() {
  const [selectedTrx, setSelectedTrx] = useState(null);

  const { transactions, loading } = useSelector((state) => ({
    transactions: state.mitra.transactions,
    loading: state.mitra.loading,
  }));

  const handleDetailClick = (trx) => {
    setSelectedTrx(trx);
  };

  const getStatusChip = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "CONFIRMED":
        return "bg-blue-100 text-blue-800";
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <>
      <Card>
        <h3 className="font-semibold mb-4 text-slate-800">
          Manajemen Transaksi
        </h3>
        {loading && <p>Loading transaksi...</p>}
        {!loading && (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Pelanggan</th>
                  <th className="p-3">Motor</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((trx) => (
                  <tr
                    key={trx.transactionID}
                    className="border-b border-slate-100 last:border-b-0"
                  >
                    <td className="p-3">
                      #{trx.transactionID.substring(0, 6)}
                    </td>
                    <td className="p-3">{trx.customer.firstName}</td>
                    <td className="p-3">{trx.bike.brand}</td>
                    <td className="p-3">
                      Rp {trx.totalCost.toLocaleString("id-ID")}
                    </td>
                    <td className="p-3">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${getStatusChip(
                          trx.bookingStatus
                        )}`}
                      >
                        {trx.bookingStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDetailClick(trx)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-semibold"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <TransactionDetailModal
        isOpen={!!selectedTrx}
        onClose={() => setSelectedTrx(null)}
        transaction={selectedTrx}
      />
    </>
  );
}
