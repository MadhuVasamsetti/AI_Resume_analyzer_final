import React from "react";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaBolt,
  FaChartLine,
  FaShieldAlt,
  FaFileAlt,
  FaBrain
} from "react-icons/fa";
import "../App.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Features = () => {
  return (
    <section className="features-page">

      {/* HEADER */}
      <motion.div
        className="features-header"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.8 }}
      >
        <h1>Powerful AI Features 🚀</h1>
        <p>
          Our AI Resume Analyzer helps you stand out with smart insights,
          real-time analysis, and professional recommendations.
        </p>
      </motion.div>

      {/* FEATURES GRID */}
      <div className="feature-grid">

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaRobot /></div>
          <h3>Smart AI Matching</h3>
          <p>Compare your resume with job descriptions using AI intelligence.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaBolt /></div>
          <h3>Instant Feedback</h3>
          <p>Get real-time suggestions to improve your resume instantly.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaChartLine /></div>
          <h3>Skill Gap Analysis</h3>
          <p>Identify missing skills and optimize your resume accordingly.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaShieldAlt /></div>
          <h3>Secure Processing</h3>
          <p>Your resume data is encrypted and handled securely.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaFileAlt /></div>
          <h3>Multiple Formats</h3>
          <p>Supports PDF and DOCX formats for seamless uploads.</p>
        </motion.div>

        <motion.div
          className="feature-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="icon-circle"><FaBrain /></div>
          <h3>AI Recommendations</h3>
          <p>Receive tailored suggestions to maximize interview chances.</p>
        </motion.div>

      </div>

    </section>
  );
};

export default Features;