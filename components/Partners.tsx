import Image from 'next/image';
import FadeUp from '@/components/FadeUp';

const partners = [
  // dùng 1 logo lặp lại minh hoạ (thay sau bằng logo thật)
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
  { src: '/images/grid_orbit.png', name: 'Partner' },
];

export default function Partners() {
  return (
    <FadeUp>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {partners.map((p, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center justify-center">
            <Image src={p.src} alt={p.name} width={140} height={60} className="opacity-80" />
          </div>
        ))}
      </div>
    </FadeUp>
  );
}
