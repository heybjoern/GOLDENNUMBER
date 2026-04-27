import { Compass } from 'lucide-react';

export default function CompassModel({ reading }) {
  const primary = reading.archetypes[0];
  const secondary = reading.archetypes[1];
  const accent = reading.archetypes[2];
  const directions = [
    { label: 'North', title: 'Direction / Purpose', text: `${reading.intention} becomes clearer through ${reading.digitalRootMeaning}.` },
    { label: 'East', title: 'Expression / Creation', text: `${primary?.name || 'Sage'} energy asks to become visible through ${primary?.gift || 'clear action'}.` },
    { label: 'South', title: 'Heart / Connection', text: `${secondary?.name || 'Lover'} reminds you that meaning must be felt, not only understood.` },
    { label: 'West', title: 'Shadow / Integration', text: `${accent?.shadow || 'old protection'} can be read as a doorway into choice.` },
  ];

  return (
    <section className="result-section">
      <div className="section-heading">
        <Compass size={22} />
        <h2>Golden Compass Model</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {directions.map((direction) => (
          <article className="direction-card" key={direction.label}>
            <p className="text-sm uppercase tracking-[0.28em] text-gold">{direction.label}</p>
            <h3 className="mt-3 font-display text-xl text-paper">{direction.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ivory/76">{direction.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
