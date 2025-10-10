import React from "react";
import styles from "./Bvoc.module.css";
import { motion } from "framer-motion";

const bvocData = {
  overview: {
    duration: "3 Years (Certificate after 1st year, Advanced Diploma after 2nd)",
    eligibility: "10+2 in any stream (minimum 50-60%)",
    focus: "60% practical training and 40% theoretical learning",
  },
  fields: [
    {
      name: "B.Voc in Data Science and Analytics",
      description:
        "Focuses on data visualization, predictive modeling, and data-driven decision-making. Prepares students for roles like Data Analyst, BI Analyst, and Junior Data Scientist.",
      semesters: [
        {
          sem: 1,
          subjects: ["Introduction to Data Science", "Mathematics for Analytics", "Python Programming", "Statistics & Probability", "Communication Skills"],
        },
        {
          sem: 2,
          subjects: ["Database Management Systems", "Data Visualization Tools", "Machine Learning Basics", "Data Cleaning Techniques", "Internship / Practical Training"],
        },
      ],
      careers: ["Data Analyst", "Data Engineer", "Business Intelligence Associate"],
    },
    {
      name: "B.Voc in Banking, Finance and Insurance",
      description:
        "Designed for careers in financial institutions, focusing on accounting, banking operations, insurance products, and actuarial studies.",
      semesters: [
        {
          sem: 1,
          subjects: ["Principles of Banking", "Financial Accounting", "Microeconomics", "Business Communication", "Mathematics for Finance"],
        },
        {
          sem: 2,
          subjects: ["Investment Management", "Insurance Principles", "Corporate Finance", "Business Analytics", "Financial Modelling (Excel)"],
        },
      ],
      careers: ["Banking Officer", "Insurance Advisor", "Finance Executive"],
    },
    {
      name: "B.Voc in Computer Technology",
      description:
        "Combines IT fundamentals with practical software and hardware knowledge, preparing students for tech and IT service industry roles.",
      semesters: [
        {
          sem: 1,
          subjects: ["C Programming", "Computer Networks", "Operating Systems", "Mathematics", "Web Design Fundamentals"],
        },
        {
          sem: 2,
          subjects: ["Database Management", "Java Programming", "Cyber Security", "Cloud Computing Basics", "Project / Internship"],
        },
      ],
      careers: ["Software Support Engineer", "IT Technician", "Junior Developer"],
    },
    {
      name: "B.Voc in Healthcare and Medical Laboratory Technology",
      description:
        "Focuses on healthcare services, diagnostics, and laboratory management. Provides hands-on hospital or clinical lab training.",
      semesters: [
        {
          sem: 1,
          subjects: ["Human Anatomy & Physiology", "Clinical Biochemistry", "Medical Microbiology", "Pathology Basics", "Health Communication"],
        },
        {
          sem: 2,
          subjects: ["Advanced Lab Techniques", "Biomedical Equipment", "Hospital Administration", "Community Health", "Internship / Lab Practice"],
        },
      ],
      careers: ["Lab Technician", "Healthcare Assistant", "Clinical Data Operator"],
    },
    {
      name: "B.Voc in Journalism and Mass Communication",
      description:
        "Designed for media, digital content creation, and broadcast communication. Develops skills in writing, editing, and multimedia storytelling.",
      semesters: [
        {
          sem: 1,
          subjects: ["Introduction to Journalism", "Mass Communication Theories", "Media Writing", "Digital Media Tools", "Photography & Videography"],
        },
        {
          sem: 2,
          subjects: ["Broadcast Journalism", "Public Relations", "Media Ethics", "Content Creation", "Internship / Project"],
        },
      ],
      careers: ["Reporter", "Content Writer", "Social Media Executive"],
    },
  ],
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function Bvoc() {
  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.heading}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        B.Voc (Bachelor of Vocation) Programs
      </motion.h1>

      <motion.section
        className={styles.overview}
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2>Program Overview</h2>
        <p><strong>Duration:</strong> {bvocData.overview.duration}</p>
        <p><strong>Eligibility:</strong> {bvocData.overview.eligibility}</p>
        <p><strong>Focus:</strong> {bvocData.overview.focus}</p>
        <p><strong>Multiple Exit Points:</strong> Certificate (1 Year), Advanced Diploma (2 Years), Full B.Voc Degree (3 Years)</p>
      </motion.section>

      {bvocData.fields.map((course, index) => (
        <motion.section
          key={index}
          className={styles.course}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2>{course.name}</h2>
          <p className={styles.description}>{course.description}</p>

          <h3>Semester-wise Subjects</h3>
          {course.semesters.map((sem) => (
            <motion.div
              key={sem.sem}
              className={styles.semesterBox}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <h4>Semester {sem.sem}</h4>
              <ul>
                {sem.subjects.map((subj) => (
                  <li key={subj}>{subj}</li>
                ))}
              </ul>
            </motion.div>
          ))}

          <h3>Career Opportunities</h3>
          <ul className={styles.careerList}>
            {course.careers.map((career) => (
              <li key={career}>{career}</li>
            ))}
          </ul>
        </motion.section>
      ))}
    </div>
  );
}

export default Bvoc;
