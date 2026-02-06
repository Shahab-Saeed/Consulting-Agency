"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/styles/Contact.module.css";

const Contact = ({ darkMode }) => {
  const contactRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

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

    if (contactRef.current) observer.observe(contactRef.current);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all the fields before submitting.");
      return;
    }

    alert("Your data is submitted successfully ✅");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div
      ref={contactRef}
      className={`${styles.contact} ${isVisible ? styles.active : ""} ${
        darkMode ? "text-white" : ""
      }`}
    >
      <div className={styles.c1}>
        <p className={styles.p1}>Reach out to us</p>
        <div className={styles.p2}>
          From strategy to execution, we craft digital solutions that move your <br />
          business forward
        </div>
      </div>

      <div className={styles.c2}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.inputWrapper}>
              <span className={styles.icon}>👤</span>
              <input
                type="text"
                placeholder="Your Name"
                className={`${styles.input} border-2 ${
                  darkMode ? "border-purple-500 text-white" : ""
                }`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.inputWrapper}>
              <span className={styles.icon}>✉️</span>
              <input
                type="email"
                placeholder="Your Email"
                className={`${styles.input} border-2 ${
                  darkMode ? "border-purple-500 text-white" : ""
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <textarea
            placeholder="Your Message"
            className={`${styles.textarea} border-2 ${
              darkMode ? "border-purple-500 text-white" : ""
            }`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            type="submit"
            className={`${styles.submitBtn} ${darkMode ? "text-white" : ""}`}
          >
            Submit →
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
