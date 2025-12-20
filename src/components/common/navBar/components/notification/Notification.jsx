import { DropDown } from "components/common/dropDown";
import { compose } from "utils/hocs.utils";
import { withNotifications } from "hocs/withNotifications";
import React from "react";

import style from "./Notification.module.css";

export const NotificationBare = ({
  notifications,
  userContext,
  deleteNotificationsByUserId,
}) => {
  const hasUnread = React.useMemo(
    () => notifications.some((n) => !n.read),
    [notifications]
  );
  const { userId } = userContext;

  return (
    <DropDown
      onClose={() => {
        deleteNotificationsByUserId(userId);
      }}
      items={
        notifications.length > 0
          ? notifications
          : [{ content: "No Notifications" }]
      }
    >
      <div className={style.container}>
        {hasUnread && <div className={style.unreadIndicator} />}
      </div>
    </DropDown>
  );
};

export const Notification = compose(
  withNotifications
)(NotificationBare);
