import React from "react";
import "./App.css";

import { motion } from "framer-motion";

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <motion.img
          src="./homigo-log.jpg"
          alt="Homigo Logo"
          className="logo"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Transform Your Space with <span>Homigoo</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          We are a platform based in South India connecting customers with professional painters for residential and commercial painting services.
        </motion.p>
        <motion.a
          href="#benefits"
          className="btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
           initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          See Why People Choose Us
        </motion.a>

      </section>

      {/* Benefits Section */}
      <section className="benefits" id="benefits">
        <h2>Why Choose Homigoo?</h2>
        <div className="cards">
          {[
            {
              icon: "fas fa-paint-roller",
              title: "Expert Painters",
              text: "Access verified painting professionals across South India for both homes and businesses.",
            },
            {
              icon: "fas fa-palette",
              title: "Personalized Colors & Finishes",
              text: "From vibrant shades to elegant textures, choose the perfect style to transform your space.",
            },
            {
              icon: "fas fa-clock",
              title: "Reliable & On-Time",
              text: "Enjoy a hassle-free experience with projects completed efficiently and on schedule.",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              className="card"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <i className={`${card.icon} icon`}></i>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

     {/* CTA Section - How It Works */}
<motion.section
  className="cta"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
>
  <h2 className="cta-h2">Ready to Paint Your Dream Space?</h2>
  <p className="cta-subtext">
    Getting started with Homigo is quick and easy:
  </p>

  <div className="how-it-works">
    {[
      {
        step: "1",
        title: "Tell Us Your Needs",
        desc: "Share details about your home or office painting project.",
      },
      {
        step: "2",
        title: "Get Matched",
        desc: "We’ll connect you with skilled, verified painters near you.",
      },
      {
        step: "3",
        title: "Transform Your Space",
        desc: "Sit back and watch your walls come to life.",
      },
    ].map((item, index) => (
      <motion.div
        key={index}
        className="how-card"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: index * 0.2 }}
        viewport={{ once: true }}
      >
        <div className="step-circle">{item.step}</div>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </motion.div>
    ))}
  </div>

  <a href="#contact" className="btn btn-primary">
    Connect with Us!
  </a>
</motion.section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Homigoo. All Rights Reserved.</p>
      </footer>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/916282673583"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        data-tooltip="Contact us"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </div>
  );
}

export default App;
