import { compose } from "utils/hocs.utils";
import { DropDown } from "components/common/dropDown";
import { withAllUsersData } from "hocs/withAllUsersData";
import { withCurrentUserData } from "hocs/withCurrentUserData";

import style from "./UserPicker.module.css";
import { getUrl } from "utils/url.utils";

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
      image: getUrl(user.avatar, true),
      onClick: () => {
        userContext.setUserId(user.id);
        changePage("home");
      },
    }));

  return (
    <DropDown items={items}>
      <div
        className={style.container}
        style={{ backgroundImage: getUrl(currentUserData.avatar) }}
      ></div>
    </DropDown>
  );
};

export const UserPicker = compose(
  withAllUsersData,
  withCurrentUserData
)(UserPickerBare);
