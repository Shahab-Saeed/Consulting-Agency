"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "@/app/styles/Home.module.css";

const Home = ({ darkMode }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100); // trigger animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={styles.home}
      style={{
        backgroundImage: darkMode ? "none" : 'url("/assets/bgimage1.png")',
      }}
    >
      <div
        className={`${styles.c1} ${animate ? styles.active : ""}`}
        style={{
          borderColor: darkMode ? "#fff" : "black",
          color: darkMode ? "#fff" : "black",
        }}
      >
        <Image
          src="/assets/group_profile.png"
          alt="Logo"
          width={80}
          height={40}
          quality={100}
        />
        <div
          className={styles.text}
          style={{ color: darkMode ? "#fff" : "black" }}
        >
          Trusted by 10k+ people
        </div>
      </div>

      <div className={`${styles.c2} ${animate ? styles.active : ""}`}>
        <p
          className={styles.p1}
          style={{ color: darkMode ? "#fff" : "black" }}
        >
          Turning imagination into <br />
          <span className={styles.gradient}>digital</span> impact
        </p>

        <div
          className={styles.p2}
          style={{ color: darkMode ? "#fff" : "black" }}
        >
          Creating meaningful connections and turning big ideas into
        </div>

        <div
          className={`${styles.p2} ${styles.p21}`}
          style={{ color: darkMode ? "#fff" : "black" }}
        >
          interactive digital experiences
        </div>

        <Image
          src="/assets/hero_img.png"
          alt="Hero"
          width={800}
          height={40}
          quality={100}
        />
      </div>

      <div className={`${styles.c3} ${animate ? styles.active : ""}`}>
        <div
          className={styles.p1}
          style={{ color: darkMode ? "#fff" : "black" }}
        >
          Trusted By Leading Companies
        </div>

        <div className={styles.p2}>
          <Image src="/assets/microsoft_logo.png" alt="Logo" width={130} height={40} />
          <Image src="/assets/zoom_logo.png" alt="Logo" width={100} height={40} />
          <Image src="/assets/rakuten_logo.png" alt="Logo" width={100} height={40} />
          <Image src="/assets/coinbase_logo.png" alt="Logo" width={100} height={40} />
          <Image src="/assets/airbnb_logo.svg" alt="Logo" width={100} height={40} />
          <Image src="/assets/google_logo.svg" alt="Logo" width={100} height={40} />
        </div>
      </div>
    </div>
  );
};

export default Home;
