import { useState } from "react";
import Icon from "../common/Icon";
import { programFilters, programs } from "../../data/siteData";
import "./Programs.css";

function Programs({ onOpenModal }) {
  const [activeProgram, setActiveProgram] = useState("all");
  const visiblePrograms =
    activeProgram === "all"
      ? programs
      : programs.filter((program) => program.id === activeProgram);

  return (
    <section id="programs" className="programs section dark-section">
      <div className="container">
        <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
          <div className="col-lg-7">
            <p className="kicker light">
              <span /> Find your training
            </p>
            <h2>
              One goal. Many ways
              <br />
              to <em>get there.</em>
            </h2>
          </div>
          <p className="col-lg-5">
            Whether you are lifting your first barbell or chasing a personal
            best, there is a place for you here.
          </p>
        </div>
        <div className="filter-tabs" role="tablist" aria-label="Filter programs">
          {programFilters.map(([id, label]) => (
            <button
              key={id}
              className={activeProgram === id ? "active" : ""}
              onClick={() => setActiveProgram(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className={`program-grid row g-0 ${
            visiblePrograms.length === 1 ? "single" : ""
          }`}
        >
          {visiblePrograms.map((program, index) => (
            <article
              className={`program-card ${
                visiblePrograms.length === 1
                  ? "col-12 col-lg-6"
                  : "col-12 col-sm-6 col-xl-3"
              }`}
              key={program.id}
            >
              <img src={program.image} alt="" />
              <div className="program-overlay" />
              <span className="card-number">0{index + 1}</span>
              <div className="program-content">
                <p>{program.eyebrow}</p>
                <h3>{program.title}</h3>
                <div className="program-reveal">
                  <span>{program.text}</span>
                  <small>
                    <Icon name="clock" size={16} /> {program.meta}
                  </small>
                  <button onClick={() => onOpenModal("class", program.title)}>
                    View program <Icon name="arrow" size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Programs;
