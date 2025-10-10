import React from "react";
import { motion } from "framer-motion";
import styles from "./Cultural.module.css";

const Cultural = () => {
  return (
    <section className={styles.culturalSection}>
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={styles.heading}>College Cultural Info</h2>
        <p className={styles.paragraph}>
          College cultural info includes student-led fests and organized events that promote
          creativity, diversity, and talent through activities like music, dance, drama,
          literature, and games. These events foster personal and interpersonal growth by
          providing a platform for expression, skill development, and building relationships
          with peers and other institutions. They can range from large, multi-day fests to
          smaller, one-off celebrations of various traditions, arts, and achievements.
        </p>

        <motion.div
          className={styles.subSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className={styles.subHeading}>What College Cultural Info Involves</h3>
          <ul className={styles.list}>
            <li>
              <strong>Festivals and events:</strong> Colleges organize large-scale, multi-day
              cultural festivals and smaller, single-day events. These can be annual affairs
              or celebrations for specific occasions like Teacher's Day or International Women's Day.
            </li>
            <li>
              <strong>Types of events:</strong>
              <ul className={styles.innerList}>
                <li><strong>Literary:</strong> Quizzes, debates, creative writing, and poetry slams.</li>
                <li><strong>Cultural:</strong> Competitions in singing, dancing, drama, and fine arts like drawing.</li>
                <li><strong>Professional:</strong> Involve professionally staged entertainment programs.</li>
                <li><strong>Gaming:</strong> Video and board game competitions.</li>
                <li><strong>Food festivals:</strong> Events centered around food from various cultures.</li>
              </ul>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className={styles.subSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <h3 className={styles.subHeading}>Benefits of College Cultural Activities</h3>
          <ul className={styles.list}>
            <li>
              <strong>Personal development:</strong> Activities help students explore and
              express creativity, which is key for intellectual and emotional growth. They
              provide a constructive environment to explore feelings and ideas.
            </li>
            <li>
              <strong>Skill acquisition:</strong> Students gain leadership, teamwork, project
              management, and crisis management skills by organizing and participating in events.
            </li>
            <li>
              <strong>Social and relationship building:</strong> Cultural events offer a chance
              to build lasting friendships and form relationships with students from different
              backgrounds and other colleges.
            </li>
            <li>
              <strong>Cultural exposure:</strong> Exposure to diverse traditions allows students
              to learn from one another and build a sense of national pride.
            </li>
          </ul>
        </motion.div>

        <motion.div
          className={styles.subSection}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          <h3 className={styles.subHeading}>How to Find Cultural Info</h3>
          <ul className={styles.list}>
            <li><strong>College websites:</strong> Dedicated sections for cultural committees, clubs, and upcoming events.</li>
            <li><strong>Student-led platforms:</strong> Websites like Quora offer discussions and insights into college life and events.</li>
            <li><strong>Newsletters and social media:</strong> Follow your college's official accounts for announcements.</li>
            <li><strong>Campus notice boards:</strong> Physical boards around campus display event flyers and announcements.</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Cultural;
