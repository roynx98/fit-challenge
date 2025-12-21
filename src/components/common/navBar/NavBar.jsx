import { withUse } from "hocs/withUse";
import { compose } from "utils/hocs.utils";
import { PageContext } from "contexts/pageContext";
import { Notification } from "./components/notification";
import { UserPicker } from "./components/userPicker";
import { MobileNavigation } from "./components/mobileNavigation";

import style from "./NavBar.module.css";

export const NavBarBare = ({ pageContext = {} }) => {
  const { page, changePage } = pageContext;
  const navItemsMobile = [
    { content: "Home", onClick: () => changePage("home") },
    { content: "Leaderboard", onClick: () => changePage("leaderboard") },
  ]

  return (
    <div className={style.container}>
      <div className={style.titleWrapper} onClick={() => changePage("home")}>
        <p className={style.title}>Fit Challenge</p>
        <span className={style.subtitle}>Made by Roy Rodriguez</span>
      </div>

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
        <MobileNavigation className={style.mobileNavigation} navItems={navItemsMobile} />
      </div>
    </div>
  );
};

export const NavBar = compose(
  withUse(PageContext, "pageContext")
)(NavBarBare);
