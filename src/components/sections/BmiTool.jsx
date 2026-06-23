import { useState } from "react";
import Icon from "../common/Icon";
import "./BmiTool.css";

function BmiTool() {
  const [bmi, setBmi] = useState(null);

  const calculateBmi = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const weight = Number(data.get("weight"));
    const height = Number(data.get("height")) / 100;

    if (!weight || !height) return;

    const value = weight / (height * height);
    const category =
      value < 18.5
        ? "Below range"
        : value < 25
          ? "Healthy range"
          : value < 30
            ? "Above range"
            : "High range";

    setBmi({ value: value.toFixed(1), category });
  };

  return (
    <section className="tools section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <p className="kicker">
              <span /> Know your starting point
            </p>
            <h2>
              A number is not your story.
              <br />
              It is just <em>data.</em>
            </h2>
            <p className="tools-intro">
              Use this quick BMI check as one small reference point, then talk
              to a coach for a useful, human assessment.
            </p>
          </div>
          <div className="col-lg-6">
            <form className="bmi-card" onSubmit={calculateBmi}>
              <div className="bmi-title">
                <span>Quick BMI check</span>
                <small>Metric units</small>
              </div>
              <label>
                Height <span>cm</span>
                <input
                  name="height"
                  type="number"
                  min="100"
                  max="250"
                  placeholder="178"
                  required
                />
              </label>
              <label>
                Weight <span>kg</span>
                <input
                  name="weight"
                  type="number"
                  min="30"
                  max="300"
                  placeholder="82"
                  required
                />
              </label>
              <button className="button" type="submit">
                Calculate <Icon name="arrow" />
              </button>
              {bmi && (
                <div className="bmi-result" aria-live="polite">
                  <strong>{bmi.value}</strong>
                  <span>
                    {bmi.category}
                    <small>BMI is a screening tool, not a diagnosis.</small>
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BmiTool;
