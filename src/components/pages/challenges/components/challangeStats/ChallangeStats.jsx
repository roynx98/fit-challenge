import { Card } from "components/common/card";
import { ProgressRing } from "components/common/progressRing";

import styles from "./ChallangeStats.module.css";

export const ChallangeStats = ({ label, current, target, unit, caloriesPerUnit }) => {
  const percentage = (current / target) * 100;
  return (
    <Card className={styles.container}>
      <ProgressRing percentage={percentage} size={100} />
      <div className={styles.statsContainer}>
        <h3 className={styles.label}>{label}</h3>

        <hr className={styles.divider} />

        <div className={styles.metricsContainer}>
          <Metric label="Current" value={current} unit={unit} />
          <Metric label="Target" value={target} unit={unit} />
          <Metric label="Calories Per Unit" value={caloriesPerUnit} unit="kcal" />
        </div>
      </div>
    </Card>
  );
};

const Metric = ({ label, value, unit }) => {
  return (
    <div className={styles.metric}>
      <span className={styles.metricLabel}>{label}</span>
      <span className={styles.metricValue}>{value} {unit}</span>
    </div>
  );
}

