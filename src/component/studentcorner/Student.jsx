import React from "react";
import { motion } from "framer-motion";
import styles from "./Student.module.css";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const studentDevelopment = [
  {
    title: "Soft Skills & Communication Development",
    description:
      "This program focuses on improving verbal and non-verbal communication, public speaking, teamwork, and professional etiquette — skills crucial for interviews and workplace success.",
    highlights: [
      "Public Speaking & Presentation Skills",
      "Email & Business Communication",
      "Interpersonal Skills and Teamwork",
      "Time and Stress Management",
      "Professional Etiquette and Body Language",
    ],
    outcomes: [
      "Improved confidence in communication",
      "Better group discussion and interview performance",
      "Enhanced leadership qualities",
    ],
  },
  {
    title: "Technical & Professional Training",
    description:
      "Hands-on technical workshops and certifications to enhance employability and bridge the gap between academic learning and industry requirements.",
    highlights: [
      "Basic to Advanced Computer Skills (MS Office, Excel, PPT)",
      "Programming Foundations (Python / C / Java)",
      "Web Development & Digital Literacy",
      "Data Analytics and AI Awareness",
      "Industry Certifications (Tally, Excel, etc.)",
    ],
    outcomes: [
      "Industry-recognized skill certifications",
      "Real-world exposure through project-based learning",
      "Improved technical competency for placements",
    ],
  },
  {
    title: "Leadership & Personality Development",
    description:
      "Builds confidence, emotional intelligence, and leadership mindset through experiential learning, seminars, and peer-led projects.",
    highlights: [
      "Leadership and Motivation Workshops",
      "Emotional Intelligence & Self-awareness",
      "Decision-Making and Problem-Solving",
      "Team Leadership Simulations",
      "Social Responsibility and Volunteering",
    ],
    outcomes: [
      "Developed leadership mindset",
      "Improved decision-making and empathy",
      "Readiness for managerial responsibilities",
    ],
  },
  {
    title: "Internships & Career Guidance",
    description:
      "Provides real-world experience through internships and expert mentorship to help students choose the right career path.",
    highlights: [
      "Internship programs with corporate and NGO partners",
      "Career counseling and aptitude assessments",
      "Resume building and mock interview sessions",
      "Entrepreneurship & Startup mentoring",
      "Placement readiness bootcamps",
    ],
    outcomes: [
      "Hands-on exposure in industry settings",
      "Clearer career goals and professional direction",
      "Enhanced job readiness and placement opportunities",
    ],
  },
  {
    title: "Holistic Development & Co-Curricular Activities",
    description:
      "Focuses on the overall growth of students through sports, cultural, and creative engagements for a balanced and confident personality.",
    highlights: [
      "Sports, Yoga & Fitness Programs",
      "Cultural Clubs & Arts Events",
      "Community Service and NSS Activities",
      "Talent Development Workshops (Dance, Music, Drama)",
      "Mental Health & Wellness Programs",
    ],
    outcomes: [
      "Balanced physical, mental, and emotional growth",
      "Improved social awareness and empathy",
      "Strong extracurricular and portfolio profile",
    ],
  },
];

function Student() {
  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.heading}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Student Development Programs
      </motion.h1>

      {studentDevelopment.map((program, index) => (
        <motion.section
          key={index}
          className={styles.programCard}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2>{program.title}</h2>
          <p className={styles.description}>{program.description}</p>

          <div className={styles.subSection}>
            <h3>Key Highlights</h3>
            <ul>
              {program.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.subSection}>
            <h3>Expected Outcomes</h3>
            <ul>
              {program.outcomes.map((out) => (
                <li key={out}>{out}</li>
              ))}
            </ul>
          </div>
        </motion.section>
      ))}
    </div>
  );
}

export default Student;
