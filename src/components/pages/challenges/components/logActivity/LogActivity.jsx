import { Button } from "components/common/button";
import { Card } from "components/common/card";
import { usersStore } from "store/usersStore";
import React, { useRef } from "react";

import styles from "./LogActivity.module.css";

export const LogActivity = ({
  targets,
  logActivity,
  userId,
  challengeId,
  stats,
}) => {
  const formRef = useRef(null);

  const handleLogWorkout = (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const activityData = {};

    targets.forEach((target) => {
      const value = formData.get(target.id);
      activityData[target.id] = stats[target.id] + parseFloat(value);
    });

    const points = logActivity(challengeId, userId, activityData);
    usersStore.handlers.increasePoints(userId, points);

    formRef.current.reset();
  };

  return (
    <Card className={styles.container}>
      <h3>Log Activity</h3>
      <form className={styles.form} ref={formRef}>
        {targets.map((target) => (
          <div key={target.id} className={styles.inputGroup}>
            <label htmlFor={target.id} className={styles.label}>
              {target.label}
            </label>
            <div className={styles.inputWrapper}>
              <input
                id={target.id}
                name={target.id}
                type="number"
                min="0"
                step="1"
                defaultValue="0"
                className={styles.input}
              />
              <span className={styles.unit}>{target.unit}</span>
            </div>
          </div>
        ))}
        <Button type="submit" onClick={handleLogWorkout}>
          Log Workout
        </Button>
      </form>
    </Card>
  );
};
