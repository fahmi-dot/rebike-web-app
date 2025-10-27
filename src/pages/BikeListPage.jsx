import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import LandingLayout from "../components/layout/LandingLayout";
import { fetchPublicBikesRequest } from "../store/public/publicSlice";

const BikeCard = ({ bike }) => (
  <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
    <img
      src={bike.photoURL}
      alt={bike.name}
      className="w-full h-48 object-cover"
    />
    <div className="p-4">
      <h3 className="font-bold text-lg">{bike.name}</h3>
      <p className="text-sm text-slate-500">{bike.brand}</p>
      <div className="flex justify-between items-center mt-4">
        <p className="text-brand-primary font-semibold">
          Rp {bike.weekdayPricePerDay.toLocaleString("id-ID")}/hari
        </p>
        <Link
          to={`/bikes/${bike.bikeID}`}
          className="text-sm bg-brand-primary text-white px-3 py-1 rounded-md"
        >
          Detail
        </Link>
      </div>
    </div>
  </div>
);

export default function BikeListPage() {
  const dispatch = useDispatch();
  const { bikes, loading } = useSelector((state) => state.public);

  useEffect(() => {
    dispatch(fetchPublicBikesRequest());
  }, [dispatch]);

  return (
    <LandingLayout>
      <section className="pt-24 pb-12 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold text-center mb-8">
            Pilih Motor Anda
          </h1>
          {loading ? (
            <p className="text-center">Memuat motor...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bikes.map((bike) => (
                <BikeCard key={bike.bikeID} bike={bike} />
              ))}
            </div>
          )}
        </div>
      </section>
    </LandingLayout>
  );
}
