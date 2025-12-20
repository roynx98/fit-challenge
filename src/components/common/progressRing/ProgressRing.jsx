import React from 'react';

import styles from './ProgressRing.module.css';

export const ProgressRing = ({ 
  percentage = 0, 
  size = 200, 
  strokeWidth = 9,
  label = 'COMPLETE'
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={styles.container} style={{ width: size, height: size }}>
      <svg className={styles.svg} width={size} height={size}>
        <circle
          className={styles.backgroundCircle}
          stroke="#f0f0f0"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={styles.progressCircle}
          stroke=" #F9F552"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className={styles.content}>
        <div className={styles.percentage}>
          {Math.round(percentage)}
          <span className={styles.percentSign}>%</span>
        </div>
        <div className={styles.label}>{label}</div>
      </div>
    </div>
  );
};
