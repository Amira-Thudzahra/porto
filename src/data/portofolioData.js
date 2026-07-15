import jsDicoding from "../assets/sertifikat/dicoding_javas.jpg";
import webDicoding from "../assets/sertifikat/dicoding_html.jpg";
import keselamatan from "../assets/sertifikat/sertifikat_keselamatan.jpg";
import fotoDiri from "../assets/fotodiri.jpeg";

export const profile = {
  name: "Amira Thudzahra",
  title: "Frontend Developer",
  tagline: "",
  bio: `Halo! Saya Amira Thudzahra, seorang siswa jurusan pengembangan perangkat lunak di SMK Wikrama Bogor. Saya aktif di organisasi baik di SMP maupun SMK, dengan pengalaman itu membentuk saya menjadi seorang yang disiplin bertanggung jawab dan memiliki jiwa kepemimpinan.`,
  email: "amirathzhra07@gmail.com",
  location: "Bogor, Jawa Barat, Indonesia",
  available: true,
  photo: fotoDiri,
};

export const socialLinks = [
  { platform: "GitHub",    url: "https://github.com/Amira-Thudzahra", icon: "github"    },
  { platform: "LinkedIn",  url: "https://linkedin.com/in/budisantoso", icon: "linkedin"  },
  { platform: "Instagram", url: "https://instagram.com/thudzahra_amira",   icon: "instagram" },
];

export const skills = [
  { name: "React.js", level: 70, category: "Frontend" },
  { name: "Laravel", level: 65, category: "Frontend" },
  { name: "Figma", level: 60, category: "Frontend" },
  { name: "JavaScript", level: 70, category: "Frontend" },
  { name: "Database (MySQL)", level: 70, category: "Backend" },
];

export const projects = [
  {
    id: 1,
    title: "Gempa Bumi",
    description: "Aplikasi gempa bumi real-time menggunakan ReactJS,menampilkan data terbaru.",
    tags: ["React", "Vite", "API"],
    github: "https://github.com/Amira-Thudzahra/gempa_bumi.git",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMJ0IVofg-Qh2OyQISQl5Humse3r1NbE881jy9mm6W9Q&s=10",
  },
  {
    id: 2,
    title: "Platzi Fake Store",
    description: "Aplikasi e-commerce.",
    tags: ["React", "Vite", "API"],
    github: "https://github.com/Amira-Thudzahra/platzi.git",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7OhlpAlm1VTuFGY4NrKs1IPUu7mPt5q8LeKtqYEi0-w&s=10",
  },
  {
    id: 3,
    title: "TIXID",
    description: "website pembelian tiket bioskop.",
    tags: ["Laravel", "MySQL", ],
    github: "https://github.com/Amira-Thudzahra/fe-kasir.git",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtjs0xmKUEG2JniBZsiqe4bdhxiHXa9qbSSlB6t4SUGoRpj4baw0ke1N_B&s=10",
  },
  {
    id: 4,
    title: "Court Booking",
    description: "website untuk sewa lapangan.",
    tags: ["Flutter",],
    github: "hhttps://github.com/Amira-Thudzahra/court_booking.git",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEYSp4XAhLSMTLm17xRcMHCzM0NM-ZNBXmifRJVmMghQ&s=10",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    year: "2025",
    image: jsDicoding,
  },
  {
    id: 2,
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding",
    year: "2025",
    image: webDicoding,
  },
  {
    id: 3,
    title: "Kselamatan & Kesehatan Kerja",
    year: "2024",
    image: "keselamatan",
  },
];
