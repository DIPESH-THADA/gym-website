import { useState } from "react";
import { testimonials } from "../../data/siteData";
import "./Testimonials.css";

function Testimonials() {
  const [testimonial, setTestimonial] = useState(0);
  const current = testimonials[testimonial];

  const showPrevious = () => {
    setTestimonial(
      (testimonial + testimonials.length - 1) % testimonials.length,
    );
  };

  const showNext = () => {
    setTestimonial((testimonial + 1) % testimonials.length);
  };

  return (
    <section className="testimonials dark-section section">
      <div className="container">
        <div className="testimonial-grid row align-items-end g-5">
          <div className="col-lg-5">
            <p className="kicker light">
              <span /> Real members
            </p>
            <h2>
              Strength you
              <br />
              <em>can feel.</em>
            </h2>
            <div className="testimonial-controls">
              <button onClick={showPrevious} aria-label="Previous testimonial">
                {"<"}
              </button>
              <span>
                {testimonial + 1} / {testimonials.length}
              </span>
              <button onClick={showNext} aria-label="Next testimonial">
                {">"}
              </button>
            </div>
          </div>
          <blockquote className="col-lg-7">
            <div className="quote-mark">"</div>
            <p>{current.quote}</p>
            <footer>
              <strong>{current.name}</strong>
              <span>{current.detail}</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
