import { Button } from "components/common/button";
import { Card } from "components/common/card";
import { withStore } from "hocs/withStore";
import React, { useRef } from "react";
import { usersStore } from "store/usersStore";
import { compose } from "utils/hocs.utils";

export const LogActivityBare = ({
  targets,
  logActivity,
  userId,
  challengeId,
  stats,
  increasePoints,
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
    increasePoints(userId, 10);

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

export const LogActivity = compose(withStore(usersStore, "usersData"))(
  LogActivityBare
);
