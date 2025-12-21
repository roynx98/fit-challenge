import { UserContext } from "contexts/userContext";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { challengesStore } from "store/challengesStore";
import { compose, withProps } from "utils/hocs.utils";
import { getUrl } from "utils/url.utils";
import { ChallangeStats } from "./components/challangeStats";
import { LogActivity } from "./components/logActivity";
import { StatsCard } from "./components/statsCard";
import { ScoreStatsCard } from "./components/scoreStatsCard";

import styles from "./Challenges.module.css";
import { ShareWith } from "./components/shareWith";

export const ChallengesBare = ({
  userContext,
  challengeData = {},
  stats = {},
  logActivity,
  challengeId,
}) => {
  const { name, description, targets = [] } = challengeData;
  const { userId } = userContext;
  const calories = targets.reduce(
    (acc, target) => stats[target.id] * target.caloriesPerUnit + acc,
    0
  );
  const challengeProgress = challengeData.targets.reduce((acc, current) => {
    return (
      acc +
      (stats[current.id] / current.target) *
        (1.0 / challengeData.targets.length)
    );
  }, 0);

  return (
    <div className={styles.container}>
      <p className={styles.title}>{name}</p>
      <p className={styles.subtitle}>{description}</p>

      <div className={styles.widgetsContainer}>
        <div className={styles.statsContainer}>
          <div className={styles.standloneWidgets}>
            <div style={{ flex: 1 }}>
              <StatsCard
                name="Challenge Progress"
                value={`${Math.floor(challengeProgress * 100)}%`}
                icon={getUrl("/icons/progress.svg")}
              />
            </div>
            <div style={{ flex: 1 }}>
              <StatsCard
                name="Calories burned"
                value={calories}
                icon={getUrl("/icons/calories.svg")}
              />
            </div>
            <div style={{ flex: 1 }}>
              <ScoreStatsCard />
            </div>
          </div>
          {targets.map((target) => (
            <ChallangeStats
              key={target.id}
              {...{ ...target }}
              current={stats[target.id]}
            />
          ))}
        </div>

        <div className={styles.logActivityContainer}>
          <LogActivity
            targets={targets}
            logActivity={logActivity}
            challengeId={challengeId}
            stats={stats}
            userId={userId}
          />
          <ShareWith challengeName={name} challengeProgress={challengeProgress} />
        </div>
      </div>
    </div>
  );
};

export const Challenges = compose(
  withUse(UserContext, "userContext"),
  withStore(challengesStore, "challengesData"),
  withProps(({ challengesData, queryParms }) => ({
    challengeData: {
      ...challengesData.find(
        (challenge) => challenge.id === queryParms.challengeId
      ),
    },
    challengeId: queryParms.challengeId,
  })),
  withProps(({ challengeData, userContext }) => ({
    stats: challengeData.statsByUser?.[userContext.userId] || {},
  }))
)(ChallengesBare);
