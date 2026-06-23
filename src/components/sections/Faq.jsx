import { useState } from "react";
import Icon from "../common/Icon";
import { faqs } from "../../data/siteData";
import "./Faq.css";

function Faq() {
  const [faqOpen, setFaqOpen] = useState(0);

  return (
    <section className="faq section">
      <div className="container">
        <div className="faq-grid row g-5">
          <div className="col-lg-5">
            <p className="kicker">
              <span /> Good to know
            </p>
            <h2>
              Questions,
              <br />
              <em>answered.</em>
            </h2>
            <p>Still curious? Call us and a real human will help.</p>
            <a href="tel:+40123456789" className="button-link">
              <Icon name="phone" /> +40 123 456 789
            </a>
          </div>
          <div className="accordion col-lg-7">
            {faqs.map(([question, answer], index) => (
              <div
                className={faqOpen === index ? "faq-item open" : "faq-item"}
                key={question}
              >
                <button
                  onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
                  aria-expanded={faqOpen === index}
                >
                  <span>0{index + 1}</span>
                  {question}
                  <i>{faqOpen === index ? "-" : "+"}</i>
                </button>
                <div className="faq-answer">
                  <p>{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
