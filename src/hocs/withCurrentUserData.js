import { compose, withProps } from "utils/hocs.utils";
import { withUse } from "./withUse";
import { withStore } from "./withStore";
import { usersStore } from "store/usersStore";
import { UserContext } from "contexts/userContext";

export const withCurrentUserData = compose(
  withStore(usersStore, "usersStore"),
  withUse(UserContext, "userContext"),
  withProps(({ usersStore, userContext }) => ({
    currentUserData: { id: userContext.userId, ...usersStore[userContext.userId] }
  }))
);
