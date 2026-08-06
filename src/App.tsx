import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Book from "./pages/Book";
import Contact from "./pages/Contact";
import type { PageKey } from "./data/site";

const TITLES: Record<PageKey, string> = {
  home: "Saxons Veterinary Clinic & Pet Stores | Veterinary Clinic in Lagos, Egbeda",
  about:
    "About Us | Saxons Veterinary Clinic & Pet Stores — Veterinarian in Egbeda, Lagos",
  services:
    "Veterinary Services in Lagos | Pet Treatment, Lab Tests, Adoption & More — Saxons Vet Clinic",
  book: "Book Appointment | Saxons Veterinary Clinic Lagos — Pet Doctor Egbeda",
  contact:
    "Contact Us | Saxons Veterinary Clinic & Pet Stores — Egbeda, Lagos, Nigeria",
};

export default function App() {
  const [page, setPage] = useState<PageKey>("home");

  const navigate = (next: PageKey) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    document.title = TITLES[page];
  }, [page]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar page={page} onNavigate={navigate} />
      <main>
        {page === "home" && <Home onNavigate={navigate} />}
        {page === "about" && <About onNavigate={navigate} />}
        {page === "services" && <Services onNavigate={navigate} />}
        {page === "book" && <Book />}
        {page === "contact" && <Contact onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
      <FloatingButtons />
    </div>
  );
}
