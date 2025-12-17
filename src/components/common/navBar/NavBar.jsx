import { useMemo, useState } from "react";
import { UserContext } from "contexts/userContext";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { usersStore } from "store/usersStore";
import { compose } from "utils/hocs.utils";
import style from "./NavBar.module.css";
import { PageContext } from "contexts/pageContext";

export const NavBarBare = ({ usersData, userContext, pageContext }) => {
  const { userId, setUserId } = userContext;
  const { page, changePage } = pageContext;
  const userData = useMemo(
    () => usersData.find((user) => user.id === userId),
    [usersData, userId]
  );
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className={style.container}>
      <h2 className={style.title}>Fit Challenge</h2>

      <div className={style.navLinks}>
        <span onClick={() => changePage("home")}>Home</span>

        <span onClick={() => changePage("challenges")}>My Challenges</span>

        <span onClick={() => changePage("leaderboard")}>Leaderboard</span>
      </div>

      <div
        className={style.userButton}
        style={{ backgroundImage: `url(${userData.avatar})` }}
        onClick={() => setShowDropdown(!showDropdown)}
      ></div>
      {showDropdown && (
        <div className={style.dropdown}>
          {
            usersData.map((user) => (
              <div
                key={user.id}
                className={style.dropdownItem}
                onClick={() => {
                  setUserId(user.id);
                  setShowDropdown(false);
                }}
              >
                <div
                  className={style.dropdownAvatar}
                  style={{ backgroundImage: `url(${user.avatar})` }}
                ></div>
                <span>{user.name}</span>
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
};

export const NavBar = compose(
  withUse(PageContext, "pageContext"),
  withUse(UserContext, "userContext"),
  withStore(usersStore, "usersData")
)(NavBarBare);
