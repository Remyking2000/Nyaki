import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import Editorial from "./editorial.jsx";
import { LacesPage, EventsPage, SupplyPage } from "./business-pages.jsx";

const businesses = [
  {
    name: "Laces N Heels",
    path: "/laces-n-heels/",
    category: "Fashion & travel",
    image: "fashion",
    alt: "Footwear styled for the fashion collection",
    description: "Handbags, footwear, ponchos and travel essentials.",
    action: "Explore Laces N Heels",
  },
  {
    name: "Remy Events",
    path: "/remy-events/",
    category: "Event logistics",
    image: "events",
    alt: "A table dressed for a celebration",
    description: "Event logistics for gatherings and celebrations.",
    section: "brief",
    action: "Plan an event",
  },
  {
    name: "Wholesale & Supply",
    path: "/wholesale-supply/",
    category: "Everyday essentials",
    image: "supply",
    alt: "An arrangement of everyday commodities",
    description: "Everyday commodities available through Nyika wholesale.",
    section: "list",
    action: "Build a supply list",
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
function Wordmark() {
  return (
    <span className="wordmark">
      <img src="/images/nyika-mark.png" alt="" />
      Nyika
    </span>
  );
}
const pathname = window.location.pathname
  .replace(/index\.html$/, "")
  .replace(/\/?$/, "/");
const current = businesses.find((b) => b.path === pathname);
function Navigation({ label, onNavigate }) {
  return (
    <nav aria-label={label}>
      {[{ name: "Home", path: "/" }, ...businesses].map((b) => (
        <a
          href={b.path}
          onClick={onNavigate}
          key={b.path}
          aria-current={pathname === b.path ? "page" : undefined}
        >
          {b.name}
        </a>
      ))}
    </nav>
  );
}
function Header() {
  const menu = React.useRef(null);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a href="/" aria-label="Nyika home">
          <Wordmark />
        </a>
        <button type="button" className="menu-toggle" popoverTarget="site-menu">
          <span>Menu</span>
          <span className="menu-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <div id="site-menu" className="site-menu" popover="auto" ref={menu}>
          <Navigation
            label="Main navigation"
            onNavigate={() => menu.current.hidePopover()}
          />
        </div>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <a href="/" aria-label="Nyika home">
            <Wordmark />
          </a>
        </div>
        <Navigation label="Footer navigation" />
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
function Home() {
  const [{ current: slide, previous }, setFrame] = useState({
    current: 0,
    previous: null,
  });
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  function move(amount) {
    setFrame(({ current }) => ({
      current: (current + amount + slides.length) % slides.length,
      previous: current,
    }));
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (event) => setPlaying(!event.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [playing]);
  return (
    <>
      <main id="main">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-intro wrap">
            <p className="eyebrow">Fashion, events &amp; supply</p>
            <h1 id="home-title">
              Style.
              <br />
              Gather.
              <br />
              <em>And</em> live well.
            </h1>
            <div className="home-summary">
              <a className="primary hero-button" href="#businesses">
                Explore our businesses
              </a>
            </div>
          </div>
          <div
            className="gallery"
            aria-roledescription="carousel"
            aria-label="Explore Nyika in pictures"
          >
            {slides.map((frame, index) => (
              <img
                className={
                  index === slide
                    ? "is-current"
                    : index === previous
                      ? "is-previous"
                      : undefined
                }
                fetchPriority={index === 0 ? "high" : "low"}
                key={frame.image}
                src={"/images/" + frame.image + ".webp"}
                alt={frame.alt}
                aria-hidden={index !== slide}
              />
            ))}
            <div className="gallery-bottom">
              <div aria-live={playing ? "off" : "polite"}>
                <strong>{slides[slide].title}</strong>
              </div>
              <div className="arrows">
                <button
                  aria-label="Previous image"
                  onFocus={() => setPlaying(false)}
                  onClick={() => move(-1)}
                >
                  <Chevron back />
                </button>
                <button
                  aria-label="Next image"
                  onFocus={() => setPlaying(false)}
                  onClick={() => move(1)}
                >
                  <Chevron />
                </button>
                <button
                  type="button"
                  aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                  onClick={() => setPlaying((value) => !value)}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    {playing ? (
                      <path d="M8 5h2.5v14H8zm5.5 0H16v14h-2.5z" />
                    ) : (
                      <path d="m9 5 11 7-11 7z" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        <Editorial
          id="nyika-intro"
          title={
            <>
              Well dressed. <em>Well gathered.</em>
            </>
          }
          left="/images/fashion.webp"
          right="/images/events.webp"
        >
          <p>
            Nyika brings together Laces N Heels, Remy Events and wholesale
            supply. Find something to wear, get the details of a gathering in
            order, or source everyday goods.
          </p>
        </Editorial>
        <section
          className="businesses"
          id="businesses"
          aria-labelledby="businesses-title"
        >
          <div className="wrap">
            <h2 id="businesses-title">Our businesses</h2>
            <div className="business-grid">
              {businesses.map((business) => (
                <a
                  className="business-card"
                  key={business.path}
                  href={
                    business.path +
                    (business.section ? "#" + business.section : "")
                  }
                >
                  <div className="card-image">
                    <img
                      loading="lazy"
                      src={"/images/" + business.image + ".webp"}
                      alt=""
                    />
                  </div>
                  <div className="card-body">
                    <span className="eyebrow">{business.category}</span>
                    <h3>{business.name}</h3>
                    <p>{business.description}</p>
                    <span className="card-action">
                      {business.action}
                      <Chevron />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
function App() {
  const pages = {
    "/laces-n-heels/": LacesPage,
    "/remy-events/": EventsPage,
    "/wholesale-supply/": SupplyPage,
  };
  const Page = pages[pathname];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      {Page ? (
        <main id="main">
          <Page business={current} />
        </main>
      ) : pathname === "/" ? (
        <Home />
      ) : (
        <main id="main" className="wrap block">
          <h1>Page not found</h1>
          <a href="/">Return to Nyika</a>
        </main>
      )}
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
