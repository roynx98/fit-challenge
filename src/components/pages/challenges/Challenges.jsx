import { UserContext } from "contexts/userContext";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { challengesStore } from "store/challengesStore";
import { compose, withProps } from "utils/hocs.utils";
import { ChallangeStats } from "./components/challangeStats";

import style from "./Challenges.module.css";
import { LogActivity } from "./components/logActivity";
import { Card } from "components/common/card";

export const ChallengesBare = ({
  userContext,
  challengeData = {},
  stats = {},
  logActivity,
  challengeId,
}) => {
  const { name, description, targets = [] } = challengeData;
  const { userId } = userContext;

  return (
    <div>
      <h1>{name}</h1>
      <p>{description}</p>

      <div className={style.widgetsContainer}>
        <div>
          <div className={style.standloneWidgets}>
            <Card>Calores: 20</Card>
            <Card>Rank</Card>
            <Card>Lat activty</Card>
          </div>
          {targets.map((target) => (
            <ChallangeStats
              key={target.id}
              {...{ ...target }}
              current={stats[target.id]}
            />
          ))}
        </div>

        <LogActivity
          targets={targets}
          logActivity={logActivity}
          challengeId={challengeId}
          stats={stats}
          userId={userId}
        />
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
