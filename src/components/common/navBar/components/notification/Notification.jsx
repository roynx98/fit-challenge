import { DropDown } from "components/common/dropDown";
import style from "./Notification.module.css";

export const Notification = () => {
  return (
    <DropDown items={[ { content: "No Notifications" } ]}>
      <div className={style.container} />
    </DropDown>
  );
};
