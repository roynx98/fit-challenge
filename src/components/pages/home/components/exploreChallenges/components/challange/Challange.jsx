import { useMemo } from "react";
import { Button } from "components/common/button/Button";
import styles from "./Challange.module.css";
import { compose } from "utils/hocs.utils";
import { withUse } from "hocs/withUse";
import { PageContext } from "contexts/pageContext";

export const BareChallange = ({
  name,
  userId,
  id,
  description,
  thumbnail,
  joinedUsers,
  joinChallenge,
  pageContext
}) => {
  const numberOfJoinedUsers = joinedUsers.length;
  const isJoined = useMemo(
    () => joinedUsers.includes(userId),
    [joinedUsers, userId]
  );
  const { changePage } = pageContext;

  return (
    <div
      className={styles.container}
      style={{ backgroundImage: `url(${thumbnail})` }}
    >
      <div className={styles.dataContainer}>
        <h3>{name}</h3>
        <p>{description}</p>
        <p>30 Days {numberOfJoinedUsers} Joined</p>

        {isJoined ? (
          <Button onClick={() => changePage("challenges", { challengeId: id })}>Go to Challenge</Button>
        ) : (
          <Button onClick={() => joinChallenge(id, userId)}>
            Join Challange
          </Button>
        )}
      </div>
    </div>
  );
};

export const Challange = compose(
  withUse(PageContext, "pageContext"),
)(BareChallange);
