import { Button } from "components/common/button";
import { Card } from "components/common/card";
import { DropDown } from "components/common/dropDown";
import { compose, withProps } from "utils/hocs.utils";
import { withStore } from "hocs/withStore";
import { usersStore } from "store/usersStore";
import { withUse } from "hocs/withUse";
import { UserContext } from "contexts/userContext";
import { useState } from "react";
import { showToast } from "utils/toast.utils";
import { notificationsStore } from "store/notificationsStore";

import styles from "./ChallangeFriend.module.css";

export const ChallangeFriendBare = ({ users, userContext, userData }) => {
  const { userId } = userContext; 
  const [toUser, setToUser] = useState(null);
  const items = users
    .filter((user) => user.id !== userId)
    .map((user) => ({
      content: user.name,
      avatar: user.avatar,
      image: user.avatar,
      onClick: () => {
        setToUser(user);
      },
    }));

  const handleSendChallange = () => {
    notificationsStore.handlers.addNotification(userId, toUser.id, `You have been challenged by ${userData.name}!`);
    showToast(`You have successfully sent a challenge to ${toUser.name} !`, 'success');
    setToUser(null);
  }

  return (
    <Card style={{ overflow: "visible" }}>
      <div className={styles.container}>
        <div>
          <p className={styles.title}>Challange a Friend</p>
          <p className={styles.subtitle}>
            Ignite a friendly competition by challenging a friend!
          </p>
        </div>
        <DropDown items={items}>
          {toUser ? (
            <div className={styles.friendPicker}>
              You are challenging {toUser.name}
            </div>
          ) : (
            <div className={styles.friendPicker}>Select a Friend</div>
          )}
        </DropDown>
        <Button isEnabled={!!toUser} onClick={handleSendChallange}>Send Challenge</Button>
      </div>
    </Card>
  );
};

export const ChallangeFriend = compose(
  withStore(usersStore, "users"),
  withUse(UserContext, "userContext"),
  withProps(({ users, userContext }) => ({
    userData: users.find((user) => user.id === userContext.userId),
  }))
)(ChallangeFriendBare);