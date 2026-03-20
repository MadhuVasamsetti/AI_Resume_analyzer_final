import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "../App.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_6kypgfd",      // Your EmailJS Service ID
        "template_6kpwgeq",     // Replace with your Template ID
        form.current,
        "tI2tufwXHnl7op7zx"      // Replace with your Public Key
      )
      .then(
        (result) => {
          alert("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message ❌");
          console.log(error.text);
        }
      );
  };

  return (
    <section className="contact-page">
      <div className="contact-container">

        {/* LEFT SIDE */}
        <motion.div
          className="contact-info"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Let's Connect 🚀</h1>

          <div className="info-item">
            <FaEnvelope /> vasamsettimadhukar@gmail.com
          </div>

          <div className="info-item">
            <FaPhoneAlt /> +91 8688064797
          </div>

          <div className="info-item">
            <FaMapMarkerAlt /> India
          </div>

          <div className="social-icons">
            <a
              href="https://github.com/MadhuVasamsetti"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/madhukar-vasamsetti-a43623330"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          />

          <button type="submit">Send Message</button>
        </motion.form>

      </div>
    </section>
  );
};

export default Contact;