import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardSummaryRequest } from "../../store/admin/adminSlice";
import StatCard from "../../components/ui/StatCard";
import ChartComponent from "../../components/ui/ChartComponent";
import Card from "../../components/ui/Card";
import { chartOptions } from "../../lib/chart-config";
import { Users, User, Package, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { dashboardSummary, summaryLoading } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(fetchDashboardSummaryRequest());
  }, [dispatch]);

  const adminChartData = {
    labels: dashboardSummary?.userGrowth?.labels || [],
    datasets: [
      {
        label: "Pelanggan Baru",
        data: dashboardSummary?.userGrowth?.data || [],
        borderColor: "rgb(13, 148, 136)",
        backgroundColor: "rgba(13, 148, 136, 0.1)",
        tension: 0.3,
        fill: true,
      },
      {
        label: "Mitra Baru",
        data: dashboardSummary?.partnerGrowth?.data || [],
        borderColor: "rgb(51, 65, 85)",
        backgroundColor: "rgba(51, 65, 85, 0.1)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  if (summaryLoading && !dashboardSummary) {
    return (
      <div className="text-center p-8">
        <p>Memuat data dasbor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Pengguna"
          value={dashboardSummary?.totalUsers?.toLocaleString("id-ID") || "0"}
          icon={<Users size={20} />}
        />
        <StatCard
          title="Total Mitra"
          value={
            dashboardSummary?.totalPartners?.toLocaleString("id-ID") || "0"
          }
          icon={<User size={20} />}
        />
        <StatCard
          title="Total Transaksi"
          value={
            dashboardSummary?.totalTransactions?.toLocaleString("id-ID") || "0"
          }
          icon={<Package size={20} />}
        />
        <StatCard
          title="Pendapatan Platform"
          value={`Rp ${
            dashboardSummary?.platformRevenue?.toLocaleString("id-ID", {
              minimumFractionDigits: 0,
            }) || "0"
          }`}
          valueColor="text-teal-600"
          icon={<DollarSign size={20} />}
        />
      </div>
      <Card>
        <h3 className="font-semibold mb-4 text-slate-800">
          Grafik Pertumbuhan Pengguna (6 Bulan Terakhir)
        </h3>
        <ChartComponent
          type="line"
          data={adminChartData}
          options={chartOptions}
        />
      </Card>
    </div>
  );
}
