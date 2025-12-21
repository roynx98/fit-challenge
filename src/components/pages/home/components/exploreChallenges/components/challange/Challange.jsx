import { Button } from "components/common/button/Button";
import styles from "./Challange.module.css";
import { compose } from "utils/hocs.utils";
import { withUse } from "hocs/withUse";
import { PageContext } from "contexts/pageContext";
import { showToast } from "utils/toast.utils";
import { getUrl } from "utils/url.utils";

export const BareChallange = ({
  userId,
  challengeData,
  joinChallenge,
  pageContext,
}) => {
  const { id, name, description, thumbnail, statsByUser, difficulty, dueDate } =
    challengeData;
  const { changePage } = pageContext;
  const numberOfJoinedUsers = Object.keys(statsByUser).length;
  const isJoined = !!statsByUser[userId];

  const handleJoinChallenge = (challengeId, userId) => () => {
    joinChallenge(challengeId, userId);
    showToast(`You have joined ${name} challenge`, "success");
  };

  return (
    <div
      className={styles.container}
      style={{ backgroundImage: `url(${thumbnail})` }}
    >
      <div className={styles.dataContainer}>
        <p className={styles.difficulty}>{difficulty}</p>
        <p className={styles.title}>{name}</p>
        <p className={styles.description}>{description}</p>
        <div className={styles.infoContainer}>
          <span
            className={styles.withIcon}
            style={{ backgroundImage: getUrl("/icons/calendar.svg") }}
          >
            {dueDate}
          </span>
          <span
            className={styles.withIcon}
            style={{ backgroundImage: getUrl("/icons/users.svg") }}
          >
            {numberOfJoinedUsers} Joined
          </span>
        </div>

        {isJoined ? (
          <Button onClick={() => changePage("challenges", { challengeId: id })}>
            Log Progress
          </Button>
        ) : (
          <Button onClick={handleJoinChallenge(id, userId)}>Join Challange</Button>
        )}
      </div>
    </div>
  );
};

export const Challange = compose(withUse(PageContext, "pageContext"))(
  BareChallange
);
