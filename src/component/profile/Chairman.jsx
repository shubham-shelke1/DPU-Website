import React from "react";
import styles from "./Chairman.module.css";
import chairmanImg from "../../assets/chairman.png"; // adjust path if needed

const Chairman = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Left content */}
        <div className={styles.textSection}>
          <h2>Dear Students,</h2>
          <p>
            It’s my pleasure to state that Dr. D. Y. Patil Unitech at Pune is
            inculcating life meticulously & imparting the best in every field of
            knowledge in a more purposeful manner. I ensure the best education,
            for example launching of innovative courses, ultramodern
            infrastructure, renowned & dedicated faculty, well-equipped labs,
            enriched & well-stocked libraries etc.
          </p>

          <p>
            In order to meet the global challenges of more changing & demanding
            educational environment in the new century, Dr. D. Y. Patil Unitech
            is marching forward meticulously with goals for the all-round
            development of the students.
          </p>

          <p className={styles.quote}>
            "So dear students, instead of swimming with the tide like dead fish,
            create your own waves & shine like stars."
          </p>

          <p className={styles.footerText}>Wish You All The Best.</p>
        </div>

        {/* Right image section */}
        <div className={styles.imageSection}>
          <img src={chairmanImg} alt="Chairman" className={styles.image} />
          <div className={styles.caption}>
            <h3>Hon. Dr. P. D. Patil</h3>
            <p className={styles.title}>Chairman</p>
            <p className={styles.subTitle}>
              Dr. D. Y. Patil Unitech Society, Pimpri, Pune.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chairman;
