import React from "react";

export default function Editorial({ title, children, left, right, id }) {
  return (
    <section className="wrap editorial" aria-labelledby={id}>
      <img
        className="editorial-photo editorial-photo-left"
        src={left}
        alt=""
        loading="lazy"
      />
      <div className="editorial-copy">
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      <img
        className="editorial-photo editorial-photo-right"
        src={right}
        alt=""
        loading="lazy"
      />
    </section>
  );
}
