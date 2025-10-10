import React from "react";
import styles from "./Diploma.module.css";
import { motion } from "framer-motion";

const diplomaData = {
  pgDiploma: {
    duration: "1 Year",
    eligibility: "Graduation in any stream (varies by course)",
    structure: [
      { semester: 1, subjects: ["Advanced Management Concepts", "Research Methodology", "Managerial Economics", "Quantitative Techniques", "Communication Skills"] },
      { semester: 2, subjects: ["Strategic Management", "Project Management", "Entrepreneurship Development", "Business Law", "Industry Project / Internship"] },
    ],
    electives: ["Digital Marketing", "HR Management", "Business Analytics", "Financial Management", "Operations Management"],
    specializations: ["IT Management", "Data Science", "International Business", "Marketing", "Finance", "Healthcare Management"],
  },
  diplomaIT: {
    duration: "1 Year",
    eligibility: "10+2 / Graduate with basic computer knowledge",
    structure: [
      { semester: 1, subjects: ["Computer Fundamentals", "C Programming", "Database Management System", "Operating Systems", "Web Technologies"] },
      { semester: 2, subjects: ["Networking Essentials", "Software Engineering", "Python Programming", "Project Work"] },
    ],
    electives: ["Cyber Security", "Web Development", "Data Analytics"],
  },
  diplomaFinance: {
    duration: "1 Year",
    eligibility: "Graduate with Commerce / Business background",
    structure: [
      { semester: 1, subjects: ["Financial Accounting", "Corporate Finance", "Investment Analysis", "Business Taxation"] },
      { semester: 2, subjects: ["Financial Modelling", "Risk Management", "International Finance", "Banking Systems"] },
    ],
    electives: ["Investment Banking", "Portfolio Management", "Insurance"],
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function Diploma() {
  return (
    <div className={styles.container}>
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className={styles.heading}
      >
        PG Diploma & Related Courses
      </motion.h1>

      {Object.entries(diplomaData).map(([key, course]) => (
        <motion.section
          key={key}
          className={styles.course}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2>{key.replace(/([A-Z])/g, " $1").toUpperCase()}</h2>
          <p><strong>Duration:</strong> {course.duration}</p>
          <p><strong>Eligibility:</strong> {course.eligibility}</p>

          <h3>Semester-wise Subjects</h3>
          {course.structure.map((sem) => (
            <motion.div
              key={sem.semester}
              className={styles.semesterBox}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h4>Semester {sem.semester}</h4>
              <ul>
                {sem.subjects.map((subj) => (
                  <li key={subj}>{subj}</li>
                ))}
              </ul>
            </motion.div>
          ))}

          <h3>Electives & Specializations</h3>
          {course.electives && <p><strong>Electives:</strong> {course.electives.join(", ")}</p>}
          {course.specializations && <p><strong>Specializations:</strong> {course.specializations.join(", ")}</p>}
        </motion.section>
      ))}
    </div>
  );
}

export default Diploma;
