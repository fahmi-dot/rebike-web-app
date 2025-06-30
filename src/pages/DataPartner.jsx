import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  fetchPartnersRequest,
  verifyPartnerRequest,
} from "../../store/admin/adminSlice";

import MainLayout from "../../components/MainLayout";
// eslint-disable-next-line no-unused-vars
import { images } from "../../constants";
import Table from "../../components/Table";
import Modal from "../../components/Modal";
import Input from "../../components/Input";
import Button from "../../components/Button";

const DataPartner = () => {
  const dispatch = useDispatch();
  const { partners, loading, error } = useSelector((state) => state.admin);

  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [declineReason, setDeclineReason] = useState("");

  useEffect(() => {
    dispatch(fetchPartnersRequest());
  }, [dispatch]);

  const handleVerify = (partnerId) => {
    dispatch(
      verifyPartnerRequest({ partnerId, isVerified: true, declineReason: "" })
    );
  };

  const openDeclineModal = (partner) => {
    setSelectedPartner(partner);
    setShowDeclineModal(true);
  };

  const closeDeclineModal = () => {
    setSelectedPartner(null);
    setShowDeclineModal(false);
    setDeclineReason("");
  };

  const handleDecline = () => {
    if (!declineReason.trim()) {
      toast.error("Alasan penolakan harus diisi.");
      return;
    }
    dispatch(
      verifyPartnerRequest({
        partnerId: selectedPartner.partnerId,
        isVerified: false,
        declineReason,
      })
    );
    closeDeclineModal();
  };

  const columns = [
    { header: "ID", accessor: "partnerId" },
    { header: "Nama Toko", accessor: "storeName" },
    { header: "Nama Pemilik", accessor: "ownerName" },
    { header: "No. Telp", accessor: "phoneNumber" },
    { header: "Alamat", accessor: "address" },
    { header: "Status", accessor: "status" },
    {
      header: "Aksi",
      render: (partner) => (
        <div className="flex space-x-2">
          {partner.status === "PENDING" && (
            <>
              <button
                onClick={() => handleVerify(partner.partnerId)}
                className="px-2 py-1 text-white bg-green-500 rounded hover:bg-green-600"
              >
                Terima
              </button>
              <button
                onClick={() => openDeclineModal(partner)}
                className="px-2 py-1 text-white bg-red-500 rounded hover:bg-red-600"
              >
                Tolak
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <MainLayout>
      <div className="container p-4 mx-auto">
        <h1 className="mb-4 text-2xl font-bold">Verifikasi Partner</h1>
        <Table columns={columns} data={partners} />
      </div>

      {showDeclineModal && (
        <Modal title="Tolak Verifikasi Partner" onClose={closeDeclineModal}>
          <div className="p-4">
            <p className="mb-4">
              Anda akan menolak verifikasi untuk partner:{" "}
              <strong>{selectedPartner?.storeName}</strong>. Mohon berikan
              alasan penolakan.
            </p>
            <Input
              label="Alasan Penolakan"
              id="declineReason"
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              placeholder="Contoh: Dokumen tidak valid"
            />
            <div className="flex justify-end mt-6 space-x-4">
              <Button
                type="button"
                className="px-4 py-2 font-bold text-white bg-gray-500 rounded hover:bg-gray-700"
                onClick={closeDeclineModal}
              >
                Batal
              </Button>
              <Button
                type="button"
                className="px-4 py-2 font-bold text-white bg-red-500 rounded hover:bg-red-700"
                onClick={handleDecline}
              >
                Tolak Verifikasi
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </MainLayout>
  );
};

export default DataPartner;
