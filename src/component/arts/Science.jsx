import React from "react";
import { motion } from "framer-motion";
import styles from "./Science.module.css";

const scienceData = {
  mcs: {
    duration: "2 Years (4 Semesters)",
    eligibility: "B.Sc. (Computer Science / IT) or equivalent degree",
    structure: [
      { semester: 1, subjects: ["Advanced Data Structures", "Object Oriented Programming (C++)", "Discrete Mathematics", "Computer Organization", "DBMS"] },
      { semester: 2, subjects: ["Operating Systems", "Software Engineering", "Web Technologies", "Data Communication", "Mini Project"] },
      { semester: 3, subjects: ["Data Analytics", "Artificial Intelligence", "Advanced Java", "Mobile Application Development", "Seminar"] },
      { semester: 4, subjects: ["Machine Learning", "Cloud Computing", "Cyber Security", "Project Work", "Research Paper Presentation"] },
    ],
    electives: ["AI & ML", "Cloud Computing", "Data Science", "Cyber Security"],
    specializations: ["Machine Learning", "Data Analytics", "Advanced Programming"],
  },

  mca: {
    duration: "2 Years (4 Semesters)",
    eligibility: "BCA / B.Sc. (Computer Science) / BCS or equivalent",
    structure: [
      { semester: 1, subjects: ["C Programming", "Mathematics for Computing", "DBMS", "Computer Networks", "Software Engineering"] },
      { semester: 2, subjects: ["Java Programming", "Data Structures", "Operating Systems", "Web Technologies", "Mini Project"] },
      { semester: 3, subjects: ["Python & AI", "Cloud Computing", "Data Analytics", "Mobile App Development", "Seminar"] },
      { semester: 4, subjects: ["Cyber Security", "Advanced Web Frameworks", "Project Work", "Internship", "Viva Voce"] },
    ],
    electives: ["AI & ML", "Blockchain", "Big Data", "Full Stack Development"],
    specializations: ["Data Science", "Software Development", "Networking"],
  },

  bcs: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 with Mathematics / Science",
    structure: [
      { semester: 1, subjects: ["Programming in C", "Mathematics I", "Digital Electronics", "Statistics", "Communication Skills"] },
      { semester: 2, subjects: ["Data Structures", "Mathematics II", "Operating Systems", "OOP in C++", "Environmental Studies"] },
      { semester: 3, subjects: ["DBMS", "Computer Networks", "Web Development", "Python", "Software Engineering"] },
      { semester: 4, subjects: ["Java Programming", "Data Communication", "Mini Project", "Research Methodology", "HR Skills"] },
      { semester: 5, subjects: ["AI Basics", "Data Analytics", "Mobile Computing", "Advanced Web Tech", "Elective I"] },
      { semester: 6, subjects: ["Cloud Computing", "Cyber Security", "Project Work", "IoT Concepts", "Elective II"] },
    ],
    electives: ["Web Technologies", "Data Analytics", "AI & ML"],
    specializations: ["Software Development", "Cyber Security", "Database Management"],
  },

  bca: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 (Maths / Science / Commerce)",
    structure: [
      { semester: 1, subjects: ["C Programming", "Mathematics I", "Computer Fundamentals", "Communication Skills", "PC Software"] },
      { semester: 2, subjects: ["Data Structures", "Mathematics II", "Digital Logic", "HTML / CSS / JS", "Environmental Studies"] },
      { semester: 3, subjects: ["Database Systems", "Operating Systems", "Python Programming", "Networking Basics", "Software Engineering"] },
      { semester: 4, subjects: ["Java Programming", "Data Communication", "Web Development", "Mini Project", "Professional Ethics"] },
      { semester: 5, subjects: ["Cloud Computing", "Mobile App Dev", "AI & ML Basics", "Elective I", "Data Analytics"] },
      { semester: 6, subjects: ["Cyber Security", "IoT", "Advanced Databases", "Project Work", "Elective II"] },
    ],
    electives: ["AI & ML", "Web Development", "Cloud Computing"],
    specializations: ["Full Stack Development", "Data Analytics"],
  },

  bba_tech: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 with any stream",
    structure: [
      { semester: 1, subjects: ["Principles of Management", "IT Basics", "Business Communication", "Statistics", "Financial Accounting"] },
      { semester: 2, subjects: ["Marketing Management", "Web Tools", "Organisational Behaviour", "Economics", "Database Concepts"] },
      { semester: 3, subjects: ["E-Commerce", "Data Analytics", "HR Management", "Business Ethics", "Python Basics"] },
      { semester: 4, subjects: ["Digital Marketing", "Business Law", "Operations Management", "Web Applications", "Project I"] },
      { semester: 5, subjects: ["Entrepreneurship", "Strategic Management", "Advanced Analytics", "Internship", "Elective I"] },
      { semester: 6, subjects: ["Project Management", "Innovation & Tech", "Final Project", "Elective II", "Seminar"] },
    ],
    electives: ["Digital Marketing", "Data Science", "Project Management"],
  },

  ca: {
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 (Science / Commerce)",
    structure: [
      { semester: 1, subjects: ["C Programming", "Mathematics", "Computer Fundamentals", "English", "Office Automation"] },
      { semester: 2, subjects: ["OOP in C++", "Data Structures", "Operating Systems", "Web Technologies", "Mini Project"] },
      { semester: 3, subjects: ["DBMS", "Java Programming", "Software Engineering", "Networking", "E-Commerce"] },
      { semester: 4, subjects: ["Python", "Advanced Web Tech", "Cloud Computing", "Mobile App Dev", "Project Work"] },
      { semester: 5, subjects: ["AI Basics", "Data Science", "Cyber Security", "IoT Concepts", "Elective I"] },
      { semester: 6, subjects: ["Machine Learning", "Blockchain Basics", "Internship", "Final Project", "Viva Voce"] },
    ],
    electives: ["Cloud Computing", "Cyber Security", "AI & ML"],
    specializations: ["Full Stack Development", "Data Science", "AI & ML"],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function Science() {
  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        Department of Computer & Science
      </motion.h1>

      <div className={styles.grid}>
        {Object.entries(scienceData).map(([key, course]) => (
          <motion.section
            key={key}
            className={styles.courseCard}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04, rotateX: 2 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className={styles.courseTitle}>{key.toUpperCase()}</h2>
            <p className={styles.detail}><strong>Duration:</strong> {course.duration}</p>
            <p className={styles.detail}><strong>Eligibility:</strong> {course.eligibility}</p>

            <h3 className={styles.subHeading}>📘 Semester-wise Subjects</h3>
            <div className={styles.semesterGrid}>
              {course.structure.map((sem, i) => (
                <motion.div
                  key={i}
                  className={styles.semesterBox}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4>Semester {sem.semester || i + 1}</h4>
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

export default Science;
