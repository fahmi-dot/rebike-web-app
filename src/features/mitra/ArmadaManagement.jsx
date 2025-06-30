import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBikesRequest,
  addBikeRequest,
  updateBikeRequest,
  deleteBikeRequest,
  updateBikeStatusRequest,
} from "../../store/mitra/mitraSlice";
import Card from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";

const initialBikeState = {
  name: "",
  brand: "",
  plateNumber: "",
  year: new Date().getFullYear(),
  machineCapacity: "125",
  transmissionType: "AUTOMATIC",
  weekdayPricePerDay: 0,
  weekendPricePerDay: 0,
  photoURL: "https://placehold.co/600x400/ccfbf1/0d9488?text=Motor+Anda",
  stock: 1,
};

export default function ArmadaManagement() {
  const dispatch = useDispatch();
  const { bikes, loading, mutationLoading } = useSelector(
    (state) => state.mitra
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBike, setCurrentBike] = useState(initialBikeState);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    dispatch(fetchBikesRequest());
  }, [dispatch]);

  const handleStatusChange = (bikeId, newStatus) => {
    if (
      window.confirm(
        `Anda yakin ingin mengubah status motor menjadi ${newStatus}?`
      )
    ) {
      dispatch(updateBikeStatusRequest({ bikeId, status: newStatus }));
    }
  };

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrentBike(initialBikeState);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (bike) => {
    setIsEditMode(true);
    setCurrentBike({ ...initialBikeState, ...bike, bikeID: bike.bikeID });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleDelete = (bikeId) => {
    if (
      window.confirm(
        "Anda yakin ingin menghapus motor ini? Aksi ini tidak dapat dibatalkan."
      )
    ) {
      dispatch(deleteBikeRequest({ bikeId }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentBike({ ...currentBike, [name]: value });
  };

  const validateForm = () => {
    const errors = {};
    if (!currentBike.name.trim())
      errors.name = "Nama motor tidak boleh kosong.";
    if (!currentBike.brand.trim()) errors.brand = "Merek tidak boleh kosong.";
    if (!currentBike.plateNumber.trim())
      errors.plateNumber = "Plat nomor tidak boleh kosong.";
    if (currentBike.weekdayPricePerDay <= 0)
      errors.weekdayPricePerDay = "Harga harus lebih dari 0.";
    if (currentBike.weekendPricePerDay <= 0)
      errors.weekendPricePerDay = "Harga harus lebih dari 0.";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (isEditMode) {
        dispatch(
          updateBikeRequest({
            bikeId: currentBike.bikeID,
            bikeData: currentBike,
            closeModal: () => setIsModalOpen(false),
          })
        );
      } else {
        dispatch(
          addBikeRequest({
            bikeData: currentBike,
            closeModal: () => setIsModalOpen(false),
          })
        );
      }
    }
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-slate-800">Garasi Anda</h3>
          <button
            onClick={openAddModal}
            className="bg-brand-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-teal-700 transition shadow-sm"
          >
            + Tambah Motor Baru
          </button>
        </div>

        {loading && <p>Loading armada...</p>}
        {!loading && (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3">Motor</th>
                  <th className="p-3">Plat No.</th>
                  <th className="p-3">Harga/hari</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bikes.map((bike) => (
                  <tr
                    key={bike.bikeID}
                    className="border-b border-slate-100 last:border-b-0"
                  >
                    <td className="p-3 font-medium">{bike.name}</td>
                    <td className="p-3">{bike.plateNumber || "N/A"}</td>
                    <td className="p-3">
                      Rp {bike.weekdayPricePerDay.toLocaleString("id-ID")}
                    </td>
                    <td className="p-3">
                      <span
                        className={
                          bike.status === "AVAILABLE"
                            ? "text-green-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {bike.status}
                      </span>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(bike)}
                        disabled={mutationLoading}
                        className="text-blue-600 hover:text-blue-800 text-xs font-semibold disabled:text-slate-400"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(bike.bikeID)}
                        disabled={mutationLoading}
                        className="text-red-600 hover:text-red-800 ml-2 text-xs font-semibold disabled:text-slate-400"
                      >
                        Hapus
                      </button>
                      {bike.status === "AVAILABLE" ? (
                        <button
                          onClick={() =>
                            handleStatusChange(bike.bikeID, "INACTIVE")
                          }
                          className="text-gray-600 hover:text-gray-800 ml-2 text-xs font-semibold"
                        >
                          Jadikan Tidak Aktif
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            handleStatusChange(bike.bikeID, "AVAILABLE")
                          }
                          className="text-gray-600 hover:text-gray-800 ml-2 text-xs font-semibold"
                        >
                          Jadikan Tersedia
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditMode ? "Edit Motor" : "Tambah Motor Baru"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Nama Motor
            </label>
            <input
              type="text"
              name="name"
              value={currentBike.name}
              onChange={handleInputChange}
              className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
            />
            {formErrors.name && (
              <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Merek
              </label>
              <input
                type="text"
                name="brand"
                value={currentBike.brand}
                onChange={handleInputChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
              {formErrors.brand && (
                <p className="text-red-500 text-xs mt-1">{formErrors.brand}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Plat Nomor
              </label>
              <input
                type="text"
                name="plateNumber"
                value={currentBike.plateNumber}
                onChange={handleInputChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
              {formErrors.plateNumber && (
                <p className="text-red-500 text-xs mt-1">
                  {formErrors.plateNumber}
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Harga Hari Biasa (Rp)
              </label>
              <input
                type="number"
                name="weekdayPricePerDay"
                value={currentBike.weekdayPricePerDay}
                onChange={handleInputChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
              {formErrors.weekdayPricePerDay && (
                <p className="text-red-500 text-xs mt-1">
                  {formErrors.weekdayPricePerDay}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Harga Weekend (Rp)
              </label>
              <input
                type="number"
                name="weekendPricePerDay"
                value={currentBike.weekendPricePerDay}
                onChange={handleInputChange}
                className="mt-1 block w-full border-slate-300 rounded-md shadow-sm"
              />
              {formErrors.weekendPricePerDay && (
                <p className="text-red-500 text-xs mt-1">
                  {formErrors.weekendPricePerDay}
                </p>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={mutationLoading}
              className="px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-teal-700 disabled:bg-slate-400"
            >
              {mutationLoading
                ? "Menyimpan..."
                : isEditMode
                ? "Update Motor"
                : "Simpan Motor"}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
