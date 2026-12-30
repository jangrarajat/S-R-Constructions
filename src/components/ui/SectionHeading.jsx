export default function SectionHeading({ eyebrow, title, align = 'left', light = false }) {
  return (
    <div
      className={`max-w-5xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <p className="eyebrow mb-6" data-reveal>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-giant font-bold leading-[0.95] tracking-tightest ${
          light ? 'text-ink' : 'text-warmwhite'
        }`}
        data-reveal
      >
        {title}
      </h2>
    </div>
  );
}