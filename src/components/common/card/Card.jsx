import React from "react";

import styles from "./Card.module.css";

export const Card = ({ children, style={} }) => {
  return <div className={styles.container} style={style}>{children}</div>;
};
