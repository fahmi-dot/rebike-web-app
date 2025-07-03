import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import LandingLayout from "../components/layout/LandingLayout";
import {
  fetchBikeDetailRequest,
  fetchPickupPointsRequest,
} from "../store/public/publicSlice";
import {
  createBookingRequest,
  clearBookingResult,
} from "../store/customer/customerSlice";
import toast from "react-hot-toast";

export default function BikeDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { bikeDetail, detailLoading, pickupPoints } = useSelector(
    (state) => state.public
  );
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { mutationLoading, bookingResult, error } = useSelector(
    (state) => state.customer
  );

  const today = new Date().toISOString().split("T")[0];

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [pickupPointId, setPickupPointId] = useState("");

  useEffect(() => {
    dispatch(fetchBikeDetailRequest({ bikeId: id }));
    dispatch(fetchPickupPointsRequest());
  }, [dispatch, id]);

  useEffect(() => {
    if (bookingResult?.redirectUrl) {
      toast.success("Booking berhasil! Mengarahkan ke pembayaran...");
      window.location.href = bookingResult.redirectUrl;
      dispatch(clearBookingResult());
    }
  }, [bookingResult, dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleBooking = () => {
    if (!isAuthenticated) {
      toast.error("Silakan login sebagai pelanggan untuk melakukan booking.");
      return;
    }
    if (user && !user.roles.includes("ROLE_CUSTOMER")) {
      toast.error("Hanya pelanggan yang dapat melakukan booking.");
      return;
    }
    if (!startDate || !endDate || !pickupPointId) {
      toast.error("Silakan lengkapi tanggal sewa dan titik jemput.");
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      toast.error("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }

    dispatch(
      createBookingRequest({
        bikeID: id,
        startDate,
        endDate,
        pickupPointId,
      })
    );
  };

  if (detailLoading || !bikeDetail) {
    return (
      <LandingLayout>
        <div className="pt-24 text-center">Memuat detail motor...</div>
      </LandingLayout>
    );
  }

  return (
    <LandingLayout>
      <section className="pt-32 pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src={bikeDetail.photoURL}
                alt={bikeDetail.name}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-4xl font-bold">{bikeDetail.name}</h1>
              <p className="text-lg text-slate-500 mb-1">{bikeDetail.brand}</p>

              {bikeDetail.partner && (
                <div className="flex items-center gap-2 mb-4">
                  <p className="text-md text-slate-600">
                    oleh {bikeDetail.partner.locationName}
                  </p>
                  {bikeDetail.partner.isVerified && (
                    <span className="flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Mitra Terverifikasi
                    </span>
                  )}
                </div>
              )}

              <div className="text-3xl font-bold text-brand-primary mb-6">
                Rp {bikeDetail.weekdayPricePerDay.toLocaleString("id-ID")}
                <span className="text-base font-normal text-slate-600">
                  /hari
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                <h3 className="font-bold text-lg">Formulir Booking</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Tanggal Mulai</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={today}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Tanggal Selesai
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">
                    Pilih Titik Jemput
                  </label>
                  <select
                    value={pickupPointId}
                    onChange={(e) => setPickupPointId(e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="" disabled>
                      -- Pilih Lokasi --
                    </option>
                    {pickupPoints.map((p) => (
                      <option key={p.pickupPointID} value={p.pickupPointID}>
                        {p.locationName}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={handleBooking}
                  disabled={mutationLoading}
                  className="w-full bg-brand-primary text-white font-bold py-3 rounded-lg hover:bg-brand-hover transition disabled:bg-slate-400"
                >
                  {mutationLoading ? "Memproses..." : "Booking Sekarang"}
                </button>
              </div>

              <Link
                to="/bikes"
                className="text-center block mt-4 text-sm text-brand-primary hover:underline"
              >
                ← Kembali ke Daftar Motor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
