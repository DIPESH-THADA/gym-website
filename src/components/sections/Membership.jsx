import { useState } from "react";
import Icon from "../common/Icon";
import { plans } from "../../data/siteData";
import "./Membership.css";

function Membership({ onOpenModal }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="membership" className="membership section">
      <div className="container">
        <div className="section-heading centered">
          <p className="kicker">
            <span /> Membership
          </p>
          <h2>
            Invest in your
            <br />
            <em>strongest self.</em>
          </h2>
          <p>Simple memberships. No joining fee. No hidden surprises.</p>
        </div>
        <div className="billing-toggle">
          <button className={!annual ? "active" : ""} onClick={() => setAnnual(false)}>
            Monthly
          </button>
          <button className={annual ? "active" : ""} onClick={() => setAnnual(true)}>
            Annual <span>Save 15%</span>
          </button>
        </div>
        <div className="pricing-grid row g-3 align-items-stretch">
          {plans.map((plan) => {
            const price = annual
              ? Math.round(plan.monthly * 0.85)
              : plan.monthly;

            return (
              <div className="col-12 col-lg-4 d-flex" key={plan.name}>
                <article
                  className={`${
                    plan.popular ? "price-card featured" : "price-card"
                  } w-100`}
                >
                  {plan.popular && (
                    <span className="popular-tag">Most popular</span>
                  )}
                  <p>{plan.name}</p>
                  <div className="price">
                    <sup>EUR</sup>
                    <strong>{price}</strong>
                    <span>/ month</span>
                  </div>
                  <small>
                    {annual ? "Billed annually" : "Rolling monthly membership"}
                  </small>
                  <p className="plan-description">{plan.description}</p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Icon name="check" size={18} /> {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={plan.popular ? "button" : "outline-button dark"}
                    onClick={() =>
                      onOpenModal(
                        "membership",
                        `${plan.name} - EUR ${price}/month`,
                      )
                    }
                  >
                    Choose {plan.name}
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Membership;
