import React, { useRef } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import UploadResume from "../components/UploadResume";
import ResumeExample from "../resume-example.png";
import "../App.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Home = () => {
  // Reference to the UploadResume section
  const uploadRef = useRef(null);

  // Scroll smoothly to UploadResume section
  const handleAnalyzeClick = () => {
    if (uploadRef.current) {
      uploadRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.8 }}
        >
          AI-Powered Resume Analyzer 🚀
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 1 }}
        >
          Get instant AI-driven feedback, skill match score,
          and professional suggestions to land your dream job.
        </motion.p>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <h2><CountUp end={5000} duration={3} />+</h2>
            <p>Resumes Analyzed</p>
          </div>

          <div className="stat-card">
            <h2><CountUp end={98} duration={3} />%</h2>
            <p>Accuracy Rate</p>
          </div>

          <div className="stat-card">
            <h2><CountUp end={1200} duration={3} />+</h2>
            <p>Happy Users</p>
          </div>
        </div>
      </section>

      {/* MIDDLE SECTION */}
      <section className="middle-section">
        <div className="middle-content">
          {/* Left Side: Description */}
          <motion.div
            className="left-side"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Why Choose Our Resume Analyzer?</h2>
            <p>
              Our AI-powered Resume Analyzer helps you craft the perfect resume that stands out.
              Get instant feedback on formatting, skills, experience, and overall readability.
              Tailor your resume to match top companies’ requirements and land your dream job faster.
            </p>
            <ul>
              <li>AI-driven skill matching and suggestions</li>
              <li>Instant resume scoring and feedback</li>
              <li>Supports PDF & DOCX formats</li>
              <li>Trusted by thousands of users worldwide</li>
            </ul>
          </motion.div>

          {/* Right Side: Example Resume Image */}
          <motion.div
            className="right-side"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src={ResumeExample} 
              alt="Example Resume" 
              className="resume-img" 
            />
          </motion.div>
        </div>
      </section>

      {/* ANALYZER SECTION */}
      <section className="analyzer-section" ref={uploadRef}>
        <div className="analyzer-content">
          {/* Left Side: Description */}
          <motion.div
            className="analyzer-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Upload Your Resume & Get Instant Feedback</h2>
            <p>
              Our AI-powered system analyzes your resume in seconds, giving you:
            </p>
            <ul>
              <li>Skill match score for your desired jobs</li>
              <li>Suggestions to improve formatting and readability</li>
              <li>Optimizations to make your resume stand out</li>
              <li>Instant feedback without any signup</li>
            </ul>
            <p>Click the button in the box to upload your resume and see your results!</p>
          </motion.div>

          {/* Right Side: Upload Box */}
          <motion.div
            className="analyzer-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <UploadResume />
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-page">
        <motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          How Our AI Works
        </motion.h1>

        <div className="feature-grid">
          <motion.div
            className="feature-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="step-number">01</div>
            <h3>📄 Upload Resume</h3>
            <p>
              Securely upload your resume. Our system supports PDF & DOCX
              formats for instant AI processing.
            </p>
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
            <div className="step-number">02</div>
            <h3>🤖 Deep AI Analysis</h3>
            <p>
              Our AI scans keywords, experience level, formatting,
              and skill match accuracy in seconds.
            </p>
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
            <div className="step-number">03</div>
            <h3>📊 Smart Insights</h3>
            <p>
              Get a match score, improvement suggestions,
              and AI-driven optimization tips.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h1>What Users Say</h1>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “This AI helped me improve my resume and I got 3 interview calls!”
            </p>
            <h4>- Software Developer</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “The skill match feature is insane. Highly recommend it!”
            </p>
            <h4>- Data Analyst</h4>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h1>Ready to Improve Your Resume?</h1>
        <button className="nav-btn" onClick={handleAnalyzeClick}>
          Analyze Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 AI Resume Analyzer | Built with ❤️ by You
      </footer>
    </div>
  );
};

export default Home;