import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Skills from "@/pages/Skills";
import Experience from "@/pages/Experience";
import Contact from "@/pages/Contact";
import AkazaScene from "@/components/3d/Akaza";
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
