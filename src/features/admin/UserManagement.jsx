import Card from "../../components/ui/Card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPartnersRequest,
  verifyPartnerRequest,
  fetchPartnerDetailRequest,
} from "../../store/admin/adminSlice";
import PartnerDetailModal from "./PartnerDetailModal";

export default function UserManagement() {
  const dispatch = useDispatch();

  const { partners, pagination, loading, mutationLoading } = useSelector(
    (state) => state.admin
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const dataLimit = 10;

  useEffect(() => {
    dispatch(fetchPartnersRequest({ page: currentPage, limit: dataLimit }));
  }, [dispatch, currentPage]);

  const handleVerifyClick = (partnerId, isVerified) => {
    if (
      window.confirm(
        `Anda yakin ingin ${
          isVerified ? "memverifikasi" : "menonaktifkan"
        } mitra ini?`
      )
    ) {
      dispatch(verifyPartnerRequest({ partnerId, isVerified }));
    }
  };

  const handleDetailClick = (partnerId) => {
    dispatch(fetchPartnerDetailRequest({ partnerId }));
    setIsModalOpen(true);
  };

  const handleNextPage = () => {
    if (currentPage < pagination.totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <>
      <Card>
        <h3 className="font-semibold mb-4 text-slate-800">Daftar Mitra</h3>

        {loading && currentPage === 0 && <p>Memuat data mitra...</p>}

        {!loading || currentPage > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3">Nama Rental</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Total Motor</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {partners.map((partner) => (
                  <tr
                    key={partner.id}
                    className="border-b border-slate-100 last:border-b-0"
                  >
                    <td className="p-3 font-medium">{partner.locationName}</td>
                    <td className="p-3">{partner.email}</td>
                    <td className="p-3">{partner.totalBikes}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          partner.isVerified
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {partner.isVerified
                          ? "Terverifikasi"
                          : "Menunggu Verifikasi"}
                      </span>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      {!partner.isVerified ? (
                        <button
                          onClick={() => handleVerifyClick(partner.id, true)}
                          disabled={mutationLoading}
                          className="text-teal-600 hover:text-teal-800 text-xs font-semibold disabled:text-slate-400 disabled:cursor-not-allowed"
                        >
                          Verifikasi
                        </button>
                      ) : (
                        <button
                          onClick={() => handleVerifyClick(partner.id, false)}
                          disabled={mutationLoading}
                          className="text-red-600 hover:text-red-800 text-xs font-semibold disabled:text-slate-400 disabled:cursor-not-allowed"
                        >
                          Blokir
                        </button>
                      )}
                      <button
                        onClick={() => handleDetailClick(partner.id)}
                        className="text-blue-600 hover:text-blue-800 ml-2 text-xs font-semibold"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {pagination.totalPages > 1 && (
          <div className="flex justify-between items-center mt-4 text-sm">
            <span className="text-slate-600">
              Halaman <strong>{pagination.page + 1}</strong> dari{" "}
              <strong>{pagination.totalPages}</strong> (Total:{" "}
              {pagination.totalElements} Mitra)
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 0 || loading}
                className="px-3 py-1 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed bg-white"
              >
                Sebelumnya
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage >= pagination.totalPages - 1 || loading}
                className="px-3 py-1 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed bg-white"
              >
                Berikutnya
              </button>
            </div>
          </div>
        )}
      </Card>
      <PartnerDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
