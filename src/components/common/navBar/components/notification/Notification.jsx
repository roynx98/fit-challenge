import { DropDown } from "components/common/dropDown";
import { compose, withProps } from "utils/hocs.utils";
import { notificationsStore } from "store/notificationsStore";
import { withStore } from "hocs/withStore";
import { withUse } from "hocs/withUse";
import { UserContext } from "contexts/userContext";

import React from "react";

import style from "./Notification.module.css";

export const NotificationBare = ({
  notifications = [],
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
  withStore(notificationsStore, "notifications"),
  withUse(UserContext, "userContext"),
  withProps(({ userContext, notifications }) => {
    return {
      notifications: notifications[userContext.userId] || [],
    };
  })
)(NotificationBare);
