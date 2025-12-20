import React from "react";

import styles from "./Card.module.css";

export const Card = ({ children, style={}, className="" }) => {
  return <div className={`${styles.container} ${className}`} style={style}>{children}</div>;
};
