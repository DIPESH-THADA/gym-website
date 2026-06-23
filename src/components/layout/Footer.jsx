import Icon from "../common/Icon";
import Logo from "../common/Logo";
import "./Footer.css";

function Footer({ onOpenModal, onShowToast }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid row g-5">
          <div className="footer-brand col-12 col-md-6 col-lg-4">
            <Logo />
            <p>
              Built by effort.
              <br />
              Bound by strength.
            </p>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Icon name="instagram" /> @brothersfitness
            </a>
          </div>
          <div className="col-6 col-md-3 col-lg-2">
            <h3>Explore</h3>
            <a href="#programs">Programs</a>
            <a href="#schedule">Class schedule</a>
            <a href="#coaching">Personal training</a>
            <a href="#membership">Memberships</a>
          </div>
          <div className="col-6 col-md-3 col-lg-3">
            <h3>Visit</h3>
            <p>
              24 Victory Street
              <br />
              Bucharest, Romania
            </p>
            <a href="#top">
              <Icon name="map" size={17} /> Get directions
            </a>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <h3>Hours</h3>
            <p>
              Mon-Fri <span>05:00-23:00</span>
              <br />
              Sat-Sun <span>07:00-21:00</span>
            </p>
            <button onClick={() => onOpenModal("pass")}>
              Try us free <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>2026 Brothers Fitness</span>
        <span>Privacy - Terms - House rules</span>
        <button onClick={() => onShowToast("Accessibility mode is always on.")}>
          Accessibility
        </button>
      </div>
    </footer>
  );
}

export default Footer;
