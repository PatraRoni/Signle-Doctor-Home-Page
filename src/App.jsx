import React from "react";

// Sections/components
import MedHero from "./component/MedHero";
import AboutDoctorSection from "./component/AboutDoctorSection";
import MedicalExpertiseSection from "./component/MedicalExpertiseSection";
import PracticeMomentsGallery from "./component/PracticeMomentsGallery";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

export default function App() {
  return (
    <div className="min-h-screen max-w-screen overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex flex-col w-screen overflow-x-hidden">
        <section id="home" className="scroll-mt-24">
          <MedHero />
        </section>

        {/* About */}
        <section id="about" className="">
          <AboutDoctorSection />
        </section>

        {/* Expertise */}
        <section id="expertise" className="">
          <MedicalExpertiseSection />
        </section>

        {/* Gallery */}
        <section id="gallery" className="">
          <PracticeMomentsGallery />
        </section>
      </main>
      <Footer />
    </div>
  );
}
