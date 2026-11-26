// Semua data pribadi dikumpulkan di sini agar mudah diedit.

import kantinkuImg from "../assets/projects/kantinku.png";
import nutrilactaImg from "../assets/projects/nutrilacta.png";

// Semua data pribadi dikumpulkan di sini agar mudah diedit.

export const profile = {
  name: "Reditya",
  fullName: "Reditya Nur Karomah",
  firstName: "Reditya",
  lastName: "Nur Karomah",
  roles: ["UI/UX Designer & Web Designer"],
  tagline:
    "Tertarik dengan dunia desain dan teknologi, serta senang mengeksplorasi ide melalui berbagai karya digital.",
  // Dipisah per paragraf agar nyaman dibaca.
  about: [
    "Saya memiliki ketertarigen pada dunia teknologi, khususnya UI/UX Design dan Web Design. Selama menjalani perkuliahan, saya telah mempelajari berbagai hal seputar teknologi informasi dan mengerjakan beberapa proyek, baik secara individu maupun kelompok.",
    "Melalui proyek-proyek tersebut, saya mendapatkan pengalaman dalam membuat desain aplikasi, merancang tampilan website, serta mempelajari bagaimana sebuah aplikasi dapat dibuat agar mudah dipahami dan digunakan.",
    "Saat ini, saya ingin terus menambah pengetahuan, mengembangkan keterampilan, dan mendapatkan pengalaman baru di dunia kerja, khususnya melalui kesempatan magang.",
  ],
  photo: "/profile.png", // letakkan foto kamu di public/profile.png
  cv: "/cv.pdf",
  cvFileName: "CV-Reditya-Nur-Karomah.pdf",
  email: "redityakaromah53@gmail.com",
  // TODO: ganti dengan link asli kamu
  github: { label: "github.com/RedityaNur", url: "https://github.com/RedityaNur" },
  linkedin: { label: "linkedin.com/in/reditya-nur-karomah-358b4534a", url: "https://www.linkedin.com/in/reditya-nur-karomah-358b4534a" },
  instagram: { label: "@Tyaa_ya_", url: "https://instagram.com/Tyaa_ya_" },
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const aboutCards = [
  {
    title: "Pendidikan",
    value: "S1 Informatika",
    note: "Universitas Teknologi Digital Indonesia (UTDI) · Semester 5",
  },
  {
    title: "Pengalaman",
    value: "Proyek Perkuliahan & Organisasi",
    note: "Proyek desain aplikasi, pengembangan website, dan kegiatan HIMAFORKA",
  },
  { title: "Organisasi", value: "HIMAFORKA" },
  { title: "Domisili", value: "Yogyakarta" },
];

// Tombol di kartu proyek hanya tampil jika `url` sudah diisi link asli.
// Gambar: ganti file di public/projects/ dengan screenshot desain asli.
export const projects = [
  {
    title: "Restaurant Management",
    category: "Web Development",
    image: "/restaurant.webp",
    description:
      "Website untuk mengelola menu, pesanan, dan pelanggan menggunakan PHP Native dan MySQL.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    links: [{ label: "GitHub", type: "github", url: "#" }],
  },
  {
    title: "KantinKu",
    category: "UI/UX Design",
    image: kantinkuImg,
    description:
      "Desain aplikasi pemesanan makanan online yang memungkinkan pengguna melihat daftar menu, memilih makanan, melihat detail makanan, dan melakukan pemesanan.",
    tech: ["Figma"],
    links: [{ label: "Lihat di Figma", type: "figma", url: "#" }],
  },
  {
    title: "NutriLacta",
    category: "UI/UX Design",
    image: nutrilactaImg,
    description:
      "Desain aplikasi pendamping ibu yang memiliki fitur timer menyusui, riwayat menyusui, grafik pertumbuhan dan perkembangan bayi, serta menu MPASI yang dilengkapi resep dan langkah-langkah pembuatannya.",
    tech: ["Figma"],
    links: [{ label: "Lihat di Figma", type: "figma", url: "#" }],
  },
];
export const certificates = [];


export const experiences = [
  {
    year: "Juli 2025 – September 2025",
    title: "Kasir – WR Swalayan",
    description:
      "Melayani proses pembayaran pelanggan, melakukan stok opname, menata display barang, menerima barang datang, serta menjaga kebersihan area kerja.",
  },
  {
    year: "Januari 2025 – Mei 2025",
    title: "Part-Time Crew – Crepes Time",
    description:
      "Melayani pelanggan, membuat produk sesuai pesanan, mengelola transaksi offline dan online, melakukan stok opname, serta merekap hasil penjualan harian.",
  },
  {
    year: "Juli 2024 – Oktober 2024",
    title: "Staff Photoplace – Transmart Maguwo",
    description:
      "Melayani pelanggan dalam proses cetak foto, mengoperasikan mesin cetak, memastikan hasil cetak sesuai permintaan, serta menjaga kerapian area kerja.",
  },
  {
    year: "Juni 2024 – Oktober 2024",
    title: "Store Crew – PT Indomarco Prismatama (Indomaret)",
    description:
      "Melayani pelanggan, mengelola transaksi penjualan, melakukan stok opname, menata display produk, serta membantu operasional toko sesuai SOP.",
  },
  {
    year: "Mei 2023 – Juli 2024",
    title: "Kasir – Mediko Swalayan",
    description:
      "Melayani proses pembayaran pelanggan, melakukan stok opname, menata display barang, memasang label harga, menerima barang datang, serta menjaga kebersihan dan kerapian area kerja.",
  },
  {
    year: "6 bulan",
    title: "Praktik Kerja Lapangan – Youvee Komputer",
    description:
      "Melakukan pengecekan dan perbaikan komputer maupun laptop, mengganti komponen, serta memberikan pelayanan kepada pelanggan.",
  },
];