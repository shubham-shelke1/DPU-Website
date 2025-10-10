import React from "react";
import { motion } from "framer-motion";
import styles from "./Commerce.module.css";

const commerceData = {
  bcom: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 (HSC) with English as a compulsory subject",
    structure: [
      { semester: 1, subjects: ["Financial Accounting", "Business Economics (Micro)", "Business Mathematics", "English / Communication", "Business Organisation"] },
      { semester: 2, subjects: ["Advanced Financial Accounting", "Business Law", "Business Statistics", "Marketing Principles", "Organisational Behaviour"] },
      { semester: 3, subjects: ["Corporate Accounting", "Macro Economics", "Human Resource Management", "Cost Accounting", "Environmental Studies"] },
      { semester: 4, subjects: ["Management Accounting", "Income Tax", "Business Finance", "Research Methodology", "Entrepreneurship Development"] },
      { semester: 5, subjects: ["Auditing", "GST & Customs", "Financial Management", "E-Commerce", "Banking and Insurance"] },
      { semester: 6, subjects: ["Corporate Law", "International Business", "Strategic Management", "Project Work", "Ethics & Corporate Governance"] },
    ],
    electives: ["Banking & Finance", "International Business", "E-Commerce", "Risk Management"],
    specializations: ["Honours in Accounting", "Finance", "Taxation"],
  },
  bba: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 (Any Stream)",
    structure: [
      { semester: 1, subjects: ["Principles of Management", "Microeconomics", "Business Communication", "Financial Accounting", "Business Mathematics"] },
      { semester: 2, subjects: ["Marketing Management", "Business Law", "Statistics for Business", "Cost Accounting", "Environmental Studies"] },
      { semester: 3, subjects: ["Human Resource Management", "Business Ethics", "Operations Management", "Managerial Economics", "IT in Business"] },
      { semester: 4, subjects: ["Financial Management", "Organisational Behaviour", "Research Methodology", "Business Analytics", "Entrepreneurship Development"] },
      { semester: 5, subjects: ["Strategic Management", "International Business", "Project Management", "Digital Marketing", "Elective I"] },
      { semester: 6, subjects: ["Corporate Governance", "Leadership & Innovation", "Business Policy", "Elective II", "Internship / Project"] },
    ],
    electives: ["Marketing", "HR", "Finance", "Analytics"],
  },
  bca: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 (Maths / Science / Commerce)",
    structure: [
      { semester: 1, subjects: ["Programming Fundamentals (C)", "Mathematics I", "Computer Basics", "English / Communication", "PC Software"] },
      { semester: 2, subjects: ["Data Structures", "Mathematics II", "Digital Logic", "Web Technologies (HTML, CSS, JS)", "Environmental Studies"] },
      { semester: 3, subjects: ["Database Management Systems", "Operating Systems", "Computer Networks", "Python Programming", "Software Engineering"] },
      { semester: 4, subjects: ["Java Programming", "Data Communication", "Web Development", "Project I", "Professional Ethics"] },
      { semester: 5, subjects: ["Cloud Computing", "Data Analytics", "Mobile App Development", "AI & ML Basics", "Elective I"] },
      { semester: 6, subjects: ["Cyber Security", "IoT Concepts", "Advanced Database Systems", "Project II", "Elective II"] },
    ],
    electives: ["Web Technologies", "Database Systems", "Data Analytics"],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function Commerce() {
  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        Department of Commerce
      </motion.h1>

      <div className={styles.grid}>
        {Object.entries(commerceData).map(([key, course]) => (
          <motion.section
            key={key}
            className={styles.courseCard}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04, rotateX: 3 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className={styles.courseTitle}>{key.toUpperCase()}</h2>
            <p className={styles.detail}><strong>Duration:</strong> {course.duration}</p>
            <p className={styles.detail}><strong>Eligibility:</strong> {course.eligibility}</p>

            <h3 className={styles.subHeading}>📘 Semester-wise Subjects</h3>
            <div className={styles.semesterGrid}>
              {course.structure.map((sem) => (
                <motion.div
                  key={sem.semester}
                  className={styles.semesterBox}
                  whileHover={{ scale: 1.05 }}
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
            </div>

            {course.electives && (
              <>
                <h3 className={styles.subHeading}>🎓 Electives</h3>
                <p className={styles.textList}>{course.electives.join(", ")}</p>
              </>
            )}

            {course.specializations && (
              <>
                <h3 className={styles.subHeading}>🏆 Specializations</h3>
                <p className={styles.textList}>{course.specializations.join(", ")}</p>
              </>
            )}
          </motion.section>
        ))}
      </div>
    </div>
  );
}

export default Commerce;
