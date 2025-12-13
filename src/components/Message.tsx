import { MessageProps } from "../types/AppTypes";
import styles from "./Message.module.css";

function Message({ message }: MessageProps) {
  return (
    <p className={styles.message}>
      <span role="img">👋</span> {message}
    </p>
  );
}

export default Message;
