import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const businesses = [
  {
    name: "Laces N Heels",
    category: "Fashion & footwear",
    image: "fashion",
    alt: "Footwear styled for the fashion collection",
    description: "For the love of a good pair.",
    detail: "Explore footwear from Laces N Heels, part of Nyika.",
  },
  {
    name: "Remy Events",
    category: "Event logistics",
    image: "events",
    alt: "A table dressed for a celebration",
    description: "The work behind the celebration.",
    detail: "Remy Events handles the logistics behind events and celebrations.",
  },
  {
    name: "Wholesale & Supply",
    category: "Everyday essentials",
    image: "supply",
    alt: "An arrangement of everyday commodities",
    description: "Simple goods for everyday needs.",
    detail: "Nyika wholesales and supplies everyday commodities.",
  },
];
const slides = [
  {
    image: "savannah",
    title: "Golden hour on the plains",
    alt: "An acacia tree above sunlit savannah grassland",
  },
  ...businesses.map((b) => ({ ...b, title: b.name })),
];
function Chevron({ back = false }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      style={{ transform: back ? "rotate(180deg)" : undefined }}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
function Compass() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" />
    </svg>
  );
}
function Sunrise() {
  return (
    <svg
      aria-hidden="true"
      width="33"
      height="21"
      viewBox="0 0 34 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d="M3 17h28M8 21h18M10 16a7 7 0 0 1 14 0M17 2v3M5 7l3 2M29 7l-3 2" />
    </svg>
  );
}
function Wordmark() {
  return (
    <span className="wordmark">
      <img src="/images/nyika-mark.png" alt="" />
      Nyika<span>.</span>
    </span>
  );
}
function App() {
  const [slide, setSlide] = useState(0),
    [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (selected !== null) {
      dialog.current.showModal();
      document.body.classList.add("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [selected]);
  const move = (amount) =>
    setSlide((i) => (i + amount + slides.length) % slides.length);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header id="home">
        <div className="nav-inner">
          <a aria-label="Nyika home" href="#home">
            <Wordmark />
          </a>
          <a className="nav-cta" href="#businesses">
            <Compass />
            Explore Nyika
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow light">
              <span className="dash" />
              Welcome to Nyika
            </div>
            <h1>
              Style. Events.
              <br />
              <em>Everyday goods.</em>
            </h1>
            <p>
              Discover Laces N Heels, Remy Events and the everyday essentials we
              supply.
            </p>
            <div className="hero-actions">
              <a className="primary" href="#businesses">
                Meet our businesses
              </a>
            </div>
          </div>
          <div
            className="gallery"
            aria-roledescription="carousel"
            aria-label="Explore Nyika in pictures"
          >
            <img
              key={slide}
              src={"/images/" + slides[slide].image + ".webp"}
              alt={slides[slide].alt}
            />
            <div className="gallery-bottom">
              <div aria-live="polite">
                <small>Field notes</small>
                <strong>{slides[slide].title}</strong>
              </div>
              <div className="arrows">
                <button aria-label="Previous image" onClick={() => move(-1)}>
                  <Chevron back />
                </button>
                <button aria-label="Next image" onClick={() => move(1)}>
                  <Chevron />
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="businesses wrap" id="businesses">
          <div className="eyebrow">
            <Sunrise />
            Our businesses
          </div>
          <div className="section-head">
            <h2>
              Explore our ventures<span>.</span>
            </h2>
            <p>Three ventures, each with a character of its own.</p>
          </div>
          <div className="grid">
            {businesses.map((b, i) => (
              <button
                className="card"
                onClick={() => setSelected(i)}
                key={b.name}
              >
                <div className="card-image">
                  <img
                    loading="lazy"
                    src={"/images/" + b.image + ".webp"}
                    alt={b.alt}
                  />
                  <span>{b.category}</span>
                </div>
                <div className="card-body">
                  <div>
                    <h3>{b.name}</h3>
                    <p>{b.description}</p>
                  </div>
                  <span className="plus" aria-hidden="true">
                    +
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <a href="#home" aria-label="Nyika home">
          <Wordmark />
        </a>
        <a href="#home">Back to top</a>
      </footer>
      <dialog
        aria-labelledby="business-title"
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected !== null && (
          <article>
            <div className="modal-image">
              <img
                src={"/images/" + businesses[selected].image + ".webp"}
                alt={businesses[selected].alt}
              />
              <button
                autoFocus
                className="close"
                aria-label="Close business details"
                onClick={() => dialog.current.close()}
              >
                Ã—
              </button>
            </div>
            <div className="modal-copy">
              <div className="eyebrow">{businesses[selected].category}</div>
              <h2 id="business-title">{businesses[selected].name}</h2>
              <p>{businesses[selected].detail}</p>
              <button
                className="browse"
                onClick={() => setSelected((selected + 1) % businesses.length)}
              >
                Next business <Chevron />
              </button>
            </div>
          </article>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
