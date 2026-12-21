import React, { lazy, Suspense, useState } from "react";
import Editorial from "./editorial.jsx";

const StoreMap = lazy(() => import("./store-map.jsx"));

function Intro({
  business,
  image = business.image,
  alt = business.alt,
  photoClass = "",
  headline = business.name,
  eyebrow = business.category,
  secondaryAction,
  children,
  href,
  action,
}) {
  return (
    <section className="hero page-hero">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{headline}</h1>
        <p>{children}</p>
        <div className="hero-actions">
          <a className="primary" href={href}>
            {action}
          </a>
          {secondaryAction}
        </div>
      </div>
      <img
        className={`page-photo ${photoClass}`.trim()}
        src={"/images/" + image + ".webp"}
        alt={alt}
      />
    </section>
  );
}

const categories = [
  [
    "Handbags",
    "Structured handbags, everyday totes and clutches for an evening out.",
    "handbags",
  ],
  ["Bags", "Crossbody styles and canvas totes for the daily carry.", "bags"],
  [
    "Ponchos",
    "An extra layer for cool mornings, workdays and weekends away.",
    "ponchos",
  ],
  ["Suitcases", "Travel pieces for packing up and heading out.", "suitcases"],
  ["Shoes", "Pairs for everyday wear and dressing for an occasion.", "shoes"],
];
const shop = "https://lacesnheels.co.ke";
// Centre of the Nairobi Plus Code PR7C+Q7M.
const storePin = { latitude: -1.2855375, longitude: 36.820671875 };
const directions = new URL("https://www.google.com/maps/dir/");
directions.search = new URLSearchParams({
  api: "1",
  destination: `${storePin.latitude},${storePin.longitude}`,
});
function StoreLocation() {
  return (
    <section
      className="wrap block"
      id="location"
      aria-labelledby="location-title"
    >
      <div className="store-location">
        <div className="store-location-details">
          <div>
            <div className="eyebrow">Laces N Heels</div>
            <h2 id="location-title">Visit us in Nairobi</h2>
          </div>
          <address>
            Muindi Mbingu St, Nairobi
            <br />
            PR7C+Q7M
          </address>
          <a className="primary" href={directions.href}>
            Get directions
          </a>
        </div>
        <Suspense fallback={<div className="store-map" aria-busy="true" />}>
          <StoreMap pin={storePin} />
        </Suspense>
      </div>
    </section>
  );
}

export function LacesPage({ business }) {
  const [colour, setColour] = useState("Black");
  return (
    <>
      <Intro
        business={business}
        image="laces-boutique"
        alt=""
        eyebrow="Laces N Heels · Nairobi"
        headline={
          <>
            Dressed
            <br />
            <em>for the</em>
            <br />
            occasion.
          </>
        }
        secondaryAction={
          <a className="hero-secondary" href="#location">
            Find us in Nairobi
          </a>
        }
        photoClass="laces-photo"
        href={shop}
        action="Visit the online store"
      >
        Handbags, footwear and travel pieces for the places you’re going.
      </Intro>
      <Editorial
        id="laces-intro"
        title={
          <>
            The pieces you <em>reach for.</em>
          </>
        }
        left="/images/fashion.webp"
        right="/images/laces-editorial.webp"
      >
        <p>
          A bag for the everyday, a heel for the evening, or a case for the next
          trip. Explore the Laces N Heels collection online or find us in
          central Nairobi.
        </p>
        <a className="location-link" href="#collection">
          Explore the collection
        </a>
      </Editorial>
      <section className="wrap block" id="collection">
        <div className="eyebrow">Laces N Heels</div>
        <h2>The collection</h2>
        <div className="collection-layout">
          <div className="bag-feature">
            <img
              loading="lazy"
              width="768"
              height="1024"
              src={"/images/bag-" + colour.toLowerCase() + ".webp"}
              alt={colour + " tote from the Laces N Heels catalogue"}
            />
            <div className="bag-caption">
              <h3>The tote</h3>
              <div role="group" aria-label="Tote colour">
                {["Black", "Brown"].map((c) => (
                  <button
                    key={c}
                    aria-pressed={c === colour}
                    onClick={() => setColour(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="categories">
            {categories.map(([name, desc, slug]) => (
              <a key={slug} href={shop + "/shop?category=" + slug}>
                <h3>{name}</h3>
                <p>{desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="guide">
        <div className="wrap guide-inner">
          <div className="eyebrow">Ordering &amp; collection</div>
          <h2>Found a piece you like?</h2>
          <p>
            Check the colour and availability with Laces N Heels on WhatsApp.
            The shop can confirm pickup timing or delivery options before you
            order.
          </p>
          <div className="action-row">
            <a className="primary" href={shop}>
              Visit the online store
            </a>
            <a className="text-link" href="https://wa.me/254700709002">
              Ask Laces N Heels
            </a>
          </div>
        </div>
      </section>
      <StoreLocation />
    </>
  );
}
function downloadText(filename, text) {
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
  ...props
}) {
  return (
    <label>
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        {...props}
      />
    </label>
  );
}
export function EventsPage({ business }) {
  const [saved, setSaved] = useState(false);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    downloadText(
      "remy-event-brief.txt",
      [
        "Remy Events | Event brief",
        "",
        ...Array.from(
          data,
          ([k, v]) => k + ": " + (String(v).trim() || "To confirm"),
        ),
      ].join("\n"),
    );
    setSaved(true);
  }
  return (
    <>
      <Intro business={business} href="#brief" action="Plan an event">
        Remy Events handles event logistics. Start with the occasion, the people
        attending and the time available to bring everything together.
      </Intro>
      <section className="wrap block worksheet" id="brief">
        <div>
          <div className="eyebrow">Event planning</div>
          <h2>Your event brief</h2>
          <p>
            Gather the practical details in one place. Include the earliest time
            the venue can open for setup and when the space needs to be cleared.
          </p>
          <p>Download a copy to share with your venue or event team.</p>
        </div>
        <form onSubmit={submit} onChange={() => setSaved(false)}>
          <Field
            required
            name="Occasion"
            label="What’s the occasion?"
            placeholder="e.g. Anniversary dinner"
          />
          <div className="two">
            <Field name="Date" label="Event date" type="date" />
            <Field
              name="Guests"
              label="Expected guests"
              type="number"
              min="1"
              step="1"
            />
          </div>
          <Field
            name="Venue"
            label="Venue or area"
            placeholder="Venue name or preferred location"
          />
          <label>
            Timing and setup notes
            <textarea
              name="Notes"
              rows="3"
              placeholder="Arrival time, access, setup or collection details"
            />
          </label>
          <button className="browse">Download event brief</button>
          <output aria-live="polite">
            {saved ? "Your event brief is ready to save." : ""}
          </output>
        </form>
      </section>
    </>
  );
}
export function SupplyPage({ business }) {
  const [saved, setSaved] = useState(false);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    downloadText(
      "nyika-supply-list.txt",
      [
        "Nyika | Wholesale enquiry",
        "",
        "Items, quantities and pack sizes",
        data.get("items"),
        "",
        "Required by: " + (data.get("date") || "To confirm"),
        "Location: " + (data.get("location") || "To confirm"),
      ].join("\n"),
    );
    setSaved(true);
  }
  return (
    <>
      <Intro business={business} href="#list" action="Prepare a supply list">
        Nyika wholesales and supplies everyday commodities. A clear list makes
        it easier to discuss quantities, pack sizes and when the goods are
        needed.
      </Intro>
      <section className="wrap block worksheet" id="list">
        <div>
          <div className="eyebrow">Wholesale enquiries</div>
          <h2>Build your supply list</h2>
          <p>
            Give each item its own line. Include the unit as well as the
            quantity so a request for ten individual items is easy to
            distinguish from ten cartons.
          </p>
          <p>Save the list to use when discussing availability and pricing.</p>
        </div>
        <form onSubmit={submit} onChange={() => setSaved(false)}>
          <label>
            Items, quantities and pack sizes
            <textarea
              required
              name="items"
              rows="5"
              placeholder={
                "e.g. Rice — 4 bags, 5 kg each\nSugar — 2 cartons, 12 packs per carton"
              }
            />
          </label>
          <Field type="date" name="date" label="When are the goods needed?" />
          <Field
            name="location"
            label="Collection or delivery area"
            placeholder="Town or area"
          />
          <button className="browse">Download supply list</button>
          <output aria-live="polite">
            {saved ? "Your supply list is ready to save." : ""}
          </output>
        </form>
      </section>
    </>
  );
}
