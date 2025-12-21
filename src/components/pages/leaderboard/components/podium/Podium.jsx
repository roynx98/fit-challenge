import { compose, withProps } from "utils/hocs.utils";
import { withUse } from "hocs/withUse";
import { UserContext } from "contexts/userContext";

import styles from "./Podium.module.css";
import { getUrl } from "utils/url.utils";

export const PodiumBare = ({ topThree, userContext }) => {
  const currentUserId = userContext.userId;
  return (
    <div className={styles.podium}>
      {topThree.map((user, index) => {
        const style =
          index === 0
            ? styles.first
            : index === 1
            ? styles.second
            : styles.third;
        return (
          <div key={user.id} className={`${styles.podiumItem} ${style}`}>
            <div className={styles.avatarWrapper}>
              <div
                className={styles.avatar}
                style={{ backgroundImage: getUrl(user.avatar) }}
              />
              <div className={styles.rank}>#{index + 1}</div>
            </div>
            <div className={styles.userName}>
              {currentUserId === user.id ? "You" : user.name}
            </div>
            <div className={styles.userPoints}>{user.points}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Podium = compose(
  withUse(UserContext, "userContext")
)(PodiumBare);
