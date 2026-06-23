import "./Logo.css";

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Brothers Fitness home">
      <span className="logo-mark">
        <span>B</span>
        <span>F</span>
      </span>
      <span className="logo-copy">
        <strong>Brothers</strong>
        <small>Fitness</small>
      </span>
    </a>
  );
}

export default Logo;
