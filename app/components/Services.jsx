"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "@/app/styles/Services.module.css";
import Image from "next/image";

const Services = ({ darkMode }) => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);   // Section is visible -> animate in
          } else {
            setVisible(false);  // Section left viewport -> reset
          }
        });
      },
      { threshold: 0.2 } // Trigger when 20% visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`${styles.services} ${visible ? styles.active : ""}`}
    >
      {/* Section header */}
      <div className={styles.c1}>
        <p className={`${styles.p1} ${darkMode ? "text-white" : "text-black"}`}>
          How Can We Help ?
        </p>
        <div className={`${styles.p2} ${darkMode ? "text-white" : "text-black"}`}>
          From strategy to execution, we craft digital solutions that move your <br />
          business forward
        </div>
      </div>

      {/* Services boxes */}
      <div className={styles.c2}>
        {[
          { icon: "/assets/ads_icon.svg", title: "Advertising", desc: "We turn bold ideas into powerful digital solutions that connect, engage,..." },
          { icon: "/assets/marketing_icon.svg", title: "Content Writing", desc: "We help you create a marketing strategy that deliver results" },
          { icon: "/assets/content_icon.svg", title: "Content Marketing", desc: "We help you to execute your plan and deliver results" },
          { icon: "/assets/social_icon.svg", title: "Social Media", desc: "We help you to build a strong social media presence and engage with your audience" },
        ].map((service, index) => (
          <div key={index} className={styles.box}>
            <Image
              src={service.icon}
              alt={service.title}
              width={80}
              height={25}
              className={`rounded-full cursor-pointer border-4 p-1 ${darkMode ? "border-white" : "border-purple-500"}`}
            />
            <div className={styles.text}>
              <div className={`${styles.p1} ${darkMode ? "text-white" : "text-black"}`}>
                {service.title}
              </div>
              <div className={`${styles.p2} ${darkMode ? "text-white" : "text-black"}`}>
                {service.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
