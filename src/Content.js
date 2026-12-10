// import images
import Hero_person from "./assets/images/Hero/person.png";

import figma from "./assets/images/Skills/figma.png";
import mysql from "./assets/images/Skills/mysql.png";
import reactjs from "./assets/images/Skills/react.png";
import nodejs from "./assets/images/Skills/node.png";
import arduino from "./assets/images/Skills/arduino.png";
import canva from "./assets/images/Skills/canva.png";
import komunikasi from "./assets/images/Skills/komunikasi.png";
import bahasa from "./assets/images/Skills/bahasa.png";
import kepemimpinan from "./assets/images/Skills/kepemimpinan.png";
import solving from "./assets/images/Skills/solving.png";
import teamwork from "./assets/images/Skills/teamwork.png";
import office from "./assets/images/Skills/office.png";
import excel from "./assets/images/Skills/excel.png";
import word from "./assets/images/Skills/word.png";
import cpp from "./assets/images/Skills/c++.png";
import websocket from "./assets/images/Skills/websocket.png";
import mqtt from "./assets/images/Skills/mqtt.png";
import js from "./assets/images/Skills/js.png";
import waktu from "./assets/images/Skills/waktu.png";
import laravel from "./assets/images/Skills/laravel.png";
import php from "./assets/images/Skills/php.png";
import css from "./assets/images/Skills/css.png";
import html from "./assets/images/Skills/html.png";

import project2 from "./assets/images/Projects/img2.png";
import project3 from "./assets/images/Projects/img3.png";
import project4 from "./assets/images/Projects/img4.png";
import projectFurnace from "./assets/images/Projects/furnace.png";
import projectDesa from "./assets/images/Projects/desa-digital.png";
import projectBersih from "./assets/images/Projects/bersihinkost.png";

// Placeholder untuk project baru (ganti dengan file gambar asli nanti)
import projectPortfolio from "./assets/images/Projects/img2.png";
import projectAntrianRSI from "./assets/images/Projects/img3.png";
import projectWebRSI2 from "./assets/images/Projects/img4.png";
import projectPanduRSI2 from "./assets/images/Projects/img5.png";
import projectEOffice from "./assets/images/Projects/img2.png";
import projectDashboardPasien from "./assets/images/Projects/img3.png";
import projectBookshelf from "./assets/images/Projects/img4.png";

import Hireme_person from "./assets/images/Hireme/person.png";
import Hireme_person2 from "./assets/images/Hireme/person2.png";

// import icons from react-icons
import { GrMail } from "react-icons/gr";
import { MdArrowForward, MdCall } from "react-icons/md";
import { BsInstagram, BsLinkedin } from "react-icons/bs"; 
import { TbSmartHome } from "react-icons/tb";
import { BiUser } from "react-icons/bi";
import { RiServiceLine, RiProjectorLine } from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";

export const content = {
  nav: [
    {
      link: "#home",
      icon: TbSmartHome,
    },
    {
      link: "#skills",
      icon: BiUser,
    },
    {
      link: "#services",
      icon: RiServiceLine,
    },
    {
      link: "#experience",
      icon: RiProjectorLine, 
    },
    {
      link: "#projects",
      icon: RiProjectorLine,
    },
    {
      link: "#hireme",
      icon: RiProjectorLine, 
    },
    {
      link: "#contact",
      icon: MdOutlinePermContactCalendar,
    },
  ],
  hero: {
    title: "Lulusan Baru Teknik Komputer",
    firstName: "SYADA",
    LastName: "SALEHA, S.T.",
    btnText: "Hubungi Saya",
    image: Hero_person,
    hero_content: [
      {
        count: "3+",
        text: "Proyek Berbasis Web, Mobile & IoT",
      },
      {
        count: "3+",
        text: "Tahun Pengalaman Organisasi & Pengembangan Software",
      },
    ],
  },
  skills: {
    title: "Keterampilan",
    subtitle: "KETERAMPILAN UTAMA SAYA",
    
    // --- Kategori Keterampilan Teknis ---
    hard_skills: [
      {
        name: "Figma",
        para: "Desain UI/UX & Prototipe",
        logo: figma,
      },
      {
        name: "Canva",
        para: "Desain Grafis Konten",
        logo: canva,
      },
      {
        name: "JavaScript",
        para: "Pemrograman Tingkat Dasar",
        logo: js, 
      },
      {
        name: "React.js",
        para: "Pengembangan Front-end",
        logo: reactjs,
      },
      {
        name: "Laravel",
        para: "Pengembangan Back-end PHP",
        logo: laravel,
      },
      {
        name: "PHP",
        para: "Pemrograman Server-Side",
        logo: php,
      },
      {
        name: "CSS",
        para: "Styling & Tampilan Web",
        logo: css,
      },
      {
        name: "HTML",
        para: "Struktur Halaman Web",
        logo: html,
      },
      {
        name: "Node.js",
        para: "Pengembangan Back-end",
        logo: nodejs,
      },
      {
        name: "MySQL",
        para: "Manajemen Basis Data",
        logo: mysql,
      },
      {
        name: "C++",
        para: "Pemrograman Tingkat Dasar",
        logo: cpp, 
      },
      {
        name: "Arduino",
        para: "MQTT & WebSockets",
        logo: arduino,
      },
      {
        name: "MQTT",
        para: "Pengolahan & Analisis Data",
        logo: mqtt,
      },
      {
        name: "WebSocket",
        para: "Pengolahan & Analisis Data",
        logo: websocket,
      },
      {
        name: "Microsoft Office",
        para: "Administrasi & Dokumen",
        logo: office,
      },
      {
        name: "Microsoft Word",
        para: "Pengolahan Kata",
        logo: word,
      },
      {
        name: "Microsoft Excel",
        para: "Pengolahan & Analisis Data",
        logo: excel,
      },
    ],

    // --- Kategori Keterampilan Lunak ---
    soft_skills: [
      {
        name: "Komunikasi",
        para: "Penyampaian Ide & Informasi",
        logo: komunikasi, 
      },
      {
        name: "Kolaborasi Tim",
        para: "Kerja Sama Tim",
        logo: teamwork, 
      },
      {
        name: "Kepemimpinan",
        para: "Manajemen Anggota Tim",
        logo: kepemimpinan, 
      },
      {
        name: "Pemecahan Masalah",
        para: "Pemecahan Masalah Kritis",
        logo: solving, 
      },
      {
        name: "Manajemen Waktu",
        para: "Pemecahan Masalah Kritis",
        logo: waktu, 
      },
    ],
    icon: MdArrowForward,
  }, // <--- Ini koma yang terlewat!

  aboutMe: {
    title: "Tentang Saya",
    subtitle: "KENAL LEBIH DALAM",
    description: "Lulusan S1 Teknik Komputer Universitas Diponegoro dengan IPK 3,91/4,00 dan pengalaman dalam pengembangan aplikasi web serta perancangan antarmuka pengguna. Memiliki pemahaman mengenai Laravel, React.js, JavaScript, MySQL, dan pengembangan sistem berbasis web, didukung dengan pengalaman magang di bidang pengembangan aplikasi dan analisis kebutuhan sistem. Memiliki kemampuan komunikasi, kerja sama tim, dan pemecahan masalah yang dikembangkan melalui pengalaman organisasi dan kepemimpinan.",
    stats: [
      {
        count: "3.91",
        text: "IPK / 4.00",
      },
      {
        count: "475",
        text: "TOEFL",
      },
    ],
    education: [
      {
        year: "2022 - 2026",
        title: "S1 Teknik Komputer",
        institution: "Universitas Diponegoro",
        ipk: "3.91",
      },
      {
        year: "2019 - 2022",
        title: "MIPA",
        institution: "MAN Kabupaten Pekalongan",
      },
    ],
  },
  Projects: {
    title: "Proyek",
    subtitle: "KARYA UNGGULAN",
    project_content: [
      {
        title: "Sistem Web SCADA Furnace",
        image: projectFurnace,
        desc: "Sistem web pemantauan dan komunikasi data real-time untuk furnace di laboratorium.",
        link: "https://capstone-monitoring.vercel.app/",
        tags: ["Laravel", "PHP", "MySQL"],
        frontendOnly: false,
        detail: {
          description: "Sistem web untuk pemantauan dan komunikasi data real-time furnace di laboratorium. Dibangun dengan Laravel, PHP, dan MySQL.",
          about: "Proyek capstone monitoring furnace yang mengintegrasikan komunikasi data real-time untuk keperluan laboratorium.",
          documentation: [],
          techStack: ["Laravel", "PHP", "MySQL"],
          role: "Full Stack Developer"
        }
      },
      {
        title: "UI/UX Web Edukom",
        image: project2,
        desc: "Desain antarmuka (UI/UX) platform edukasi teknologi untuk masyarakat menggunakan Figma.",
        link: "https://www.figma.com/design/8s13ZkaLFX3Zz6H8QqGQtU/EduKom-User?node-id=1-2&t=QQvWAXAccRR4QRLp-1",
        tags: ["Figma", "UI/UX"],
        frontendOnly: false,
        detail: {
          description: "Desain antarmuka pengguna dan pengalaman pengguna untuk platform edukasi teknologi yang ditujukan untuk masyarakat umum.",
          about: "Desain UI/UX yang difokuskan pada kemudahan akses informasi teknologi bagi masyarakat melalui platform web.",
          documentation: [],
          techStack: ["Figma", "UI/UX"],
          role: "UI/UX Designer"
        }
      },
      {
        title: "News App",
        image: project3,
        desc: "Aplikasi mobile pembaca berita berbasis Android dengan integrasi RESTful API.",
        link: "https://github.com/syadass",
        tags: ["React Native", "Android", "RESTful API"],
        frontendOnly: false,
        detail: {
          description: "Aplikasi mobile pembaca berita berbasis Android yang terintegrasi dengan RESTful API untuk mendapatkan data berita terbaru.",
          about: "Aplikasi berita mobile yang memungkinkan pengguna membaca berita terkini dengan integrasi API.",
          documentation: [],
          techStack: ["React Native", "Android", "RESTful API"],
          role: "Mobile Developer"
        }
      },
      {
        title: "RecipeZ",
        image: project4,
        desc: "Web pengelola resep makanan dan minuman.",
        link: "https://recipez-tim.vercel.app/",
        tags: ["React.js", "Tailwind CSS", "JavaScript"],
        frontendOnly: false,
        detail: {
          description: "Website untuk mengelola resep makanan dan minuman dengan fitur pencarian dan kategorisasi resep.",
          about: "Platform web yang membantu pengguna mencari dan mengelola resep masakan serta minuman favorit.",
          documentation: [],
          techStack: ["React.js", "Tailwind CSS", "JavaScript"],
          role: "Frontend Developer"
        }
      },
      {
        title: "Desa Digital",
        image: projectDesa,
        desc: "Web pembuatan surat untuk kepentingan masyarakat desa.",
        link: "https://suratdesa-demo.vercel.app/",
        tags: ["React.js", "Tailwind CSS"],
        frontendOnly: false,
        detail: {
          description: "Sistem web pembuatan surat digital untuk kepentingan masyarakat desa, memudahkan administrasi surat keterangan.",
          about: "Desa Digital adalah solusi administrasi desa berbasis web untuk pembuatan surat keterangan masyarakat secara digital.",
          documentation: [],
          techStack: ["React.js", "Tailwind CSS"],
          role: "Frontend Developer"
        }
      },
      {
        title: "BersihInKost",
        image: projectBersih,
        desc: "Sistem web untuk mengelola bisnis kost dengan layanan pembersihan, dibangun dengan Laravel, PHP, HTML, dan MySQL.",
        link: "https://bersihinkost-demo.vercel.app/",
        tags: ["Laravel", "PHP", "HTML", "MySQL"],
        frontendOnly: false,
        detail: {
          description: "Sistem manajemen bisnis kost dengan layanan pembersihan. Dibangun dengan Laravel, PHP, HTML, dan MySQL untuk mengelola kamar, penyewa, dan jadwal pembersihan.",
          about: "BersihInKost adalah platform untuk mengelola bisnis kost sekaligus layanan kebersihan kamar bagi penyewa.",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "MySQL"],
          role: "Full Stack Developer"
        }
      },
      {
        title: "Portofolio",
        image: projectPortfolio,
        desc: "Website portofolio pribadi yang menampilkan proyek, keterampilan, dan pengalaman kerja.",
        link: null,
        tags: ["React.js", "Tailwind CSS", "JavaScript"],
        frontendOnly: false,
        detail: {
          description: "Website portofolio pribadi yang menampilkan daftar proyek, keterampilan teknis, pengalaman kerja, organisasi, dan informasi kontak.",
          about: "Portofolio digital yang dibangun sebagai representasi kemampuan dan pengalaman dalam pengembangan aplikasi web.",
          documentation: [],
          techStack: ["React.js", "Tailwind CSS", "JavaScript"],
          role: "Full Stack Developer"
        }
      },
      {
        title: "Sistem Antrian RSI Muhammadiyah 2 Kendal",
        image: projectAntrianRSI,
        desc: "Sistem antrian pasien untuk RSI Muhammadiyah 2 Kendal. Saya hanya menangani frontend saja.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: true,
        detail: {
          description: "Sistem antrian pasien yang dirancang untuk RSI Muhammadiyah 2 Kendal guna mengatur alur antrian pasien secara terstruktur.",
          about: "Proyek sistem antrian di lingkungan RSI Muhammadiyah 2 Kendal. Dalam proyek ini, saya hanya bertanggung jawab pada pengembangan antarmuka pengguna (frontend).",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Frontend Developer"
        }
      },
      {
        title: "Melengkapi Web RSI 2",
        image: projectWebRSI2,
        desc: "Pengembangan dan penyelesaian fitur-fitur pada website RSI 2. Saya hanya menangani frontend saja.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: true,
        detail: {
          description: "Pengerjaan penyelesaian fitur-fitur yang belum selesai pada website RSI 2, termasuk perbaikan antarmuka dan tambahan halaman.",
          about: "Proyek pelengkapan fitur website RSI 2. Saya hanya menangani bagian frontend dalam pengembangan dan penyelesaian fitur ini.",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Frontend Developer"
        }
      },
      {
        title: "PANDU RSI2",
        image: projectPanduRSI2,
        desc: "Sistem PANDU RSI2. Saya hanya menangani frontend saja.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: true,
        detail: {
          description: "Sistem PANDU RSI2 untuk keperluan internal RSI Muhammadiyah 2 Kendal.",
          about: "Proyek sistem PANDU RSI2. Saya bertanggung jawab hanya pada pengembangan antarmuka pengguna (frontend).",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Frontend Developer"
        }
      },
      {
        title: "E-Office",
        image: projectEOffice,
        desc: "Sistem E-Office untuk administrasi kantor digital.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: false,
        detail: {
          description: "Sistem administrasi kantor berbasis web (E-Office) untuk mengelola surat, dokumen, dan workflow instansi.",
          about: "E-Office adalah solusi transformasi digital administrasi kantor yang mencakup manajemen surat dan dokumen secara terpadu.",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Full Stack Developer"
        }
      },
      {
        title: "Dashboard pemantauan pasien",
        image: projectDashboardPasien,
        desc: "Dashboard untuk pemantauan kondisi pasien secara real-time. Saya hanya menangani frontend saja.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: true,
        detail: {
          description: "Dashboard web untuk pemantauan kondisi pasien secara real-time oleh petugas medis.",
          about: "Sistem dashboard pemantauan pasien yang menyajikan informasi kondisi pasien secara menyeluruh bagi petugas kesehatan. Saya hanya menangani bagian frontend.",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Frontend Developer"
        }
      },
      {
        title: "Bookshelf",
        image: projectBookshelf,
        desc: "Aplikasi pengelola rak buku digital.",
        link: null,
        tags: ["Laravel", "PHP", "HTML", "CSS"],
        frontendOnly: false,
        detail: {
          description: "Aplikasi web untuk mengelola koleksi buku digital dengan fitur pencarian, kategorisasi, dan pencatatan bacaan.",
          about: "Bookshelf adalah aplikasi manajemen rak buku digital yang membantu pengguna mencatat dan mengelola koleksi buku miliknya.",
          documentation: [],
          techStack: ["Laravel", "PHP", "HTML", "CSS"],
          role: "Full Stack Developer"
        }
      },
    ],
  },
  Experience: {
    title: "Pengalaman",
    subtitle: "PERJALANAN PROFESI", 
    work: [
      {
        title: "Programmer IT (Maganghub Kementerian Ketenagakerjaan)",
        company: "RSI Muhammadiyah 2 Kendal",
        year: "September 2026 – Sekarang",
        desc: "• Mengembangkan dan memperbarui frontend sistem dan website berbasis laravel sesuai dengan kebutuhan.\n• Merancang dan menyesuaikan antarmuka pengguna sesuai dengan kebutuhan sistem.\n• Melakukan pengujian, perbaikan fitur, dan pemeliharaan sistem."
      },
      {
        title: "Staff E-Government (Magang)",
        company: "Dinas Komunikasi dan Informatika Kab. Pekalongan",
        year: "Jan 2025 - Feb 2025",
        desc: "• Memproduksi prototipe UI/UX website layanan publik dengan Figma.\n• Menyusun dokumentasi teknis berupa wireframe dan user flow."
      },
      {
        title: "Tutor Privat",
        company: "Pekerja Lepas",
        year: "Januari 2024 - September 2026",
        desc: "• Mengelola bimbingan belajar mandiri untuk 10+ siswa SD dan SMP.\n• Merancang materi pembelajaran terpersonalisasi."
      }
    ],
    organization: [
      {
        title: "Social Media Content Writer",
        company: "Yayasan Traditional Games Returns",
        year: "2022 - 2023",
        desc: "• Menyusun brief konten edukatif secara rutin setiap bulan.\n• Melakukan riset topik untuk menjaga relevansi konten."
      },
      {
        title: "Kepala Bidang Annisa",
        company: "UPK Kerohanian Islam Izzati Fakultas Teknik",
        year: "2025",
        desc: "• Memimpin 7 staf dalam pelaksanaan program kerja strategis.\n• Mengawasi keberhasilan 5 program kerja utama."
      },
      {
        title: "Staff Ahli Bidang Annisa",
        company: "UPK Kerohanian Islam Izzati Fakultas Teknik",
        year: "2024",
        desc: "• Mengeksekusi 6 kegiatan kajian kemuslimahan bersama tim.\n• Mengelola kolaborasi program kerja dengan lembaga dakwah jurusan."
      },
      {
        title: "Staff Muda Bidang Annisa",
        company: "UPK Kerohanian Islam Izzati Fakultas Teknik",
        year: "2023",
        desc: "• Mengelola perencanaan dan publikasi konten Syiar Online.\n• Merancang desain konten mingguan menggunakan aplikasi desain."
      }
    ]
  },
  Hireme: {
    title: "Penghargaan",
    subtitle: "PENGHARGAAN & PRESTASI", 
    awards_list: [
      {
        name: "Juara 2 Karya Tulis Ilmiah Al Qur'an",
        issuer: "Musabaqoh Tilawatil Qur'an Mahasiswa Universitas Diponegoro",
        year: "2025",
      },
      {
        name: "Awardee Bright Scholarship Batch 8",
        issuer: "Yayasan Baitul Maal BRILIAN",
        year: "2023",
      },
      {
        name: "Awardee Smart Scholarship Perguruan Tinggi",
        issuer: "Yayasan Baitul Maal BRILIAN",
        year: "2022",
      }
    ]
  },
  Contact: {
    title: "Hubungi Saya",
    subtitle: "HUBUNGI KAMI",
    social_media: [
      {
        text: "syadasaleha04@gmail.com",
        icon: GrMail,
        link: "mailto:syadasaleha04@gmail.com",
      },
      {
        text: "0853-2546-0763",
        icon: MdCall,
        link: "https://wa.me/6285325460763",
      },
      {
        text: "Syada Saleha",
        icon: BsLinkedin,
        link: "https://www.linkedin.com/in/syada-saleha-st/",
      },
      {
        text: "syadass",
        icon: BsInstagram, 
        link: "https://instagram.com/syadass",
      },
    ],
  },
  Footer: {
    text: "Semua Hak Cipta Dilindungi © 2026",
  },
};