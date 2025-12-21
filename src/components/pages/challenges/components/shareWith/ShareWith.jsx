import { Card } from "components/common/card";
import { DropDown } from "components/common/dropDown";
import { UserContext } from "contexts/userContext";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { notificationsStore } from "store/notificationsStore";
import { usersStore } from "store/usersStore";
import { compose, withProps } from "utils/hocs.utils";
import { showToast } from "utils/toast.utils";

import style from "./ShareWith.module.css";
import { getUrl } from "utils/url.utils";

export const SharedWithBare = ({ users, userContext, userData, challengeName, challengeProgress }) => {
  const { userId } = userContext;
  const items = Object.values(users)
    .filter((user) => user.id !== userId)
    .map((user) => ({
      content: user.name,
      avatar: user.avatar,
      image: getUrl(user.avatar, true),
      onClick: () => {
        notificationsStore.handlers.addNotification(
          userId,
          user.id,
          `${userData.name} made ${Math.floor(challengeProgress * 100)}% progress in ${challengeName}`
        );
        showToast(
          `You 've shared your progress with ${user.name}`,
          "success"
        );
      },
    }));
  return (
    <DropDown items={items}>
      <Card>
        <div className={style.label}>Shared with</div>
      </Card>
    </DropDown>
  );
};

export const ShareWith = compose(
  withStore(usersStore, "users"),
  withUse(UserContext, "userContext"),
  withProps(({ users, userContext }) => ({
    userData: users[userContext.userId],
  }))
)(SharedWithBare);
