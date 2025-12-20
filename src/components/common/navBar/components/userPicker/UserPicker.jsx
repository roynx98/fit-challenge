import { compose } from "utils/hocs.utils";
import { DropDown } from "components/common/dropDown";
import { withAllUsersData } from "hocs/withAllUsersData";
import { withCurrentUserData } from "hocs/withCurrentUserData";

import style from "./UserPicker.module.css";

export const UserPickerBare = ({
  changePage,
  allUsersData,
  currentUserData,
  userContext,
}) => {
  const items = allUsersData
    .filter((user) => user.id !== currentUserData.id)
    .map((user) => ({
      content: user.name,
      avatar: user.avatar,
      image: user.avatar,
      onClick: () => {
        userContext.setUserId(user.id);
        changePage("home");
      },
    }));

  return (
    <DropDown items={items}>
      <div
        className={style.container}
        style={{ backgroundImage: `url(${currentUserData.avatar})` }}
      ></div>
    </DropDown>
  );
};

export const UserPicker = compose(
  withAllUsersData,
  withCurrentUserData
)(UserPickerBare);
