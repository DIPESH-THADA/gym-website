import Icon from "../common/Icon";
import { images } from "../../data/siteData";
import "./FinalCta.css";

function FinalCta({ onOpenModal }) {
  return (
    <section className="final-cta">
      <img src={images.class} alt="" />
      <div className="final-overlay" />
      <div className="container final-content">
        <p className="kicker light">
          <span /> Your first move
        </p>
        <h2>
          Come as you are.
          <br />
          <em>Leave stronger.</em>
        </h2>
        <p>One free day. Full access. Zero pressure.</p>
        <button
          className="button button-large"
          onClick={() => onOpenModal("pass")}
        >
          Claim your free pass <Icon name="arrow" />
        </button>
      </div>
    </section>
  );
}

export default FinalCta;
