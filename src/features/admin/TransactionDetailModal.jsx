import Modal from "../../components/ui/Modal";

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-slate-100 last:border-b-0">
    <span className="text-sm text-slate-500">{label}</span>
    <span className="text-sm font-medium text-slate-800 text-right">
      {value}
    </span>
  </div>
);

export default function TransactionDetailModal({
  isOpen,
  onClose,
  transaction,
}) {
  if (!transaction) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Detail Transaksi #${transaction.transactionID.substring(0, 6)}`}
    >
      <div className="space-y-2">
        <DetailRow label="Status Booking" value={transaction.bookingStatus} />
        <DetailRow
          label="Status Pembayaran"
          value={transaction.paymentStatus}
        />
        <hr className="my-2" />
        <DetailRow
          label="Pelanggan"
          value={`${transaction.customer.firstName} ${transaction.customer.lastName}`}
        />
        <DetailRow label="Email Pelanggan" value={transaction.customer.email} />
        <DetailRow label="Telepon" value={transaction.customer.phoneNumber} />
        <hr className="my-2" />
        <DetailRow
          label="Motor"
          value={`${transaction.bike.name || transaction.bike.brand}`}
        />
        <DetailRow
          label="ID Motor"
          value={transaction.bike.bikeID.substring(0, 8)}
        />
        <DetailRow
          label="Tanggal Sewa"
          value={`${transaction.startDate} s/d ${transaction.endDate}`}
        />
        <hr className="my-2" />
        <DetailRow
          label="Biaya Pokok"
          value={`Rp ${transaction.baseCost.toLocaleString("id-ID")}`}
        />
        <DetailRow
          label="Total Biaya"
          value={`Rp ${transaction.totalCost.toLocaleString("id-ID")}`}
        />
      </div>
    </Modal>
  );
}
