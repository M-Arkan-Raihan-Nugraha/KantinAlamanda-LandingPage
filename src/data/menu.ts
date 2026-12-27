import { images } from "../assets/images";

export type Kategori = "Makanan" | "Minuman" | "Snack";

export interface MenuItem {
  id: string;
  nama: string;
  deskripsi: string;
  kategori: Kategori;
  /** Harga dalam rupiah. Null berarti harga ditanyakan lewat WhatsApp. */
  harga: number | null;
  foto: string;
}

export const WHATSAPP_NUMBER = "6281224948388";
export const WHATSAPP_DISPLAY = "0812-2494-8388";
export const ALAMAT =
  "Area Kantin Utama, RS Rotinsulu, Jl. Bukit Jarian No. 40, Bandung";

export const menuItems: MenuItem[] = [
  {
    id: "nasi-kuning",
    nama: "Nasi Kuning",
    deskripsi: "Nasi kuning gurih dengan lauk dan sambal, disajikan hangat.",
    kategori: "Makanan",
    harga: 10000,
    foto: images.nasiKuning,
  },
  {
    id: "nasi-kuning-telor-balado",
    nama: "Nasi Kuning + Telor Balado",
    deskripsi: "Nasi kuning gurih lengkap dengan telor balado yang pedas manis.",
    kategori: "Makanan",
    harga: 12000,
    foto: images.nasiKuningTelor,
  },
  {
    id: "soto-bandung",
    nama: "Soto Bandung",
    deskripsi: "Soto Bandung berkuah bening dan segar, cocok disantap hangat.",
    kategori: "Makanan",
    harga: 15000,
    foto: images.sotoBandung,
  },
  {
    id: "soto-bandung-nasi",
    nama: "Soto Bandung + Nasi",
    deskripsi: "Soto Bandung hangat lengkap dengan nasi putih, lebih mengenyangkan.",
    kategori: "Makanan",
    harga: 18000,
    foto: images.sotoBandungNasi,
  },
  {
    id: "salad-sayur-buah",
    nama: "Salad Sayur Buah",
    deskripsi: "Campuran sayur dan buah segar, ringan dan menyehatkan.",
    kategori: "Makanan",
    harga: 14000,
    foto: images.saladSayurBuah,
  },
  {
    id: "es-jelly-lemon-violet",
    nama: "Es Jelly Lemon Violet",
    deskripsi: "Minuman dingin berwarna violet dengan jelly dan kesegaran lemon.",
    kategori: "Minuman",
    harga: 10000,
    foto: images.esJellyLemonViolet,
  },
  {
    id: "es-markisa-kolang-kaling",
    nama: "Es Markisa Kolang Kaling",
    deskripsi: "Es markisa segar dengan kolang kaling yang kenyal.",
    kategori: "Minuman",
    harga: 10000,
    foto: images.esMarkisaKolangKaling,
  },
  {
    id: "cincau-daun-kecil",
    nama: "Cincau Daun Kecil",
    deskripsi: "Cincau daun kecil yang lembut dan menyegarkan.",
    kategori: "Minuman",
    harga: 14000,
    foto: images.cincauDaunKecil,
  },
  {
    id: "roti",
    nama: "Roti",
    deskripsi: "Aneka roti pilihan untuk teman ngopi atau camilan di sela aktivitas.",
    kategori: "Snack",
    harga: null,
    foto: images.roti,
  },
  {
    id: "pastry",
    nama: "Pastry",
    deskripsi: "Aneka pastry renyah dengan beragam isian dan topping.",
    kategori: "Snack",
    harga: null,
    foto: images.pastry,
  },
  {
    id: "kue-tradisional",
    nama: "Aneka Kue Tradisional dan Jajanan Pasar",
    deskripsi: "Kue tradisional dan jajanan pasar pilihan yang dibuat segar.",
    kategori: "Snack",
    harga: null,
    foto: images.kueTradisional,
  },
];

export function formatRupiah(nilai: number): string {
  return `Rp${nilai.toLocaleString("id-ID")}`;
}

export function whatsappLink(pesan: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
}
