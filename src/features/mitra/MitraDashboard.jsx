import StatCard from "../../components/ui/StatCard";
import ChartComponent from "../../components/ui/ChartComponent";
import Card from "../../components/ui/Card";
import BookingCalendar from "../../components/ui/BookingCalendar";
import Button from "../../components/ui/Button";
import { mitraChartData, chartOptions } from "../../lib/chart-config";
import { useDispatch, useSelector } from "react-redux";
import { confirmTransactionRequest } from "../../store/mitra/mitraSlice";
import { DollarSign, Box, Car, Bell } from "lucide-react";

export default function MitraDashboard() {
  const dispatch = useDispatch();
  const { mutationLoading } = useSelector((state) => state.mitra);

  const pendingOrders = [
    {
      id: "trx1",
      customer: "Andi",
      bike: "Honda Vario",
      duration: "2 hari (Mulai Besok)",
    },
    {
      id: "trx2",
      customer: "Budi",
      bike: "Yamaha NMAX",
      duration: "1 hari (Mulai 30 Jun)",
    },
  ];

  const handleConfirm = (transactionId, status) => {
    if (
      window.confirm(
        `Anda yakin ingin ${
          status === "CONFIRMED" ? "menerima" : "menolak"
        } pesanan ini?`
      )
    ) {
      dispatch(confirmTransactionRequest({ transactionId, status }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Pesanan" value="124" icon={<Box size={20} />} />
        <StatCard
          title="Pendapatan (Bulan Ini)"
          value="Rp 5.250.000"
          icon={<DollarSign size={20} />}
        />
        <StatCard
          title="Motor Tersedia"
          value="8 / 10"
          icon={<Car size={20} />}
        />
        <StatCard
          title="Pesanan Baru"
          value="3"
          valueColor="text-brand-primary"
          icon={<Bell size={20} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3">
          <h3 className="font-semibold mb-4 text-text-dark">
            Tren Pendapatan Bulanan
          </h3>
          <ChartComponent
            type="bar"
            data={mitraChartData}
            options={{
              ...chartOptions,
              plugins: { legend: { display: false } },
            }}
          />
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-semibold mb-4 text-text-dark">
            Pesanan Menunggu Konfirmasi
          </h3>
          <div className="space-y-3">
            {pendingOrders.length > 0 ? (
              pendingOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-card-border p-3 rounded-lg bg-background-light"
                >
                  <p className="font-semibold text-text-dark">
                    {order.customer} - {order.bike}
                  </p>
                  <p className="text-xs text-text-light">{order.duration}</p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleConfirm(order.id, "CONFIRMED")}
                      disabled={mutationLoading}
                    >
                      Terima
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleConfirm(order.id, "CANCELLED")}
                      disabled={mutationLoading}
                    >
                      Tolak
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-text-light text-center py-8">
                Tidak ada pesanan baru.
              </p>
            )}
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <BookingCalendar />
      </div>
    </div>
  );
}
