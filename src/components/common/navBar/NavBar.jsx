import { withUse } from "hocs/withUse";
import { compose } from "utils/hocs.utils";
import { PageContext } from "contexts/pageContext";
import { Notification } from "./components/notification";
import { UserPicker } from "./components/userPicker";

import style from "./NavBar.module.css";

export const NavBarBare = ({ pageContext }) => {
  const { page, changePage } = pageContext;

  return (
    <div className={style.container}>
      <h2 className={style.title}>Fit Challenge</h2>

      <div className={style.navLinks}>
        <span
          onClick={() => changePage("home")}
          className={page === "home" ? style.selected : ""}
        >
          Home
        </span>

        <span
          onClick={() => changePage("leaderboard")}
          className={page === "leaderboard" ? style.selected : ""}
        >
          Leaderboard
        </span>
      </div>

      <div className={style.circleButtons}>
        <Notification />
        <UserPicker changePage={changePage} />
      </div>
    </div>
  );
};

export const NavBar = compose(
  withUse(PageContext, "pageContext")
)(NavBarBare);
