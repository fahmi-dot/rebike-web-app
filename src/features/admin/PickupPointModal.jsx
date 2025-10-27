import { useState, useEffect } from "react";
import Modal from "../../components/ui/Modal";

const PickupPointModal = ({ isOpen, onClose, onSubmit, point, isLoading }) => {
  const [locationName, setLocationName] = useState("");
  const [address, setAddress] = useState("");
  const isEditMode = !!point;

  useEffect(() => {
    if (isEditMode) {
      setLocationName(point.locationName);
      setAddress(point.address);
    } else {
      setLocationName("");
      setAddress("");
    }
  }, [point, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ locationName, address });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? "Edit Titik Jemput" : "Tambah Titik Jemput Baru"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Nama Lokasi
          </label>
          <input
            type="text"
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Alamat Lengkap
          </label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            rows="3"
            required
          ></textarea>
        </div>
        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-teal-700 disabled:bg-slate-400"
          >
            {isLoading ? "Menyimpan..." : isEditMode ? "Update" : "Simpan"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default PickupPointModal;
