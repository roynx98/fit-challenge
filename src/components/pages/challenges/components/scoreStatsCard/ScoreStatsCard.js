import React from "react";
import { StatsCard } from "../statsCard";
import { compose } from "utils/hocs.utils";
import { withCurrentUserData } from "hocs/withCurrentUserData";
import { getUrl } from "utils/url.utils";

export const ScoreStatsCardBare = ({ currentUserData }) => {
  return (
    <StatsCard
      name="Global Points"
      value={currentUserData.points}
      icon={getUrl("/icons/score.svg")}
    />
  );
};

export const ScoreStatsCard = compose(withCurrentUserData)(ScoreStatsCardBare);
