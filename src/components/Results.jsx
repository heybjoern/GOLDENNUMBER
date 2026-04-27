import { Copy, Download, Printer, RotateCcw, Sparkle } from 'lucide-react';
import CompassModel from './CompassModel';
import { buildMarkdown, mantra, northStar } from '../utils/calculations';

export default function Results({ reading, onReset }) {
  const name = reading.displayName || reading.fullName.split(' ')[0] || 'friend';
  const coreReading = [
    `Your Golden Number is ${reading.goldenNumber}, with a digital root of ${reading.digitalRoot}, which can be read as ${reading.digitalRootMeaning}.`,
    `Because this number is ${reading.isPrime ? 'prime' : 'composite'}, the pattern symbolically suggests ${reading.isPrime ? 'a concentrated, self-defining current' : 'a layered nature that grows through relationship, parts and practice'}.`,
    `${reading.phiResonance ? 'There is a Phi resonance in the name-to-birth ratio, so one possible reflection is that proportion and timing matter strongly in your path.' : 'The Phi distance is part of the reading as a useful mirror: beauty may arrive through adjustment rather than perfect proportion.'}`,
    `${reading.fibonacciResonance ? 'The Fibonacci connection adds a spiral quality, pointing toward organic growth through repeated small movements.' : 'Without a direct Fibonacci hit, the compass points less toward predictable spirals and more toward chosen pattern-making.'}`,
    `With ${reading.intention.toLowerCase()} as the intention and ${reading.archetypes[0].name} as the primary archetype, your pattern points toward ${reading.archetypes[0].gift}.`,
    `This is a mirror for reflection, not a fixed identity; the invitation is to test what feels alive, useful and honest in your own experience.`,
  ].join(' ');

  function downloadMarkdown() {
    const blob = new Blob([buildMarkdown(reading)], { type: 'text/markdown' });
    downloadBlob(blob, 'golden-number-compass.md');
  }

  function downloadHtml() {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Golden Number Compass</title><style>body{font-family:Georgia,serif;background:#fff8ec;color:#17120c;line-height:1.6;padding:40px;max-width:850px;margin:auto}h1,h2{color:#8a5a12}.note{font-family:Arial,sans-serif;color:#6f6253}</style></head><body><h1>Golden Number Compass</h1><p class="note">Symbolic reflection, not a fixed identity.</p>${document.querySelector('#printable-reading')?.innerHTML || ''}</body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    downloadBlob(blob, 'golden-number-compass-printable.html');
  }

  async function copyReading() {
    await navigator.clipboard.writeText(buildMarkdown(reading));
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <button onClick={onReset} className="ghost-button"><RotateCcw size={18} /> New reading</button>
        <div className="flex flex-wrap gap-3">
          <button onClick={copyReading} className="ghost-button"><Copy size={18} /> Copy Reading</button>
          <button onClick={downloadMarkdown} className="ghost-button"><Download size={18} /> Download Markdown</button>
          <button onClick={downloadHtml} className="ghost-button"><Download size={18} /> Download Printable HTML</button>
          <button onClick={() => window.print()} className="primary-button"><Printer size={18} /> Print / Save as PDF</button>
        </div>
      </div>

      <div id="printable-reading">
        <header className="rounded-lg border border-gold/20 bg-ink/85 p-6 text-center shadow-glow sm:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Golden Number Compass</p>
          <h1 className="mt-4 font-display text-7xl text-paper sm:text-9xl">{reading.goldenNumber}</h1>
          <p className="mt-4 text-xl text-gold">Your Golden Number is {reading.goldenNumber}, {name}.</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-smoke">This is a mirror for reflection, not a fixed identity. The language below symbolically suggests patterns to explore, not certainties to obey.</p>
        </header>

        <section className="result-section">
          <div className="section-heading"><Sparkle size={22} /><h2>Number Signature</h2></div>
          <div className="signature-grid">
            <Metric label="Birth Number" value={reading.birthNumber} />
            <Metric label="Name Number" value={reading.nameNumber} />
            <Metric label="Intuitive Number" value={reading.intuitiveNumber} />
            <Metric label="Digital Root" value={reading.digitalRoot} />
            <Metric label="Pattern" value={reading.isPrime ? 'Prime' : 'Composite'} />
            <Metric label="Nearest Prime" value={reading.nearestPrime} />
            <Metric label="Phi Distance" value={reading.phiDistance.toFixed(3)} />
            <Metric label="Fibonacci" value={reading.fibonacciResonance ? 'Connected' : 'No direct hit'} />
          </div>
        </section>

        <section className="result-section">
          <h2 className="result-title">Core Reading</h2>
          <p className="reading-copy">{coreReading}</p>
        </section>

        <section className="result-section">
          <h2 className="result-title">Archetype Compass</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {reading.archetypes.map((archetype, index) => (
              <article className="reading-card" key={archetype.name}>
                <p className="text-sm text-gold">{['Primary', 'Secondary', 'Accent'][index]} • {archetype.percentage}%</p>
                <h3 className="mt-2 font-display text-2xl text-paper">{archetype.name}</h3>
                <p><strong>Core motivation:</strong> {archetype.motivation}</p>
                <p><strong>Gift:</strong> {archetype.gift}</p>
                <p><strong>Shadow:</strong> {archetype.shadow}</p>
                <p><strong>How it shows up:</strong> This pattern can bring {archetype.gift} into ordinary decisions, relationships and creative work.</p>
                <p><strong>What to watch:</strong> {archetype.watch}.</p>
              </article>
            ))}
          </div>
        </section>

        <TwoColumn
          leftTitle="Golden Tension"
          leftText={`${reading.answers.tension} matters because it shows where two intelligent needs are asking to be integrated. One possible reflection is that this tension is not a flaw; it asks you to build a wider inner room. When worked consciously, it can become a source of growth, timing and self-respect.`}
          rightTitle="Symbolic Landscape"
          rightText={`${reading.answers.landscape} mirrors the atmosphere of your current inner world. Symbolically, this landscape suggests the kind of terrain your clarity wants to move through now.`}
        />

        <TwoColumn
          leftTitle="Symbolic Object / Sign"
          leftText={`${reading.answers.symbol} represents a compass marker in this reading. It can be read as a simple visual reminder of the quality you are learning to carry with more choice.`}
          rightTitle="Gene Key Inspired Reflection"
          rightText={`Index ${reading.gene.index}: Shadow ${reading.gene.shadow}, Gift ${reading.gene.gift}, Higher Potential ${reading.gene.higherPotential}. Reflection question: ${reading.gene.question}`}
        />

        <section className="result-section">
          <h2 className="result-title">Vedic-Inspired Planetary Tone</h2>
          <div className="reading-card">
            <h3 className="font-display text-2xl text-paper">{reading.planetaryTone.name}</h3>
            <p><strong>Meaning:</strong> {reading.planetaryTone.meaning}</p>
            <p><strong>Strength:</strong> {reading.planetaryTone.strength}</p>
            <p><strong>Challenge:</strong> {reading.planetaryTone.challenge}</p>
            <p><strong>Practice:</strong> {reading.planetaryTone.practice}.</p>
            <p className="mt-4 text-sm text-smoke">A full Vedic chart requires exact birth time, place and astronomical calculation. This prototype uses a symbolic planetary layer only.</p>
          </div>
        </section>

        <TwoColumn leftTitle="North Star" leftText={northStar(reading)} rightTitle="Personal Mantra" rightText={mantra(reading)} />
        <CompassModel reading={reading} />

        <section className="result-section">
          <h2 className="result-title">Reflection Questions</h2>
          <ol className="grid gap-3 md:grid-cols-2">
            {reflectionQuestions(reading).map((question) => <li className="question-card" key={question}>{question}</li>)}
          </ol>
        </section>
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return <div className="metric"><p>{label}</p><strong>{value}</strong></div>;
}

function TwoColumn({ leftTitle, leftText, rightTitle, rightText }) {
  return (
    <section className="result-section grid gap-4 md:grid-cols-2">
      <article className="reading-card"><h2 className="result-title">{leftTitle}</h2><p>{leftText}</p></article>
      <article className="reading-card"><h2 className="result-title">{rightTitle}</h2><p>{rightText}</p></article>
    </section>
  );
}

function reflectionQuestions(reading) {
  return [
    `Purpose: What would ${reading.intention.toLowerCase()} look like if it were simpler than you expected?`,
    'Relationship: Where are you being invited to stay connected without abandoning your own center?',
    `Creation: What wants to be made through your ${reading.archetypes[0].name} gift this month?`,
    `Shadow: How does ${reading.gene.shadow.toLowerCase()} try to protect you?`,
    'Next step: What is the smallest action that would make the compass feel real today?',
    'Body / intuition: Where do you feel a yes, a no, or a not-yet?',
    'Integration: What part of this reading feels useful enough to test in ordinary life?',
  ];
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
