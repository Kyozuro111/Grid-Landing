'use client';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0f16]/70 backdrop-blur supports-[backdrop-filter]:bg-[#0b0f16]/50">
      <div className="container-grid flex items-center justify-between py-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 font-black tracking-tight text-white">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--teal)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--teal)]" />
          </span>
          GRID
        </a>

        {/* Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {[
            ['How it works', '#how'],
            ['Economy', '#economy'],
            ['Ecosystem', '#ecosystem'],
            ['FAQ', '#faq'],
          ].map(([label, href]) => (
            <a key={label} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        {/* Primary CTA */}
        <a
          href="https://chat.sentient.xyz/login?fromGrid"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Access the GRID
        </a>
      </div>
    </header>
  );
}
