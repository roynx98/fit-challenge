import { compose, withProps } from "utils/hocs.utils";
import { withStore } from "./withStore";
import { usersStore } from "store/usersStore";

export const withAllUsersData = compose(
  withStore(usersStore, "usersStore"),
  withProps(({ usersStore }) => ({
    allUsersData: Object.values(usersStore),
  }))
);
