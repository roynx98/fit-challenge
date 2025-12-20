import { DropDown } from "components/common/dropDown";

import style from "./MobileNavigation.module.css";

export const MobileNavigation = ({ className, navItems }) => {
  return (
    <DropDown items={navItems}>
      <div className={`${style.container} ${className}`} />
    </DropDown>
  );
};
