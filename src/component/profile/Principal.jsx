import React from "react";
import styles from "./Principal.module.css";
import principalImg from "../../assets/principal.png"; // adjust path if needed

const Principal = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Left Section (Message) */}
        <div className={styles.textSection}>
          <h2>Dear Students,</h2>
          <p>
            It gives me immense pleasure to welcome you all to Dr. D. Y. Patil
            Unitech. Our institution has always been committed to nurturing
            excellence and providing students with a holistic learning
            environment. We believe in empowering our students to become
            confident individuals, responsible citizens, and competent
            professionals.
          </p>

          <p>
            Education here is not just about books and exams — it’s about
            shaping character, developing leadership qualities, and instilling a
            sense of responsibility towards society. We continuously strive to
            upgrade our infrastructure, enhance our teaching methods, and
            introduce innovative programs to keep pace with the ever-changing
            world.
          </p>

          <p className={styles.quote}>
            “The future belongs to those who believe in the beauty of their
            dreams. Work hard, stay humble, and success will follow.”
          </p>

          <p className={styles.footerText}>With Best Wishes.</p>
        </div>

        {/* Right Section (Image) */}
        <div className={styles.imageSection}>
          <img
            src={principalImg}
            alt="Principal"
            className={styles.image}
          />
          <div className={styles.caption}>
            <h3>Prof. [Principal Name]</h3>
            <p className={styles.title}>Principal</p>
            <p className={styles.subTitle}>
              Dr. D. Y. Patil Unitech Society, Pimpri, Pune.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Principal;
