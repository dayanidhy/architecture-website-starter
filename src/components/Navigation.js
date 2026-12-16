"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function Wordmark({ logo }) {
  return <a className="wordmark" href="#top">{logo.text}</a>;
}

export function NavLinks({ links, onNavigate }) {
  return links.map(({ label, href }) => (
    <a key={href} className="nav-link inline-flex items-center gap-1" href={href} onClick={onNavigate}>
      {label}
      {href === "#contact" && <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden />}
    </a>
  ));
}

export default function Header({ logo, navigation }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const close = () => setOpen(false);

  return (
    <header className="frame relative z-10" id="top"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          close();
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}>
      <div className="masthead flex items-center justify-between">
        <Wordmark logo={logo} />
        <button type="button" className="grid size-11 place-items-center md:hidden -mr-2"
          aria-label={open ? "Close menu" : "Open menu"} aria-controls="navigation"
          aria-expanded={open} onClick={() => setOpen(!open)} ref={toggle}>
          {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
        </button>
        <nav id="navigation" aria-label="Main" className={'primary-nav md:flex ' + (open ? 'flex' : 'hidden')}>
          <NavLinks links={navigation} onNavigate={close} />
        </nav>
      </div>
    </header>
  );
}
