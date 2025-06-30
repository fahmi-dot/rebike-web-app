import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPickupPointsRequest,
  createPickupPointRequest,
  updatePickupPointRequest,
  deletePickupPointRequest,
} from "../../store/admin/adminSlice";
import Card from "../../components/ui/Card";
import PickupPointModal from "./PickupPointModal";

export default function ContentManagement() {
  const dispatch = useDispatch();
  const { pickupPoints, pointsLoading, mutationLoading } = useSelector(
    (state) => state.admin
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  useEffect(() => {
    dispatch(fetchPickupPointsRequest());
  }, [dispatch]);

  const handleOpenModal = (point = null) => {
    setSelectedPoint(point);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPoint(null);
  };

  const handleSubmit = (pointData) => {
    if (selectedPoint) {
      // Update
      dispatch(
        updatePickupPointRequest({
          pointId: selectedPoint.pickupPointID,
          pointData,
          closeModal: handleCloseModal,
        })
      );
    } else {
      // Create
      dispatch(
        createPickupPointRequest({ pointData, closeModal: handleCloseModal })
      );
    }
  };

  const handleDelete = (pointId) => {
    if (window.confirm("Anda yakin ingin menghapus titik jemput ini?")) {
      dispatch(deletePickupPointRequest({ pointId }));
    }
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-slate-800">
            Manajemen Titik Jemput
          </h3>
          <button
            onClick={() => handleOpenModal()}
            className="bg-brand-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-teal-700 transition shadow-sm"
          >
            + Tambah Baru
          </button>
        </div>

        {pointsLoading ? (
          <p>Memuat data...</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3">Nama Lokasi</th>
                  <th className="p-3">Alamat</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pickupPoints.map((point) => (
                  <tr
                    key={point.pickupPointID}
                    className="border-b last:border-b-0"
                  >
                    <td className="p-3 font-medium">{point.locationName}</td>
                    <td className="p-3">{point.address}</td>
                    <td className="p-3 whitespace-nowrap">
                      <button
                        onClick={() => handleOpenModal(point)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(point.pickupPointID)}
                        className="text-red-600 hover:text-red-800 ml-4 text-xs font-semibold"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <PickupPointModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        point={selectedPoint}
        isLoading={mutationLoading}
      />
    </>
  );
}
