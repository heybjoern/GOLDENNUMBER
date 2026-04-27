import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin, UserRound } from 'lucide-react';

const intentions = ['Purpose', 'Love & Relationships', 'Work & Creation', 'Money & Security', 'Inner Growth', 'Direction', 'Confidence', 'Belonging', 'Transformation', 'Freedom'];

const questions = [
  { key: 'landscape', prompt: 'Which landscape feels most like your inner world right now?', options: ['Ocean', 'Mountain', 'Forest', 'Desert', 'City at night', 'Garden', 'Temple', 'Open road'] },
  { key: 'drawnTo', prompt: 'What are you most drawn to?', options: ['Truth', 'Beauty', 'Freedom', 'Love', 'Power', 'Peace', 'Mystery', 'Creation', 'Service', 'Joy'] },
  { key: 'roomGift', prompt: 'What do you often bring into a room?', options: ['Clarity', 'Warmth', 'Energy', 'Structure', 'Ideas', 'Depth', 'Humor', 'Calm', 'Challenge', 'Inspiration'] },
  { key: 'longing', prompt: 'What do you secretly long for?', options: ['To be seen', 'To belong', 'To be free', 'To create', 'To lead', 'To understand', 'To love deeply', 'To transform', 'To feel safe', 'To live with meaning'] },
  { key: 'tension', prompt: 'What is your current life tension?', options: ['Freedom vs Structure', 'Belonging vs Independence', 'Depth vs Lightness', 'Creation vs Stability', 'Control vs Trust', 'Visibility vs Privacy', 'Giving vs Receiving', 'Intuition vs Logic', 'Security vs Expansion', 'Self-expression vs Acceptance'] },
  { key: 'symbol', prompt: 'Which symbol attracts you most?', options: ['Sun', 'Moon', 'Star', 'Spiral', 'Key', 'Door', 'Flame', 'Tree', 'Mirror', 'Circle', 'Sword', 'Lotus'] },
  { key: 'story', prompt: 'What kind of story are you living right now?', options: ['A new beginning', 'A search for truth', 'A transformation', 'A return to myself', 'A leap into the unknown', 'A test of courage', 'A season of healing', 'A creative awakening', 'A call to leadership', 'A lesson in love'] },
];

export default function InputFlow({ initialForm, onSubmit }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const totalSteps = 2 + questions.length;

  const canContinue = useMemo(() => {
    if (step === 0) return form.fullName.trim() && form.birthDate;
    if (step === 1) return form.intention;
    return form.answers[questions[step - 2]?.key];
  }, [form, step]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function answer(key, value) {
    setForm((current) => ({ ...current, answers: { ...current.answers, [key]: value } }));
  }

  function next() {
    if (step === totalSteps - 1) onSubmit(form);
    else setStep((current) => current + 1);
  }

  return (
    <section className="mx-auto min-h-screen max-w-4xl px-5 py-8 sm:py-12">
      <div className="mb-8">
        <p className="text-sm text-gold">Step {step + 1} of {totalSteps}</p>
        <div className="mt-3 h-2 rounded-full bg-paper/10">
          <div className="h-2 rounded-full bg-gold transition-all" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
        </div>
      </div>

      <div className="rounded-lg border border-gold/20 bg-ink/82 p-5 shadow-glow backdrop-blur sm:p-8">
        {step === 0 && (
          <div>
            <h2 className="font-display text-3xl text-paper">Begin with the pattern</h2>
            <p className="mt-3 text-sm leading-6 text-smoke">Full Vedic chart calculation is planned for a later version. This prototype uses birth date only for symbolic calendar-based interpretation.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Label icon={<UserRound size={18} />} label="Full name" required>
                <input value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="input" placeholder="Ada Lovelace" />
              </Label>
              <Label icon={<UserRound size={18} />} label="Display name">
                <input value={form.displayName} onChange={(e) => update('displayName', e.target.value)} className="input" placeholder="Ada" />
              </Label>
              <Label icon={<Calendar size={18} />} label="Birth date" required>
                <input type="date" value={form.birthDate} onChange={(e) => update('birthDate', e.target.value)} className="input" />
              </Label>
              <Label icon={<Calendar size={18} />} label="Birth time">
                <input type="time" value={form.birthTime} onChange={(e) => update('birthTime', e.target.value)} className="input" />
              </Label>
              <Label icon={<MapPin size={18} />} label="Birth place">
                <input value={form.birthPlace} onChange={(e) => update('birthPlace', e.target.value)} className="input" placeholder="City, country" />
              </Label>
            </div>
          </div>
        )}

        {step === 1 && (
          <ChoiceStep title="What are you currently seeking clarity around?" options={intentions} value={form.intention} onPick={(value) => update('intention', value)} />
        )}

        {step > 1 && (
          <ChoiceStep
            title={questions[step - 2].prompt}
            options={questions[step - 2].options}
            value={form.answers[questions[step - 2].key]}
            onPick={(value) => answer(questions[step - 2].key, value)}
          />
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button disabled={step === 0} onClick={() => setStep((current) => current - 1)} className="ghost-button">
            <ArrowLeft size={18} /> Back
          </button>
          <button disabled={!canContinue} onClick={next} className="primary-button">
            {step === totalSteps - 1 ? 'Reveal my compass' : 'Continue'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Label({ icon, label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm text-gold">{icon}{label}{required && <span className="text-paper">*</span>}</span>
      {children}
    </label>
  );
}

function ChoiceStep({ title, options, value, onPick }) {
  return (
    <div>
      <h2 className="font-display text-3xl text-paper">{title}</h2>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button key={option} onClick={() => onPick(option)} className={`choice ${value === option ? 'choice-active' : ''}`}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
