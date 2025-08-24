import FadeUp from '@/components/FadeUp';

export default function TokenRoutingChart() {
  return (
    <FadeUp>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <svg viewBox="0 0 600 340" className="w-full h-[260px]">
          <rect x="0" y="0" width="600" height="340" fill="none" />
          {/* trục */}
          <line x1="60" y1="300" x2="560" y2="300" stroke="#6b7280" strokeWidth="1" />
          <line x1="60" y1="40" x2="60" y2="300" stroke="#6b7280" strokeWidth="1" />
          {/* nhãn */}
          <text x="300" y="330" textAnchor="middle" fill="#9ca3af" fontSize="12">Output token cost →</text>
          <text x="18" y="170" transform="rotate(-90 18,170)" fill="#9ca3af" fontSize="12">↑ Accuracy</text>

          {/* baseline (vàng) */}
          <polyline points="60,280 220,250 360,220 520,190" fill="none" stroke="#fbbf24" strokeWidth="2" />
          {/* routing oracle (xanh dương nổi) */}
          <circle cx="420" cy="100" r="6" fill="#60a5fa" />
          <text x="430" y="92" fill="#93c5fd" fontSize="12">Router Oracle</text>
          {/* vài điểm AL (đỏ) */}
          <circle cx="230" cy="240" r="5" fill="#f87171" />
          <circle cx="270" cy="220" r="5" fill="#f87171" />
          <circle cx="320" cy="200" r="5" fill="#f87171" />
        </svg>
        <p className="text-white/70 text-sm mt-2">
          Token-level routing pushes accuracy up while keeping cost low, by mixing models at the token granularity.
        </p>
      </div>
    </FadeUp>
  );
}