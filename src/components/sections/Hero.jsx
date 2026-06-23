import Icon from "../common/Icon";
import { images } from "../../data/siteData";
import "./Hero.css";

function Hero({ onOpenModal }) {
  return (
    <section className="hero-section">
      <img
        src={images.hero}
        alt="Two training partners preparing for a barbell workout"
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-grain" />
      <div className="container hero-content">
        <p className="kicker light">
          <span /> Stronger together
        </p>
        <h1>
          Built by effort.
          <br />
          <em>Bound by strength.</em>
        </h1>
        <p className="hero-intro">
          Premium training without the ego. Expert coaches, serious equipment
          and a community that shows up for each other.
        </p>
        <div className="hero-actions">
          <button
            className="button button-large"
            onClick={() => onOpenModal("pass")}
          >
            Start with a free pass <Icon name="arrow" />
          </button>
          <a className="button-link light" href="#programs">
            Explore training <Icon name="arrow" />
          </a>
        </div>
        <div className="hero-proof">
          <div>
            <strong>4.9</strong>
            <span>5/5 rating</span>
            <small>220+ member reviews</small>
          </div>
          <div>
            <strong>05-23</strong>
            <small>Open every weekday</small>
          </div>
          <div>
            <strong>12+</strong>
            <small>Expert coaches</small>
          </div>
        </div>
      </div>
      <a href="#intro" className="scroll-cue" aria-label="Scroll to learn more">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}

export default Hero;
