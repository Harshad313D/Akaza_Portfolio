import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/Pages/Home";
import About from "@/Pages/About";
import Skills from "@/Pages/Skills";
import Experience from "@/Pages/Experience";
import Contact from "@/Pages/Contact";
import AkazaPortfolioPage from "@/components/3d/Akaza";
import MangaGallery from "@/components/common/MangaGallary";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/aka" element={<AkazaPortfolioPage />} />
        <Route path="/gallary" element={<MangaGallery />} />
      </Routes>
    </BrowserRouter>
  );
}
