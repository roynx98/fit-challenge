import React from "react";
import { compose } from "utils/hocs.utils";
import { withCurrentUserData } from "hocs/withCurrentUserData";
import styles from "./Hero.module.css";

export const HeroBare = ({ currentUserData = {} }) => {
  const { name } = currentUserData;

  return (
    <div className={styles.container}>
      <p className={styles.title}> Ready to Sweat, {name}?</p>
      <p className={styles.subtitle}>
        Pick a challenge and start your fitness journey today!
      </p>
    </div>
  );
};

export const Hero = compose(withCurrentUserData)(HeroBare);
