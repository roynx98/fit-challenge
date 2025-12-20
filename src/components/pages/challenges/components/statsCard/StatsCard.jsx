import { Card } from "components/common/card";

import styles from "./StatsCard.module.css";

export const StatsCard = ({ name, value, icon }) => {
  return (
    <Card>
      <p className={styles.name} style={{backgroundImage: `url(${icon})` }}>{name}</p>
      <p className={styles.value}>{value}</p>
    </Card>
  );
};
