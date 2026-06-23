import { useState } from "react";
import Icon from "../common/Icon";
import { schedule } from "../../data/siteData";
import "./Schedule.css";

function Schedule({ onOpenModal }) {
  const [activeDay, setActiveDay] = useState("Monday");
  const days = Object.keys(schedule);

  return (
    <section id="schedule" className="schedule section">
      <div className="container">
        <div className="section-heading split-heading row align-items-end g-4 g-lg-5">
          <div className="col-lg-7">
            <p className="kicker">
              <span /> This week
            </p>
            <h2>
              Make time for
              <br />
              <em>yourself.</em>
            </h2>
          </div>
          <p className="col-lg-5">
            Book a class, show up and let our coaches handle the rest. New
            sessions are released every Sunday.
          </p>
        </div>
        <div className="day-tabs" role="tablist" aria-label="Choose schedule day">
          {days.map((day, index) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={activeDay === day ? "active" : ""}
            >
              <span>{day.slice(0, 3)}</span>
              <small>{22 + index}</small>
            </button>
          ))}
        </div>
        <div className="schedule-list">
          {schedule[activeDay].map(([time, name, coach, duration]) => (
            <div className="schedule-row" key={`${time}-${name}`}>
              <time>{time}</time>
              <div className="class-name">
                <span>{name}</span>
                <small>with {coach}</small>
              </div>
              <div className="class-meta">
                <Icon name="clock" size={17} /> {duration}
              </div>
              <div className="class-meta spots">
                <Icon name="users" size={17} />{" "}
                {(Number(time.replace(":", "")) % 7) + 2} spots
              </div>
              <button
                className="outline-button"
                onClick={() =>
                  onOpenModal("booking", `${activeDay} - ${time} - ${name}`)
                }
              >
                Book class
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Schedule;
