import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  confirmTransactionRequest,
  fetchFinancialSummaryRequest,
  fetchTransactionsRequest,
  fetchBikesRequest,
  fetchRevenueTrendRequest,
} from "../../store/mitra/mitraSlice";
import StatCard from "../../components/ui/StatCard";
import ChartComponent from "../../components/ui/ChartComponent";
import Card from "../../components/ui/Card";
import BookingCalendar from "../../components/ui/BookingCalendar";
import Button from "../../components/ui/Button";
import { chartOptions } from "../../lib/chart-config";
import { DollarSign, Box, Car, Bell } from "lucide-react";

export default function MitraDashboard() {
  const dispatch = useDispatch();
  const {
    mutationLoading,
    financialSummary,
    transactions,
    bikes,
    revenueTrend,
  } = useSelector((state) => state.mitra);

  useEffect(() => {
    dispatch(fetchFinancialSummaryRequest());
    dispatch(fetchTransactionsRequest());
    dispatch(fetchBikesRequest());
    dispatch(fetchRevenueTrendRequest());
  }, [dispatch]);

  const pendingOrders = useMemo(
    () => transactions.filter((t) => t.bookingStatus === "PENDING"),
    [transactions]
  );

  const availableBikesCount = useMemo(
    () =>
      Array.isArray(bikes)
        ? bikes.filter((b) => b.status === "AVAILABLE").length
        : 0,
    [bikes]
  );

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

  const mitraChartData = {
    labels: revenueTrend?.labels || [],
    datasets: [
      {
        label: "Pendapatan (Rp)",
        data: revenueTrend?.data || [],
        backgroundColor: "rgba(13, 148, 136, 0.7)",
        borderColor: "rgba(13, 148, 136, 1)",
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Pesanan"
          value={
            financialSummary?.totalCompletedTransactions?.toLocaleString(
              "id-ID"
            ) || "0"
          }
          icon={<Box size={20} />}
        />
        <StatCard
          title="Pendapatan (Total)"
          value={`Rp ${(
            financialSummary?.totalRevenue / 1000000 || 0
          ).toLocaleString("id-ID", { maximumFractionDigits: 1 })}jt`}
          icon={<DollarSign size={20} />}
        />
        <StatCard
          title="Motor Tersedia"
          value={`${availableBikesCount} / ${bikes.length}`}
          icon={<Car size={20} />}
        />
        <StatCard
          title="Pesanan Baru"
          value={pendingOrders.length}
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
                  key={order.transactionID}
                  className="border border-card-border p-3 rounded-lg bg-background-light"
                >
                  <p className="font-semibold text-text-dark">
                    {order.customer.firstName} - {order.bike.brand}
                  </p>
                  <p className="text-xs text-text-light">
                    {order.startDate} s/d {order.endDate}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() =>
                        handleConfirm(order.transactionID, "CONFIRMED")
                      }
                      disabled={mutationLoading}
                    >
                      Terima
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() =>
                        handleConfirm(order.transactionID, "CANCELLED")
                      }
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
