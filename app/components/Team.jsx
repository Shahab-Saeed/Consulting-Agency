"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "@/app/styles/Team.module.css";
import Image from "next/image";

const Team = ({ darkMode }) => {
  const teamRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(false);
          requestAnimationFrame(() => setIsVisible(true));
        } else {
          setIsVisible(false); // 👈 allows replay
        }
      },
      { threshold: 0.3 }
    );

    if (teamRef.current) observer.observe(teamRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={teamRef}
      className={`${styles.team} ${isVisible ? styles.active : ""} ${
        darkMode ? "text-white" : ""
      }`}
    >
      <div className={styles.c1}>
        <p className={styles.p1}>Meet the team</p>
        <div className={styles.p2}>
          A passionate team of digital experts dedicated to your brands <br /> success
        </div>
      </div>

      <div className={styles.c2}>
        {[
          { name: "Haley Carter", title: "CEO & Founder", img: "/assets/OIP (6).jpg" },
          { name: "James Walker", title: "Ads Manager", img: "/assets/OIP (7).jpg" },
          { name: "Jessica Morgan", title: "Vice President", img: "/assets/OIP (5).jpg" },
          { name: "Ashley Bennett", title: "Marketing & Sales", img: "/assets/OIP (4).jpg" },
          { name: "Emily Parker", title: "Content Marketer", img: "/assets/OIP (5).jpg" },
          { name: "Ryan Mitchell", title: "Content Writer", img: "/assets/OIP (6).jpg" },
          { name: "Megan Brooks", title: "Performance Manager", img: "/assets/OIP (4).jpg" },
          { name: "Michael Henry", title: "Senior Writer", img: "/assets/OIP (2).jpg" },
        ].map((member, index) => (
          <div key={index} className={styles.b1}>
            <Image
              src={member.img}
              alt={member.name}
              width={60}
              height={50}
              className="rounded-full"
            />
            <div className={styles.text}>
              <div className={styles.mainh}>{member.name}</div>
              <div className={styles.title}>{member.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
