import { useState, useEffect } from "react";

// Memindahkan navItems ke luar komponen adalah praktik yang baik 
// agar tidak dibuat ulang (re-render) setiap kali state berubah
const navItems = [
  { name: "Beranda", link: "#home" },
  { name: "Tentang", link: "#services" },
  { name: "Keterampilan", link: "#skills" },
  { name: "Pengalaman", link: "#experience" },
  { name: "Proyek", link: "#projects" },
  { name: "Penghargaan", link: "#hireme" },
  { name: "Kontak", link: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Menambahkan offset (misal 150px) agar status aktif berubah 
      // sedikit sebelum section benar-benar menyentuh paling atas layar
      const scrollPosition = window.scrollY + 150;

      navItems.forEach((item, index) => {
        // Mengambil ID section tanpa tanda "#" (contoh: "services")
        const sectionId = item.link.substring(1);
        const section = document.getElementById(sectionId);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          // Mengecek apakah posisi scroll saat ini berada di dalam area section tersebut
          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActive(index);
          }
        }
      });
    };

    // Mendaftarkan event listener saat komponen dipasang
    window.addEventListener("scroll", handleScroll);
    
    // Memanggil fungsi sekali saat pertama kali render untuk set posisi awal
    handleScroll();

    // Membersihkan event listener saat komponen dilepas (cleanup)
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[999] bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container flex items-center justify-between py-4">
        
        {/* Bagian Kiri: Logo / Nama */}
        <a href="#home" className="text-2xl font-bold font-Paprika text-dark_primary">
          Portofolio
        </a>

        {/* Tombol Hamburger (hanya ditampilkan di mobile) */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-dark_primary hover:bg-slate-100 transition-all duration-300"
          aria-label="Buka menu navigasi"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Bagian Kanan: Menu Navigasi Teks (Desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <a
              key={i}
              href={item.link}
              onClick={() => setActive(i)}
              className={`font-Poppins font-medium text-[0.95rem] transition-all duration-300 sm:cursor-pointer 
              ${
                i === active
                  ? "text-dark_primary border-b-2 border-dark_primary pb-1" 
                  : "text-gray hover:text-dark_primary" 
              }`}>
              {item.name}
            </a>
          ))}
        </nav>

        {/* Menu Mobile (overlay) */}
        {mobileOpen && (
          <nav className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-200 z-50">
            <div className="container px-5 py-6 space-y-4">
              {navItems.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  onClick={() => {
                    setActive(i);
                    setMobileOpen(false);
                  }}
                  className={`block py-3 font-Poppins font-medium text-[0.95rem] transition-all duration-300 border-b border-slate-100/50 last:border-b-0 
                  ${i === active ? "text-dark_primary" : "text-gray hover:text-dark_primary"}`}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </nav>
        )}
        
      </div>
    </header>
  );
};

export default Navbar;
