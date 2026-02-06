"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/Navbar";
import Home from "@/app/components/Home";
import Team from "@/app/components/Team";
import Services from "@/app/components/Services";
import Work from "@/app/components/Work";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";



const Page = () => {

  
  const [darkMode, setDarkMode] = useState(false);

  // Load saved dark mode from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === "true") setDarkMode(true);
  }, []);

  // Save dark mode changes
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.body.style.backgroundColor = darkMode ? "#000" : "#fff";
  }, [darkMode]);

  return (
    <div>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <section id="home" className="min-h-screen pt-20">
          <Home darkMode={darkMode} />
        </section>

        <section id="services" className="min-h-screen pt-20">
          <Services darkMode={darkMode} />
        </section>

        <section id="work" className="min-h-screen pt-20">
          <Work darkMode={darkMode} />
        </section>
        
          <Team darkMode={darkMode} />
       
        <section id="contact" className="min-h-screen pt-20">
          <Contact darkMode={darkMode} />
        </section>

        <section id="home" className="">
          <Footer darkMode={darkMode} />
        </section>
      </main>
    </div>
  );
};

export default Page;
