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
    "Saya tertarik pada dunia teknologi, khususnya UI/UX Design dan Web Design. Selama menjalani perkuliahan, saya telah mempelajari berbagai hal seputar teknologi informasi melalui materi perkuliahan serta mengerjakan berbagai proyek, baik secara individu maupun kelompok.",
    "Melalui proyek-proyek tersebut, saya mendapatkan pengalaman dalam membuat desain antarmuka aplikasi, merancang tampilan website, serta mempelajari proses pengembangan sebuah aplikasi. Saya juga belajar bagaimana menyusun tampilan yang menarik, memperhatikan kenyamanan pengguna, dan membuat aplikasi agar lebih mudah dipahami serta digunakan.",
    "Saya terus berusaha menambah pengetahuan, mempelajari hal-hal baru, dan mengembangkan keterampilan di bidang teknologi. Saya percaya bahwa proses belajar dan mencoba hal baru merupakan bagian penting untuk meningkatkan kemampuan diri. Melalui kesempatan magang, saya berharap dapat memperoleh pengalaman di dunia kerja, memperluas wawasan, serta menerapkan ilmu yang telah dipelajari selama perkuliahan.",
  ],
  photo: "/profile.png", // letakkan foto kamu di public/profile.png
  cv: "/cv.pdf",
  cvFileName: "CV-Reditya-Nur-Karomah.pdf",
  cvVersion: 2,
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

export const skills = [
  { label: "Figma", icon: "figma" },
  { label: "UI/UX", icon: "layout" },
  { label: "HTML / CSS", icon: "code" },
  { label: "PHP", icon: "code" },
  { label: "MySQL", icon: "database" },
  { label: "VS Code", icon: "terminal" },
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
    links: [{ label: "GitHub", type: "github", url: "https://github.com/RedityaNur/restaurant-nusantara" }],
  },
  {
    title: "KantinKu",
    category: "UI/UX Design",
    image: kantinkuImg,
    description:
      "Desain aplikasi pemesanan makanan online yang memungkinkan pengguna melihat daftar menu, memilih makanan, melihat detail makanan, dan melakukan pemesanan.",
    tech: ["Figma"],
    links: [{ label: "Lihat di Figma", type: "figma", url: "https://www.figma.com/proto/uBzSaTnKZeMeAjYRCzB3tM/KANTINKU?node-id=1-5&t=ZOsp15XiC0T91kg9-1" }],
  },
  {
    title: "NutriLacta",
    category: "UI/UX Design",
    image: nutrilactaImg,
    description:
      "Desain aplikasi pendamping ibu yang memiliki fitur timer menyusui, riwayat menyusui, grafik pertumbuhan dan perkembangan bayi, serta menu MPASI yang dilengkapi resep dan langkah-langkah pembuatannya.",
    tech: ["Figma"],
    links: [{ label: "Lihat di Figma", type: "figma", url: "https://www.figma.com/proto/Tbb4LZ5wt5w4zXYl883gqk/NutriLacta?node-id=0-1&t=OUxBcGv5ihtIono3-1" }],
  },
  {
    title: "Tugas Website Praktikum Teknologi Cloud Computing",
    category: "Tugas Praktikum",
    image: "/projects/tugas-website.png",
    description: "Tugas website untuk praktikum Teknologi Cloud Computing.",
    tech: [],
    links: [{ label: "GitHub", type: "github", url: "https://github.com/RedityaNur/tugas-website" }],
  },
  {
    title: "Aplikasi Web Newton-Raphson",
    category: "Web Development",
    image: "/projects/newton-raphson.png",
    description: "Aplikasi web untuk perhitungan dengan metode Newton-Raphson.",
    tech: [],
    links: [{ label: "GitHub", type: "github", url: "https://github.com/RedityaNur/AplikasiWeb_Newton-Raphson" }],
  },
];
export const certificates = [
  {
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding",
    date: "21 Oktober 2026",
    file: "/certificates/sertifikat1.pdf",
  },
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding",
    date: "03 November 2026",
    file: "/certificates/sertifikat2.pdf",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    date: "23 November 2026",
    file: "/certificates/sertifikat3.pdf",
  },
  {
    title:
      "Sertifikat Kuliah Umum: Strategi Cerdas Mengelola Literatur Ilmiah Menggunakan Mendeley (Batch-2)",
    issuer: "Prodi Teknik Informatika & HMPS TI STMIK Palangka Raya",
    date: "4 April 2026",
    file: "/certificates/sertifikat4.pdf",
  },
  {
    title: "Peserta Kompetisi UI/UX - BEM FTI Competition",
    issuer: "BEM Fakultas Teknologi Informati UNISKA",
    date: "Oktober 2026",
    file: "/certificates/sertifikat5.pdf",
  },
];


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

export const organizations = [
  {
    year: "2024 – Sekarang",
    title: "Staf Divisi Internal – HIMAFORKA",
    description: "Membantu pelaksanaan kegiatan, berkoordinasi dengan anggota dan panitia dalam persiapan acara, serta berpartisipasi dalam kegiatan organisasi dan kepanitiaan.",
  },
  {
    year: "Januari 2021 – Januari 2024",
    title: "Bendahara – Karang Taruna",
    description: "Menyusun rancangan anggaran kegiatan, mencatat pemasukan dan pengeluaran kas, serta membuat dan merekap laporan keuangan organisasi.",
  },
];