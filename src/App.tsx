import { useMemo, useState } from "react";
import { images } from "./assets/images";
import {
  ALAMAT,
  WHATSAPP_DISPLAY,
  formatRupiah,
  menuItems,
  whatsappLink,
  type Kategori,
  type MenuItem,
} from "./data/menu";

const kategoriList: Array<"Semua" | Kategori> = [
  "Semua",
  "Makanan",
  "Minuman",
  "Snack",
];

const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  "RS Rotinsulu, Jl. Bukit Jarian No. 40, Bandung",
)}&output=embed`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "RS Rotinsulu, Jl. Bukit Jarian No. 40, Bandung",
)}`;

export default function App() {
  const [kategori, setKategori] = useState<"Semua" | Kategori>("Semua");
  const [pencarian, setPencarian] = useState("");
  const [pesanan, setPesanan] = useState<Record<string, number>>({});
  const [petaDimuat, setPetaDimuat] = useState(false);

  const menuTampil = useMemo(() => {
    const kata = pencarian.trim().toLowerCase();
    return menuItems.filter((item) => {
      const cocokKategori = kategori === "Semua" || item.kategori === kategori;
      const cocokKata =
        kata === "" ||
        item.nama.toLowerCase().includes(kata) ||
        item.deskripsi.toLowerCase().includes(kata);
      return cocokKategori && cocokKata;
    });
  }, [kategori, pencarian]);

  const itemPesanan = useMemo(
    () =>
      menuItems
        .filter((item) => item.harga !== null && (pesanan[item.id] ?? 0) > 0)
        .map((item) => ({ item, jumlah: pesanan[item.id] })),
    [pesanan],
  );

  const total = itemPesanan.reduce(
    (sum, { item, jumlah }) => sum + (item.harga ?? 0) * jumlah,
    0,
  );

  function ubahJumlah(id: string, delta: number) {
    setPesanan((prev) => {
      const jumlah = Math.max(0, (prev[id] ?? 0) + delta);
      const next = { ...prev };
      if (jumlah === 0) {
        delete next[id];
      } else {
        next[id] = jumlah;
      }
      return next;
    });
  }

  const pesanCheckout = [
    "Halo Kantin Alamanda, saya mau pesan:",
    ...itemPesanan.map(
      ({ item, jumlah }) =>
        `- ${item.nama} x${jumlah} (${formatRupiah((item.harga ?? 0) * jumlah)})`,
    ),
    `Total: ${formatRupiah(total)}`,
    "",
    "Terima kasih.",
  ].join("\n");

  return (
    <div className="min-h-screen bg-alamanda-cream text-stone-800">
      <header className="sticky top-0 z-40 border-b border-amber-100 bg-alamanda-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#beranda" className="shrink-0" aria-label="Kantin Alamanda">
            <img src={images.logo} alt="Logo Kantin Alamanda" width={256} height={96} decoding="async" className="h-12 w-auto sm:h-14" />
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-alamanda-green md:flex">
            <a href="#menu" className="hover:text-alamanda-brown">Menu</a>
            <a href="#nasi-box" className="hover:text-alamanda-brown">Nasi Box</a>
            <a href="#lokasi" className="hover:text-alamanda-brown">Lokasi</a>
          </nav>
          <a
            href={whatsappLink("Halo Kantin Alamanda, saya mau bertanya tentang menu dan pemesanan.")}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-alamanda-green px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-alamanda-green-dark"
          >
            Pesan via WA
          </a>
        </div>
      </header>

      <main id="beranda">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest text-alamanda-brown">
              Enak, Bergizi, Terjangkau
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-alamanda-green-dark sm:text-5xl">
              Makan enak dan bergizi, tanpa bikin kantong berat.
            </h1>
            <div className="mt-5 max-w-xl space-y-3 text-base leading-relaxed text-stone-600 sm:text-lg">
              <p>
                Kantin Alamanda menyajikan nasi kuning, soto bandung, salad segar.
                Minuman alami dari bahan organik dari kebun sendiri, serta aneka
                snack dan kue tradisional.
              </p>
              <p>
                Kami juga menerima pesanan nasi box dan snack box untuk berbagai acara.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="rounded-full bg-alamanda-yellow px-6 py-3 font-extrabold text-alamanda-green-dark shadow-sm transition hover:brightness-95"
              >
                Lihat Menu
              </a>
              <a
                href={whatsappLink("Halo Kantin Alamanda, saya mau pesan.")}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-alamanda-green px-6 py-3 font-extrabold text-alamanda-green transition hover:bg-alamanda-green hover:text-white"
              >
                Pesan Sekarang
              </a>
            </div>
            <p className="mt-6 text-sm font-medium text-stone-600">{ALAMAT}</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-alamanda-yellow/40" aria-hidden="true" />
            <img
              src={images.hero}
              alt="Nasi kuning, soto Bandung, dan salad sayur buah Kantin Alamanda"
              width={450}
              height={270}
              fetchPriority="high"
              decoding="async"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
            />
          </div>
        </section>

        <section id="menu" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-alamanda-green-dark">Menu Kami</h2>
                <p className="mt-2 text-stone-600">
                  Pilih menu favoritmu, lalu kirim pesanan lewat WhatsApp.
                </p>
              </div>
              <label className="w-full sm:w-72">
                <span className="sr-only">Cari menu</span>
                <input
                  type="search"
                  value={pencarian}
                  onChange={(event) => setPencarian(event.target.value)}
                  placeholder="Cari menu, misalnya soto"
                  className="w-full rounded-full border border-stone-200 bg-alamanda-cream px-5 py-3 text-sm outline-none transition focus:border-alamanda-green focus:ring-2 focus:ring-alamanda-green/20"
                />
              </label>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Kategori menu">
              {kategoriList.map((nama) => (
                <button
                  key={nama}
                  type="button"
                  role="tab"
                  aria-selected={kategori === nama}
                  onClick={() => setKategori(nama)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                    kategori === nama
                      ? "bg-alamanda-green text-white"
                      : "bg-alamanda-cream text-alamanda-green hover:bg-amber-100"
                  }`}
                >
                  {nama}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-green-50 px-5 py-4 text-sm font-medium text-alamanda-green-dark">
              Minuman kami dibuat dari bahan alami dari kebun sendiri, fresh dan organic.
            </div>

            {menuTampil.length === 0 ? (
              <p className="py-16 text-center text-stone-500">
                Menu yang kamu cari belum ditemukan. Coba kata kunci lain ya.
              </p>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {menuTampil.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    jumlah={pesanan[item.id] ?? 0}
                    onTambah={() => ubahJumlah(item.id, 1)}
                    onKurang={() => ubahJumlah(item.id, -1)}
                  />
                ))}
              </div>
            )}

            {itemPesanan.length > 0 && (
              <div className="sticky bottom-4 z-30 mt-10 rounded-3xl bg-alamanda-green-dark p-5 text-white shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-amber-200">Ringkasan pesanan</p>
                    <ul className="mt-1 text-sm text-green-50">
                      {itemPesanan.map(({ item, jumlah }) => (
                        <li key={item.id}>
                          {item.nama} x{jumlah}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-xl font-extrabold">{formatRupiah(total)}</p>
                    <a
                      href={whatsappLink(pesanCheckout)}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-alamanda-yellow px-5 py-3 text-sm font-extrabold text-alamanda-green-dark transition hover:brightness-95"
                    >
                      Kirim ke WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="nasi-box" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="overflow-hidden rounded-[2rem] bg-alamanda-green text-white shadow-lg">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-3xl font-extrabold">Nasi Box dan Snack Box</h2>
                <p className="mt-4 leading-relaxed text-green-50">
                  Menerima pesanan nasi box dan snack box untuk rapat, arisan,
                  syukuran, Jumat Berkah, dan semua keperluan keluarga anda.
                  Hubungi kami lewat WhatsApp untuk pilihan menu dan jumlah pesanan.
                </p>
                <a
                  href={whatsappLink(
                    "Halo Kantin Alamanda, saya mau bertanya tentang pesanan Nasi Box dan Snack Box.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-block rounded-full bg-alamanda-yellow px-6 py-3 font-extrabold text-alamanda-green-dark transition hover:brightness-95"
                >
                  Tanya via WhatsApp
                </a>
              </div>
              <img
                src={images.kueTradisional}
                alt="Aneka kue tradisional untuk snack box Kantin Alamanda"
                width={480}
                height={358}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </section>

        <section id="lokasi" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-extrabold text-alamanda-green-dark">Lokasi dan Kontak</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
              <div className="space-y-5">
                <div className="rounded-3xl bg-alamanda-cream p-6">
                  <h3 className="font-extrabold text-alamanda-green-dark">Alamat</h3>
                  <p className="mt-2 leading-relaxed text-stone-600">{ALAMAT}</p>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block font-bold text-alamanda-green underline decoration-alamanda-yellow decoration-4 underline-offset-4"
                  >
                    Buka di Google Maps
                  </a>
                </div>
                <div className="rounded-3xl bg-alamanda-cream p-6">
                  <h3 className="font-extrabold text-alamanda-green-dark">Pemesanan</h3>
                  <p className="mt-2 text-stone-600">
                    WhatsApp: <span className="font-bold text-stone-800">{WHATSAPP_DISPLAY}</span>
                  </p>
                  <a
                    href={whatsappLink("Halo Kantin Alamanda, saya mau pesan.")}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block rounded-full bg-alamanda-green px-5 py-2.5 text-sm font-bold text-white transition hover:bg-alamanda-green-dark"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-stone-200 shadow-sm">
                {petaDimuat ? (
                  <iframe
                    title="Peta lokasi Kantin Alamanda di RS Rotinsulu, Bandung"
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="aspect-[4/3] w-full lg:h-full lg:min-h-[420px]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 bg-alamanda-cream p-8 text-center lg:h-full lg:min-h-[420px]">
                    <p className="text-lg font-extrabold text-alamanda-green-dark">
                      Kantin Alamanda di RS Rotinsulu
                    </p>
                    <p className="max-w-sm text-sm leading-relaxed text-stone-600">{ALAMAT}</p>
                    <button
                      type="button"
                      onClick={() => setPetaDimuat(true)}
                      className="rounded-full bg-alamanda-green px-6 py-3 font-extrabold text-white transition hover:bg-alamanda-green-dark"
                    >
                      Tampilkan Peta
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-alamanda-green-dark py-10 text-green-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 text-center sm:px-6">
          <div className="rounded-3xl bg-alamanda-cream px-6 py-3">
            <img src={images.logo} alt="Logo Kantin Alamanda" width={256} height={96} loading="lazy" decoding="async" className="h-16 w-auto" />
          </div>
          <p className="text-sm text-green-100">{ALAMAT}</p>
          <p className="text-sm text-green-100">
            Pemesanan WhatsApp {WHATSAPP_DISPLAY}
          </p>
          <p className="text-xs text-green-100">
            Kantin Alamanda. Enak, bergizi, terjangkau.
          </p>
        </div>
      </footer>
    </div>
  );
}

function MenuCard({
  item,
  jumlah,
  onTambah,
  onKurang,
}: {
  item: MenuItem;
  jumlah: number;
  onTambah: () => void;
  onKurang: () => void;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-sm transition hover:shadow-md">
      <img src={item.foto} alt={item.nama} width={640} height={480} className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-alamanda-brown">
          {item.kategori}
        </p>
        <h3 className="mt-1 text-lg font-extrabold text-alamanda-green-dark">{item.nama}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{item.deskripsi}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          {item.harga !== null ? (
            <>
              <p className="text-lg font-extrabold text-alamanda-green">{formatRupiah(item.harga)}</p>
              {jumlah === 0 ? (
                <button
                  type="button"
                  onClick={onTambah}
                  className="rounded-full bg-alamanda-green px-4 py-2 text-sm font-bold text-white transition hover:bg-alamanda-green-dark"
                >
                  Order
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onKurang}
                    aria-label={`Kurangi ${item.nama}`}
                    className="h-9 w-9 rounded-full bg-alamanda-cream font-extrabold text-alamanda-green"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center font-extrabold">{jumlah}</span>
                  <button
                    type="button"
                    onClick={onTambah}
                    aria-label={`Tambah ${item.nama}`}
                    className="h-9 w-9 rounded-full bg-alamanda-green font-extrabold text-white"
                  >
                    +
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-sm font-bold text-stone-500">Harga tanya via WA</p>
              <a
                href={whatsappLink(`Halo Kantin Alamanda, saya mau bertanya tentang ${item.nama}.`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Tanya harga ${item.nama} via WhatsApp`}
                className="rounded-full border-2 border-alamanda-green px-4 py-2 text-sm font-bold text-alamanda-green transition hover:bg-alamanda-green hover:text-white"
              >
                Tanya via WA
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
