import { compose } from "utils/hocs.utils";
import { Podium } from "./components/podium/Podium";
import { LeaderboardTable } from "./components/leaderboardTable/LeaderboardTable";

import styles from "./Leaderboard.module.css";
import { ChallangeFriend } from "./components/challangeFriend";
import { withAllUsersData } from "hocs/withAllUsersData";

export const LeaderboardBare = ({ allUsersData }) => {
  const sortedUsers = allUsersData.sort((a, b) => b.points - a.points);
  const topThree = sortedUsers.slice(0, 3);
  const restUsers = sortedUsers.slice(3);

  return (
    <div className={styles.container}>
      <div className={styles.leaderboardSection}>
        <p className={styles.title}>Leaderboard</p>
        <p className={styles.subtitle}>
          Compete with friends and track your global ranking
        </p>

        <Podium topThree={topThree} />
        <LeaderboardTable users={restUsers} />
      </div>
      <div className={styles.challengeFriendSection}>
        <ChallangeFriend />
      </div>
    </div>
  );
};

export const Leaderboard = compose(withAllUsersData)(
  LeaderboardBare
);
