"use client";

import Image from "next/image";
import { useState } from "react";

const testimonials = [
  { name: "Alex Morgan", role: "Operations Lead", photo: "/testimonial-alex.webp", quote: "We wanted one place to track incoming requests. Now our team can assign work and see what’s still open at a glance." },
  { name: "Sam Rivera", role: "Product Manager", photo: "/testimonial-sam.webp", quote: "The prototype helped us spot where customers got stuck before we committed to building the full app." },
  { name: "Jordan Lee", role: "Customer Support Lead", photo: "/testimonial-jordan.webp", quote: "The assistant pulls together the context for each request so our team can review it and decide what happens next." },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = testimonials.length;

  function move(direction: number) {
    setActiveIndex((index) => (index + direction + count) % count);
  }

  return (
    <section id="testimonials" className="wrap section testimonials" aria-labelledby="testimonials-title">
      <div>
        <h2 id="testimonials-title">Testimonials.</h2>
      </div>
      <div className="testimonial-panel" aria-roledescription="carousel" role="group" aria-label="Sample testimonials">
        <div className="testimonial-slides" aria-live="polite">
          {testimonials.map(({ name, role, photo, quote }, index) => (
            <figure className={index === activeIndex ? "is-active" : ""} key={name} aria-hidden={index !== activeIndex}>
              <figcaption className="testimonial-person">
                <Image className="testimonial-avatar" src={photo} width={72} height={72} alt="" unoptimized />
                <strong>{name}</strong>
                <span>{role}</span>
              </figcaption>
              <blockquote>“{quote}”</blockquote>
            </figure>
          ))}
        </div>
        <div className="testimonial-controls">
          <span className="label">{activeIndex + 1} / {count}</span>
          <div>
            <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
