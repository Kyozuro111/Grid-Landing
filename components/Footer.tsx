export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-white/60">
        <p>© {new Date().getFullYear()} Sentient — GRID Landing (community build).</p>
      </div>
    </footer>
  );
}
