import Icon from "../common/Icon";
import { stats } from "../../data/siteData";
import "./Intro.css";

function Intro() {
  return (
    <section id="intro" className="manifesto section">
      <div className="container">
        <div className="row align-items-end g-5">
          <div className="col-lg-7">
            <p className="kicker">
              <span /> Our standard
            </p>
            <h2>
              More than a gym.
              <br />A place to <em>belong.</em>
            </h2>
          </div>
          <div className="col-lg-5 manifesto-copy">
            <p>
              Brothers Fitness was built on a simple belief: training changes
              more than your body when you do it with the right people.
            </p>
            <p>
              Here, ambition is shared. Coaches know your goals. Members learn
              your name. Every session moves you forward.
            </p>
            <a className="button-link" href="#coaching">
              Meet the brotherhood <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
      <div className="container stats-strip row g-0 mx-auto">
        {stats.map(([value, label]) => (
          <div className="col-6 col-lg-3" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Intro;
