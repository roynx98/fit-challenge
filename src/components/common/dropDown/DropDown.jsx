import { useState, useRef, useEffect } from "react";
import styles from "./DropDown.module.css";

export const DropDown = ({ children, items, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        if (onClose) {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.container} ref={dropdownRef}>
      <div onClick={toggleDropdown} className={styles.trigger}>
        {children}
      </div>
      {isOpen && items && items.length > 0 && (
        <div className={styles.dropdown}>
          {items.map((item) => (
            <div
              key={item.content + item.id}
              className={styles.dropdownItem}
              onClick={() => {
                if (item.onClick) {
                  item.onClick();
                }
                setIsOpen(false);
                if (onClose) {
                  onClose();
                }
              }}
            >
              {item.image && (
                <div
                  className={styles.itemImage}
                  style={{ backgroundImage: `url(${item.image})` }}
                />
              )}
              {item.content}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
