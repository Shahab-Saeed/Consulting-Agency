"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "@/app/styles/Work.module.css";

const Work = ({ darkMode }) => {
  const workRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(false); // reset
          requestAnimationFrame(() => setIsVisible(true));
        } else {
          setIsVisible(false); // 👈 THIS is the key
        }
      },
      { threshold: 0.3 }
    );

    if (workRef.current) observer.observe(workRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={workRef}
      className={`${styles.work} ${isVisible ? styles.active : ""}`}
    >
      {/* Section header */}
      <div className={styles.c1}>
        <p className={`${styles.p1} ${darkMode ? "text-white" : "text-black"}`}>
          Our Proud
        </p>
        <div className={`${styles.p2} ${darkMode ? "text-white" : "text-black"}`}>
          From strategy to execution, we craft digital solutions that move your <br />
          business forward
        </div>
      </div>

      <div className={styles.c2}>
        {[
          {
            img: "/assets/work_mobile_app.png",
            title: "Mobile App Marketing",
            desc: "We turn bold ideas into powerful digital solutions that connect, engage,..",
          },
          {
            img: "/assets/work_dashboard_management.png",
            title: "Dashboard Management",
            desc: "We help you execute your plans and deliver results",
          },
          {
            img: "/assets/work_fitness_app.png",
            title: "Fitness App Promotion",
            desc: "We help you create a marketing strategy that delivers result",
          },
        ].map((item, index) => (
          <div key={index} className={styles.b1}>
            <Image src={item.img} alt={item.title} width={300} height={100} />
            <div className={`${styles.text} ${darkMode ? "text-white" : "text-black"}`}>
              {item.title}
            </div>
            <div className={`${styles.text2} ${darkMode ? "text-white" : "text-black"}`}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
