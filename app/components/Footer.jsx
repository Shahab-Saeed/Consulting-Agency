"use client";

import styles from "@/app/styles/Footer.module.css";
import Image from "next/image";
import Endline from "@/app/components/Endline";


const Footer = () => {

  // Function to scroll to a section
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
  <div className={styles.footeroverall}>
      <div className={styles.footer}>
      <div className={styles.c1}>
        <div className={styles.c1a}>
          <Image
            src="/assets/logo.svg"
            height={30}
            width={170}
            alt="logo"
           onClick={() => scrollToSection("home")}
           className={styles.logo}
          />
        </div>

        <div className={styles.c1b}>
          <p>
            From strategy to execution, we craft digital solutions that <br /> 
            move your business forward
          </p>
        </div>

        <div className={styles.c1c}>
          <p onClick={() => scrollToSection("home")}>Home</p>
          <p onClick={() => scrollToSection("services")}>Services</p>
          <p onClick={() => scrollToSection("work")}>Our Work</p>
          <p onClick={() => scrollToSection("contact")}>Contact Us</p>
        </div>
      </div>

      <div className={styles.c2}>
        <div className={styles.c2a}>
          <p>Subscribe to our newsletter</p>
        </div>
        <div className={styles.c2b}>
          <p>The latest news, articles, and resources, sent to your inbox weekly</p>
        </div>
        <div className={styles.c2c}>
          <input type="text" placeholder="Enter your email" />
          <div className={styles.c2ca}>Subscribe</div>
        </div>
      </div>
    </div>
            <Endline/>
  </div>

  );
};

export default Footer;
