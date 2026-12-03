"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Retreats", "#retreats"],
  ["Day retreats", "#day-retreats"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => desktop.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const pageRegions = [document.querySelector("main"), document.querySelector("footer")];
    document.body.style.overflow = "hidden";
    pageRegions.forEach((region) => region?.setAttribute("inert", ""));
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });

    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable: HTMLElement[] = [];
      if (toggleRef.current) focusable.push(toggleRef.current);
      menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => focusable.push(link));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", handleKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      pageRegions.forEach((region) => region?.removeAttribute("inert"));
      window.removeEventListener("keydown", handleKeys);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const navigateFromMenu = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    window.history.pushState(null, "", href);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, top);
        requestAnimationFrame(() => {
          root.style.scrollBehavior = previousBehavior;
        });
      });
    });
  };

  return (
    <header className="site-header">
      <a className="header-logo" href="#home" aria-label="Solana Bali home" onClick={() => setOpen(false)}>
        <Image src="/images/logo-menu.png" alt="Solana" width={317} height={60} priority />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <a
        className="header-cta"
        href="https://wa.me/6281916035353?text=Hi%20Solana%2C%20I%27d%20love%20to%20learn%20more%20about%20your%20retreats."
        target="_blank"
        rel="noreferrer"
      >
        Plan your retreat
      </a>
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      {open && (
        <nav ref={menuRef} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={(event) => navigateFromMenu(event, href)}>{label}</a>
          ))}
          <a
            className="mobile-cta"
            href="https://wa.me/6281916035353?text=Hi%20Solana%2C%20I%27d%20love%20to%20learn%20more%20about%20your%20retreats."
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Plan your retreat
          </a>
        </nav>
      )}
    </header>
  );
}
