"use client";

import Image from "next/image";
import { useState } from "react";

const experiences = [
  {
    name: "Day retreat",
    image: "/images/day-retreat.webp",
    alt: "Solana's bamboo yoga shala and jungle valley",
    description: "A gentle day of movement, nourishment, and restorative heat and cold.",
    inclusions: ["7 AM morning yoga", "Sauna & cold plunge", "Swimming pool", "Fresh coconut", "Plant-based brunch", "Towel"],
  },
  {
    name: "Private day retreat",
    image: "/images/day-friends.webp",
    alt: "A Solana retreat group gathered beside the pool",
    description: "A private wellness rhythm shaped around you, with space to slow down fully.",
    inclusions: ["Private yoga session", "Sauna & cold plunge", "Nourishing meal", "Swimming pool", "Fresh coconut", "Towel"],
  },
  {
    name: "Restorative evening",
    image: "/images/hero.webp",
    alt: "Solana's bamboo pavilions at dusk",
    description: "An unhurried evening of yin yoga, sound healing, and a healthy dinner.",
    inclusions: ["Yin yoga session", "Sound healing", "Healthy dinner", "Jungle-view sauna", "Cold plunge", "Pool access"],
  },
];

export default function DayRetreats() {
  const [active, setActive] = useState(0);
  const experience = experiences[active];
  const message = encodeURIComponent(`Hi Solana, I'm interested in the ${experience.name}. Please share availability.`);

  return (
    <div className="day-layout">
      <div className="day-image" key={experience.image}>
        <Image
          src={experience.image}
          alt={experience.alt}
          fill
          sizes="(max-width: 767px) 100vw, 48vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="day-content">
        <div className="day-tabs" role="tablist" aria-label="Day retreat experiences">
          {experiences.map((item, index) => (
            <button
              key={item.name}
              id={`day-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="day-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const direction = event.key === "ArrowRight" ? 1 : -1;
                  const next = (active + direction + experiences.length) % experiences.length;
                  setActive(next);
                  document.getElementById(`day-tab-${next}`)?.focus();
                }
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div
          id="day-panel"
          className="day-panel"
          role="tabpanel"
          aria-labelledby={`day-tab-${active}`}
          key={experience.name}
        >
          <p className="day-description">{experience.description}</p>
          <ul>
            {experience.inclusions.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="day-actions">
          <a className="button button-dark" href={`https://wa.me/6281916035353?text=${message}`} target="_blank" rel="noreferrer">
            Register interest
          </a>
          <p>Experiences will be available again soon.</p>
        </div>
      </div>
    </div>
  );
}
