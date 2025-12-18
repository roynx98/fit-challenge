import React from "react";

import styles from "./Hero.module.css";
import { compose, withProps } from "utils/hocs.utils";
import { withUse } from "hocs/withUse";
import { usersStore } from "store/usersStore";
import { withStore } from "hocs/withStore";
import { UserContext } from "contexts/userContext";

export const HeroBare = ({ userData = {} }) => {
  const { name } = userData;

  return (
    <div className={styles.container}>
      <p className={styles.title}> Ready to Sweat, {name}?</p>
      <p className={styles.subtitle}>
        Pick a challenge and start your fitness journey today!
      </p>
    </div>
  );
};

export const Hero = compose(
  withStore(usersStore, "usersStore"),
  withUse(UserContext, "userContext"),
  withProps(({ usersStore, userContext }) => ({
    userData: usersStore.find((user) => user.id === userContext.userId),
  }))
)(HeroBare);
