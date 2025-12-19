import { Button } from "components/common/button";
import { Card } from "components/common/card";
import { usersStore } from "store/usersStore";

import React, { useRef } from "react";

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

    logActivity(challengeId, userId, activityData);
    usersStore.handlers.increasePoints(userId, 10);

    formRef.current.reset();
  };

  return (
    <Card>
      <h3>Log Activity</h3>
      <form ref={formRef}>
        {targets.map((target) => (
          <div key={target.id}>
            <label htmlFor={target.id}>{target.label}</label>
            <input
              id={target.id}
              name={target.id}
              type="number"
              min="0"
              defaultValue="0"
            />
          </div>
        ))}

        <Button type="submit" onClick={handleLogWorkout}>
          Log Workout
        </Button>
      </form>
    </Card>
  );
};
