import {
  LayoutDashboard,
  Package, // Menggantikan 'Management Product'
  CreditCard,
  AreaChart,
  History,
  Users,
  Receipt,
  Car,
  // Ikon untuk Admin
  FileText,
  Banknote,
} from "lucide-react";

// Navigasi untuk Panel Mitra
export const mitraNavItems = {
  navigate: [
    { name: "Dasbor", path: "/mitra/dashboard", icon: LayoutDashboard },
    { name: "Manajemen Pesanan", path: "/mitra/pesanan", icon: Package },
    { name: "Manajemen Armada", path: "/mitra/armada", icon: Car }, // Menggunakan ikon mobil dari desain sebelumnya jika relevan
    { name: "Laporan & Keuangan", path: "/mitra/laporan", icon: AreaChart },
    { name: "Riwayat", path: "/mitra/history", icon: History }, // Menambahkan History sebagai contoh
  ],
  account: [{ name: "Pengaturan Akun", path: "/mitra/profil", icon: Users }],
  subscriptions: [{ name: "Billing", path: "/mitra/billing", icon: Receipt }],
};

// Navigasi untuk Panel Admin (Contoh, bisa disesuaikan)
export const adminNavItems = {
  navigate: [
    { name: "Dasbor", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Manajemen Pengguna", path: "/admin/pengguna", icon: Users },
    { name: "Manajemen Transaksi", path: "/admin/transaksi", icon: CreditCard },
    { name: "Manajemen Konten", path: "/admin/konten", icon: FileText },
    { name: "Manajemen Keuangan", path: "/admin/keuangan", icon: Banknote },
  ],
  account: [{ name: "Pengaturan Akun", path: "/admin/profil", icon: Users }],
};
