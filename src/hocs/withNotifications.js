import { compose, withProps } from "utils/hocs.utils";
import { withStore } from "./withStore";
import { withUse } from "./withUse";
import { notificationsStore } from "store/notificationsStore";
import { UserContext } from "contexts/userContext";

export const withNotifications = compose(
  withStore(notificationsStore, "notifications"),
  withUse(UserContext, "userContext"),
  withProps(({ userContext, notifications }) => {
    return {
      notifications: notifications[userContext.userId] || [],
    };
  })
);
