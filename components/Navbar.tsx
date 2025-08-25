'use client';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[var(--bg)]/70 backdrop-blur">
      <div className="container-grid flex items-center justify-between py-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 no-underline">
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--teal)]" />
          <span className="heading text-xl font-black tracking-[-0.02em]">GRID</span>
        </a>

        {/* Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#how" className="navlink">How it works</a>
          <a href="#economy" className="navlink">Economy</a>
          <a href="#ecosystem" className="navlink">Ecosystem</a>
          <a href="#faq" className="navlink">FAQ</a>

          <a
            href="https://chat.sentient.xyz/login?fromGrid"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary ml-2"
          >
            Access the GRID
          </a>
        </nav>
      </div>
    </header>
  );
}
