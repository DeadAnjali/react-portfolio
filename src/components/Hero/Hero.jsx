import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Anjali</h1>
        <p className={styles.description}>
          I'm an upcoming Software Engineer with a diverse experience! I have explored Web developement, Backend systems, and AI technologies. I love building efficient and scalable applications that solve real-world problems.
        </p>
        <a href="mailto:anjalisharma20223040@email.com" className={styles.contactBtn}>
          Waiting for your mail!
        </a>
        <p></p>
        <a href="https://drive.google.com/drive/folders/1i99msq7uYv5kcujBrbZMlGMDshyQrzko?usp=sharing" className={styles.contactBtn}>
          My resume PDF!
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
