import { withUse } from "hocs/withUse";
import { compose } from "utils/hocs.utils";
import { UserContext } from "contexts/userContext";
import { usersStore } from "store/usersStore";
import { withStore } from "hocs/withStore";
import { DropDown } from "components/common/dropDown";

import style from "./UserPicker.module.css";

export const UserPickerBare = ({ usersData, userContext, changePage }) => {
  const { setUserId } = userContext;
  const { userId } = userContext;
  const currentUser = usersData.find((user) => user.id === userId);
  const items = usersData
    .filter((user) => user.id !== currentUser.id)
    .map((user) => ({
      content: user.name,
      avatar: user.avatar,
      image: user.avatar,
      onClick: () => {
        setUserId(user.id);
        changePage("home");
      },
    }));

  return (
    <DropDown items={items}>
      <div
        className={style.container}
        style={{ backgroundImage: `url(${currentUser.avatar})` }}
      ></div>
    </DropDown>
  );
};

export const UserPicker = compose(
  withUse(UserContext, "userContext"),
  withStore(usersStore, "usersData")
)(UserPickerBare);
