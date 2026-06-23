import { useState } from "react";
import Icon from "../common/Icon";
import "./LeadModal.css";

const modalTitles = {
  booking: "Book your spot.",
  class: "Explore the program.",
  consultation: "Meet your coach.",
  login: "Welcome back.",
  membership: "Start your membership.",
  pass: "Your free day starts here.",
};

function LeadModal({ modal, onClose, onOpenModal }) {
  if (!modal) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <ModalContent
        key={`${modal.type}-${modal.item}`}
        modal={modal}
        onClose={onClose}
        onOpenModal={onOpenModal}
      />
    </div>
  );
}

function ModalContent({ modal, onClose, onOpenModal }) {
  const [submitted, setSubmitted] = useState(false);
  const { type, item } = modal;

  const handleLeadSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        className="modal-close"
        onClick={onClose}
        aria-label="Close dialog"
      >
        <Icon name="close" />
      </button>
      {!submitted ? (
        <>
          <p className="kicker">
            <span /> Brothers Fitness
          </p>
          <h2 id="modal-title">{modalTitles[type] || modalTitles.pass}</h2>
          {item && (
            <div className="selected-item">
              <Icon name={type === "booking" ? "calendar" : "dumbbell"} />{" "}
              {item}
            </div>
          )}
          {type === "class" ? (
            <div className="class-modal-copy">
              <p>
                Experience a focused, coach-led session built to meet you at
                your level and move you forward.
              </p>
              <ul>
                <li>
                  <Icon name="check" /> Expert coaching
                </li>
                <li>
                  <Icon name="check" /> Scalable for your level
                </li>
                <li>
                  <Icon name="check" /> All equipment provided
                </li>
              </ul>
              <button
                className="button"
                onClick={() => onOpenModal("pass", item)}
              >
                Try this program free <Icon name="arrow" />
              </button>
            </div>
          ) : (
            <form className="lead-form" onSubmit={handleLeadSubmit}>
              {type !== "login" && (
                <label>
                  Full name
                  <input type="text" placeholder="Your name" required />
                </label>
              )}
              <label>
                Email address
                <input type="email" placeholder="you@example.com" required />
              </label>
              {type === "login" && (
                <label>
                  Password
                  <input
                    type="password"
                    placeholder="Your password"
                    required
                  />
                </label>
              )}
              {["pass", "consultation", "membership"].includes(type) && (
                <label>
                  Phone number
                  <input type="tel" placeholder="+40 700 000 000" required />
                </label>
              )}
              {type === "pass" && (
                <label>
                  Primary goal
                  <select defaultValue="">
                    <option value="" disabled>
                      Choose your goal
                    </option>
                    <option>Build strength</option>
                    <option>Lose body fat</option>
                    <option>Improve fitness</option>
                    <option>Feel better</option>
                  </select>
                </label>
              )}
              <button className="button button-large" type="submit">
                {type === "login"
                  ? "Sign in"
                  : type === "booking"
                    ? "Confirm booking"
                    : type === "membership"
                      ? "Continue"
                      : "Send request"}{" "}
                <Icon name="arrow" />
              </button>
              <small>
                By continuing, you agree to our terms and privacy policy.
              </small>
            </form>
          )}
        </>
      ) : (
        <div className="success-state">
          <div>
            <Icon name="check" size={34} />
          </div>
          <h2>{type === "login" ? "Signed in." : "You are all set."}</h2>
          <p>
            {type === "booking"
              ? "Your class is reserved. We sent the details to your inbox."
              : type === "login"
                ? "Welcome back to Brothers Fitness."
                : "Thanks! Our team will contact you shortly with the next step."}
          </p>
          <button className="outline-button dark" onClick={onClose}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default LeadModal;
