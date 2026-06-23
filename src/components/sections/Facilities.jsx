import { facilities } from "../../data/siteData";
import "./Facilities.css";

function Facilities() {
  return (
    <section className="facilities section">
      <div className="container">
        <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
          <div className="col-lg-7">
            <p className="kicker">
              <span /> Inside Brothers
            </p>
            <h2>
              Everything you need.
              <br />
              <em>Room to move.</em>
            </h2>
          </div>
          <p className="col-lg-5">
            Purpose-built zones, serious equipment and enough space to train
            your way without waiting around.
          </p>
        </div>
        <div className="facility-grid">
          {facilities.map((facility, index) => (
            <figure className={facility.className || ""} key={facility.name}>
              <img
                src={facility.image}
                alt={`${facility.name} at Brothers Fitness`}
              />
              <div className="facility-shade" />
              <figcaption>
                <span>0{index + 1}</span>
                <div>
                  <strong>{facility.name}</strong>
                  <small>{facility.detail}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Facilities;
