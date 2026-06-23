import Icon from "../common/Icon";
import { images } from "../../data/siteData";
import "./Coaching.css";

function Coaching({ onOpenModal }) {
  return (
    <section id="coaching" className="coaching">
      <div className="coach-image-wrap">
        <img
          src={images.coach}
          alt="Brothers Fitness personal trainer in the gym"
        />
        <div className="floating-badge">
          <Icon name="dumbbell" size={28} />
          <span>
            <strong>12+</strong> certified coaches
          </span>
        </div>
      </div>
      <div className="coach-copy">
        <p className="kicker light">
          <span /> Personal coaching
        </p>
        <h2>
          Your goals.
          <br />
          Our <em>game plan.</em>
        </h2>
        <p>
          Good coaching is personal. We assess where you are, understand where
          you want to go, and build a clear path between the two.
        </p>
        <ul>
          <li>
            <Icon name="check" /> Movement and strength assessment
          </li>
          <li>
            <Icon name="check" /> Training plan built around your life
          </li>
          <li>
            <Icon name="check" /> Nutrition and recovery guidance
          </li>
          <li>
            <Icon name="check" /> Progress reviews that keep you moving
          </li>
        </ul>
        <button
          className="button button-large"
          onClick={() => onOpenModal("consultation")}
        >
          Book a consultation <Icon name="arrow" />
        </button>
      </div>
    </section>
  );
}

export default Coaching;
