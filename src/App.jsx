import { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import InputFlow from './components/InputFlow';
import Results from './components/Results';
import { calculateReading } from './utils/calculations';

const initialForm = {
  fullName: '',
  displayName: '',
  birthDate: '',
  birthTime: '',
  birthPlace: '',
  intention: '',
  answers: {},
};

/*
Future product version could include a backend, email delivery, Stripe payment,
real PDF generation, real Vedic chart calculation, official Gene Keys calculation
if legally and technically appropriate, and saved user readings.
*/

export default function App() {
  const [started, setStarted] = useState(false);
  const [reading, setReading] = useState(null);

  function handleSubmit(form) {
    setReading(calculateReading(form));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function reset() {
    setReading(null);
    setStarted(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-midnight text-ivory">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(231,189,99,0.22),transparent_34%),linear-gradient(135deg,#090806_0%,#17120c_58%,#090806_100%)]" />
      <div className="fixed inset-0 -z-10 opacity-25 star-field" />

      {!started && !reading && (
        <section className="mx-auto grid min-h-screen max-w-6xl place-items-center px-5 py-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-sm text-gold">
                <Sparkles size={16} /> Symbolic reflection tool
              </div>
              <h1 className="font-display text-5xl leading-tight text-paper sm:text-7xl">Golden Number Compass</h1>
              <p className="mt-5 max-w-2xl text-xl text-gold">Your personal pattern, translated into number, symbol and story.</p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-ivory/78">
                This tool creates a symbolic compass from your name, birth date and intuitive answers. It blends numerology,
                mathematics, archetype storytelling and ancient symbolic systems into a playful personal reading.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-smoke">
                Your Golden Number is not a fixed destiny. It is a symbolic compass built from numbers, patterns, archetypes
                and intuitive reflection.
              </p>
              <button className="mt-8 rounded-full bg-gold px-7 py-4 font-semibold text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-paper" onClick={() => setStarted(true)}>
                Find my Golden Number
              </button>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-4 rounded-full border border-gold/30" />
              <div className="absolute inset-14 rounded-full border border-gold/20" />
              <div className="absolute inset-0 grid place-items-center rounded-full bg-ink/70 shadow-glow backdrop-blur">
                <Compass className="h-36 w-36 text-gold" strokeWidth={1} />
              </div>
              <span className="absolute left-1/2 top-1 -translate-x-1/2 text-xs tracking-[0.6em] text-gold">N</span>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs tracking-[0.6em] text-gold">S</span>
              <span className="absolute right-1 top-1/2 -translate-y-1/2 text-xs tracking-[0.6em] text-gold">E</span>
              <span className="absolute left-1 top-1/2 -translate-y-1/2 text-xs tracking-[0.6em] text-gold">W</span>
            </div>
          </div>
        </section>
      )}

      {started && !reading && <InputFlow initialForm={initialForm} onSubmit={handleSubmit} />}
      {reading && <Results reading={reading} onReset={reset} />}
    </main>
  );
}
