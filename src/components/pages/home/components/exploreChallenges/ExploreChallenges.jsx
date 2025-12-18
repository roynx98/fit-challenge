import { withStore } from "hocs/withStore";
import { challengesStore } from "store/challengesStore";
import { compose } from "utils/hocs.utils";
import { Challange } from "./components/challange";

import styles from "./ExploreChallenges.module.css";
import { UserContext } from "contexts/userContext";
import { withUse } from "hocs/withUse";

export const ExploreChallengesBare = ({
  challenges,
  joinChallenge,
  userContext,
}) => {
  const { userId } = userContext;

  return (
    <div>
      <p className={styles.title}>Explore Challenges</p>

      <div className={styles.container}>
        {challenges.map((challenge) => (
          <Challange key={challenge.id} userId={userId} challengeData={challenge} joinChallenge={joinChallenge} />
        ))}
      </div>
    </div>
  );
};

export const ExploreChallenges = compose(
  withUse(UserContext, "userContext"),
  withStore(challengesStore, "challenges")
)(ExploreChallengesBare);
