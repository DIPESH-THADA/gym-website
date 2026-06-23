import Icon from "../common/Icon";
import "./Toast.css";

function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" role="status">
      <Icon name="check" /> {message}
    </div>
  );
}

export default Toast;
