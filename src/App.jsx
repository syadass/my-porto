// import components
import Hero from "./components/Hero";
import Navbar from "./Layouts/Navbar";
import Skills from "./components/Skills";
import Service from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials"; // Ini sekarang berisi Experience
import Hireme from "./components/Hireme";
import Contact from "./components/Contact";
import Footer from "./Layouts/Footer"; // 1. Tambahkan import Footer (sesuaikan path foldernya)
import ProjectDetail from "./components/ProjectDetail";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Animation package
import Aos from "aos";
import "aos/dist/aos.css";

const App = () => {
  useEffect(() => {
    Aos.init({
      duration: 1800,
      offset: 100,
      disable: "mobile",
    });
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />

              {/* Service (About Me) sekarang di atas Skills */}
              <Service />
              <Skills />

              <Testimonials />
              <Projects />
              <Hireme />
              <Contact />

              {/* 2. Panggil komponen Footer di sini */}
              <Footer />
            </>
          }
        />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
