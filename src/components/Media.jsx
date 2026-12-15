// Shows your photo or video. If no file is set, it shows a soft "coming soon" placeholder.
const gradients = [
  "from-bronze to-bronze-dark",
  "from-[#c79a64] to-[#8c6232]",
  "from-[#9a7b5a] to-[#4a3b2c]",
  "from-[#a8865a] to-[#5a4630]",
  "from-[#bf9163] to-[#6e5030]",
];

export default function Media({ src, label, icon = "📷", variant = 0, quiet = false, soon = "Photo coming soon", video = false, poster }) {
  if (src && video)
    return <video className="h-full w-full object-cover" src={src} poster={poster || undefined} controls playsInline preload="metadata" />;
  if (src) return <img className="h-full w-full object-cover" src={src} alt={label} loading="lazy" />;

  const bg = `bg-gradient-to-br ${gradients[variant % gradients.length]}`;
  if (quiet) return <div aria-hidden="true" className={`h-full w-full ${bg}`} />;
  return (
    <div role="img" aria-label={`${label} coming soon`} className={`relative grid h-full min-h-36 w-full place-items-center p-3 text-center text-white ${bg}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,.28),transparent_50%)]" />
      <div className="relative">
        <span className="block text-3xl">{icon}</span>
        <b className="mt-1 block font-display text-xl font-semibold">{label}</b>
        <small className="text-sm opacity-80">{soon}</small>
      </div>
    </div>
  );
}
