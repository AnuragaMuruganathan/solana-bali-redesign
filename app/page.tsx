import Image from "next/image";
import Header from "@/components/Header";
import DayRetreats from "@/components/DayRetreats";

const retreats = [
  {
    name: "Thrive",
    type: "Detox retreat",
    description: "A personalized program to cleanse you from the inside out.",
    image: "/images/thrive.webp",
    alt: "A restorative body treatment beside the river at Solana",
  },
  {
    name: "Pause",
    type: "Rise above stress",
    description: "Rest deeply, reinvent your vitality, and return with clarity.",
    image: "/images/pause.webp",
    alt: "A guest resting in soft natural light",
  },
  {
    name: "Optimize",
    type: "Elevate your fitness",
    description: "Mindful movement and personal guidance to help you feel ready.",
    image: "/images/optimize.webp",
    alt: "A yoga practice inside Solana's bamboo shala",
  },
];

const principles = [
  {
    title: "Individual attention",
    text: "Intimate, small-group immersions with thoughtful personal guidance.",
    icon: <circle cx="24" cy="24" r="12" />,
  },
  {
    title: "Eco consciousness",
    text: "Sustainable bamboo architecture and a chemical-free environment.",
    icon: <path d="M10 34C10 16 24 9 39 10c0 17-8 29-24 29M15 34l18-18" />,
  },
  {
    title: "Optimal nutrition",
    text: "Fresh, organic plant-based cuisine crafted with love.",
    icon: <path d="M9 20h30c0 12-6 19-15 19S9 32 9 20ZM18 13c3-4 9-4 12 0M24 13V7" />,
  },
];

const gallery = [
  ["/images/gallery-5.webp", "Lush Balinese jungle"],
  ["/images/gallery-2.webp", "A traditional Balinese temple gate"],
  ["/images/gallery-7.webp", "Mount Batur beneath a starry sky"],
  ["/images/gallery-6.webp", "A Balinese cultural ceremony"],
  ["/images/gallery-4.webp", "Ulun Danu Beratan Temple"],
  ["/images/gallery-8.webp", "Bali's dramatic coastline"],
  ["/images/gallery-9.webp", "A waterfall in the Balinese forest"],
];

function SunArc() {
  return (
    <svg className="sun-arc" viewBox="0 0 120 60" aria-hidden="true">
      <path d="M10 52a50 50 0 0 1 100 0" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="section hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-logo">
              <Image src="/images/logo-big.png" alt="Solana" width={1461} height={276} priority />
            </h1>
            <p className="hero-subtitle">Luxury wellness retreats</p>
            <p className="hero-intro">Deep immersions for lasting change, surrounded by Bali’s lush nature.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#retreats">Explore retreats</a>
              <a className="text-link text-link-light" href="#about">Discover Solana</a>
            </div>
            <SunArc />
          </div>
          <div className="hero-image">
            <Image
              src="/images/hero.webp"
              alt="Solana's bamboo wellness pavilions glowing at dusk"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 58vw"
              style={{ objectFit: "cover", objectPosition: "54% center" }}
            />
          </div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="about-image">
            <Image
              src="/images/sanctuary.webp"
              alt="Solana's open bamboo shala overlooking the pool and valley"
              fill
              sizes="(max-width: 767px) 100vw, 55vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="about-content">
            <div className="about-copy">
              <h2 id="about-title">A hidden sanctuary in the heart of Bali</h2>
              <p>Rest, reconnect, and rediscover in a tranquil valley. Sunrise yoga, nourishing plant-based meals, and kindhearted care make Solana feel like home.</p>
              <blockquote>“Awareness is the doorway. Step through it.”</blockquote>
            </div>
            <div className="about-portrait">
              <Image
                src="/images/retreat.webp"
                alt="Solana guests and facilitators inside the bamboo shala"
                fill
                sizes="(max-width: 767px) 100vw, 40vw"
                style={{ objectFit: "cover", objectPosition: "center 42%" }}
              />
            </div>
          </div>
        </section>

        <section id="retreats" className="section retreats-section" aria-labelledby="retreats-title">
          <div className="section-heading retreats-heading">
            <h2 id="retreats-title">Transform yourself with ease</h2>
            <p>Personalized retreats with mindful practices, personal guidance, and flexible dates.</p>
          </div>
          <div className="retreat-grid">
            {retreats.map((retreat) => {
              const message = encodeURIComponent(`Hi Solana, I'd like to know more about the ${retreat.name} retreat.`);
              return (
                <article className="retreat-card" key={retreat.name}>
                  <div className="retreat-image">
                    <Image
                      src={retreat.image}
                      alt={retreat.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      style={{ objectFit: "cover", objectPosition: retreat.name === "Optimize" ? "center 85%" : "center" }}
                    />
                  </div>
                  <div className="retreat-copy">
                    <h3>{retreat.name}</h3>
                    <h4>{retreat.type}</h4>
                    <p>{retreat.description}</p>
                    <div>
                      <small>Personalized, flexible dates</small>
                      <a href={`https://wa.me/6281916035353?text=${message}`} target="_blank" rel="noreferrer">Enquire</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience" className="section unique-section" aria-labelledby="unique-title">
          <div className="unique-heading">
            <h2 id="unique-title">What makes Solana unique?</h2>
            <p>Wellness shaped by nature, intention, and genuine human care.</p>
          </div>
          <div className="unique-art">
            <Image
              src="/images/unique.webp"
              alt="An original architectural sketch of Solana's bamboo retreat"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className="principles-grid">
            {principles.map((principle) => (
              <article key={principle.title}>
                <svg viewBox="0 0 48 48" aria-hidden="true">{principle.icon}</svg>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="day-retreats" className="section day-section" aria-labelledby="day-title">
          <div className="section-heading day-heading">
            <h2 id="day-title">Escape to Solana for a day</h2>
            <p>Choose a restorative rhythm that suits your time and needs.</p>
          </div>
          <DayRetreats />
        </section>

        <section id="gallery" className="section gallery-section" aria-labelledby="gallery-title">
          <div className="gallery-grid">
            <div className="gallery-heading">
              <h2 id="gallery-title">Solana and Bali</h2>
              <p>Nature, ritual, movement, and community.</p>
              <a className="text-link text-link-light" href="https://www.instagram.com/solana.bali/" target="_blank" rel="noreferrer">Follow @solana.bali</a>
            </div>
            {gallery.map(([src, alt]) => (
              <div className="gallery-item" key={src}>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 767px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="contact-title-wrap">
            <SunArc />
            <h2 id="contact-title">Be part of the Solana family</h2>
            <p>Retreat news, wellness insights, and sacred offerings.</p>
          </div>
          <div className="contact-photo">
            <Image
              src="/images/retreat.webp"
              alt="The Solana community gathered in the bamboo shala"
              fill
              sizes="(max-width: 1023px) 100vw, 25vw"
              style={{ objectFit: "cover", objectPosition: "center 42%" }}
            />
          </div>
          <div className="contact-details">
            <h3>Start a conversation</h3>
            <p>Tell us what you need. We’ll help you find the right experience.</p>
            <div className="contact-actions">
              <a className="button button-gold" href="https://wa.me/6281916035353?text=Hi%20Solana%2C%20I%27d%20love%20to%20join%20the%20Solana%20family%20and%20hear%20about%20upcoming%20retreats." target="_blank" rel="noreferrer">Connect on WhatsApp</a>
              <a className="text-link text-link-light" href="mailto:hello@solanabali.com">hello@solanabali.com</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="footer-logo" href="#home" aria-label="Back to Solana home">
          <Image src="/images/logo-menu.png" alt="Solana" width={317} height={60} />
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#retreats">Retreats</a>
          <a href="#day-retreats">Day retreats</a>
          <a href="#gallery">Gallery</a>
          <a href="https://maps.app.goo.gl/YyWgMp1oFEyJhfVv6" target="_blank" rel="noreferrer">Find us</a>
        </nav>
        <div className="footer-meta">
          <p>© 2026 Solana Bali. All rights reserved.</p>
          <a href="tel:+6281916035353">+62 819 1603 5353</a>
        </div>
      </footer>
    </>
  );
}
