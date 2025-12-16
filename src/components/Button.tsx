import styles from "./Button.module.css";
import { ButtonProps } from "../types/AppTypes";

function Button({ children, onClick, type }: ButtonProps) {
  return (
    <button
      onClick={() => {
        // e.preventDefault();
        if (onClick) onClick();
      }}
      className={`${styles.btn} ${styles[type]}`}
    >
      {children}
    </button>
  );
}

export default Button;
