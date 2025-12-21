import { use } from "react";
import { UserContext } from "contexts/userContext";
import { Card } from "components/common/card";

import styles from "./LeaderboardTable.module.css";
import { getUrl } from "utils/url.utils";

export const LeaderboardTable = ({ users }) => {
  const { userId } = use(UserContext);

  return (
    <Card style={{ padding: 0 }}>
      <div className={styles.tableHeader}>
        <div className={styles.headerRank}>RANK</div>
        <div className={styles.headerParticipant}>PARTICIPANT</div>
        <div className={styles.headerPoints}>POINTS</div>
      </div>

      <div className={styles.tableBody}>
        {users.map((user, index) => {
          const rank = index + 4;
          const isCurrentUser = user.id === userId;

          return (
            <div key={user.id} className={styles.tableRow}>
              <div className={styles.rankCell}>
                {String(rank).padStart(2, "0")}
              </div>
              <div className={styles.participantCell}>
                <img
                  src={getUrl(user.avatar, true)}
                  alt={user.name}
                  className={styles.tableAvatar}
                />
                <span className={styles.participantName}>
                  {isCurrentUser ? "You" : user.name}
                </span>
              </div>
              <div className={styles.pointsCell}>{user.points}</div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
