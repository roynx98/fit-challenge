import { UserContext } from "contexts/userContext";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { usersChallengesStore } from "store/usersChallengesStore";
import { compose } from "utils/hocs.utils";

export const ChallengesBare = ({ userContext, queryParms, userChallenges }) => {
  const { userId } = userContext;
  const { challengeId } = queryParms;
  
  return (
    <div>Challenges</div>
  )
}

export const Challenges = compose(
  withUse(UserContext, "userContext"),
  withStore(usersChallengesStore, "userChallenges")
)(ChallengesBare);
