import FadeUp from '@/components/FadeUp';

type Props = {
  title: string;
  desc: string;
  icon?: React.ReactNode;
};
export default function FeatureCard({ title, desc, icon }: Props) {
  return (
    <FadeUp>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/[0.08] transition">
        <div className="mb-2 text-teal-300">{icon}</div>
        <h3 className="text-white font-semibold">{title}</h3>
        <p className="text-white/70 text-sm mt-2">{desc}</p>
      </div>
    </FadeUp>
  );
}
