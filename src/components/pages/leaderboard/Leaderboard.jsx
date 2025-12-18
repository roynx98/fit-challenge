import { withStore } from "hocs/withStore";
import { usersStore } from "store/usersStore";
import { compose } from "utils/hocs.utils";

export const LeaderboardBare = ({ usersData }) => {
  return (
    <div>
      <h1>Leaderboard</h1>
      {
        usersData.map((user => (
          <div key={user.id}>
            {user.name}: {user.points} points
          </div>
        )))
      }
    </div>
  );
}

export const Leaderboard = compose(
  withStore(usersStore, "usersData"),
)(LeaderboardBare);
