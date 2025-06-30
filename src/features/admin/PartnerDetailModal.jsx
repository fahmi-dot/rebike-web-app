import Modal from "../../components/ui/Modal";
import { useSelector, useDispatch } from "react-redux";
import { clearPartnerDetail } from "../../store/admin/adminSlice";

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-slate-100 last:border-b-0">
    <span className="text-sm text-slate-500">{label}</span>
    <span className="text-sm font-medium text-slate-800 text-right">
      {value}
    </span>
  </div>
);

export default function PartnerDetailModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { selectedPartner, detailLoading } = useSelector(
    (state) => state.admin
  );

  const handleClose = () => {
    dispatch(clearPartnerDetail());
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={`Detail Mitra`}>
      {detailLoading && <p>Memuat detail...</p>}
      {selectedPartner && (
        <div className="space-y-2">
          <DetailRow label="ID Mitra" value={selectedPartner.id} />
          <DetailRow label="Nama Pemilik" value={selectedPartner.name} />
          <DetailRow label="Email" value={selectedPartner.email} />
          <hr className="my-2" />
          <DetailRow label="Nama Rental" value={selectedPartner.locationName} />
          <DetailRow label="Total Motor" value={selectedPartner.totalBikes} />
          <DetailRow
            label="Status"
            value={
              selectedPartner.isVerified
                ? "Terverifikasi"
                : "Menunggu Verifikasi"
            }
          />
        </div>
      )}
    </Modal>
  );
}
