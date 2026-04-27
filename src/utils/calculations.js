import { digitalRootMeanings, scoreArchetypes } from './archetypes.js';
import { geneKeyInspiredThemes } from './geneKeyInspiredThemes.js';
import { getPlanetaryTone } from './planetaryTones.js';

const phi = 1.6180339887;

export const answerValues = {
  Ocean: 7, Mountain: 8, Forest: 6, Desert: 4, 'City at night': 9, Garden: 3, Temple: 11, 'Open road': 5,
  Truth: 7, Beauty: 6, Freedom: 5, Love: 6, Power: 8, Peace: 2, Mystery: 9, Creation: 3, Service: 4, Joy: 1,
  Clarity: 7, Warmth: 6, Energy: 5, Structure: 4, Ideas: 3, Depth: 9, Humor: 1, Calm: 2, Challenge: 8, Inspiration: 11,
  'To be seen': 1, 'To belong': 2, 'To be free': 5, 'To create': 3, 'To lead': 8, 'To understand': 7, 'To love deeply': 6, 'To transform': 9, 'To feel safe': 4, 'To live with meaning': 11,
  'Freedom vs Structure': 13, 'Belonging vs Independence': 14, 'Depth vs Lightness': 16, 'Creation vs Stability': 17, 'Control vs Trust': 19, 'Visibility vs Privacy': 21, 'Giving vs Receiving': 22, 'Intuition vs Logic': 23, 'Security vs Expansion': 24, 'Self-expression vs Acceptance': 25,
  Sun: 1, Moon: 2, Star: 3, Spiral: 8, Key: 7, Door: 5, Flame: 9, Tree: 6, Mirror: 11, Circle: 4, Sword: 10, Lotus: 12,
  'A new beginning': 1, 'A search for truth': 7, 'A transformation': 9, 'A return to myself': 4, 'A leap into the unknown': 5, 'A test of courage': 8, 'A season of healing': 6, 'A creative awakening': 3, 'A call to leadership': 10, 'A lesson in love': 2,
  Purpose: 7, 'Love & Relationships': 6, 'Work & Creation': 3, 'Money & Security': 8, 'Inner Growth': 9, Direction: 1, Confidence: 10, Belonging: 2, Transformation: 9, Freedom: 5,
};

export function calculateBirthNumber(birthDate) {
  return (birthDate || '').replace(/\D/g, '').split('').reduce((sum, digit) => sum + Number(digit), 0);
}

export function calculateNameNumber(name) {
  return (name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .reduce((sum, char) => sum + char.charCodeAt(0) - 64, 0);
}

export function digitalRoot(number) {
  let value = Math.abs(number);
  while (value > 9) value = String(value).split('').reduce((sum, digit) => sum + Number(digit), 0);
  return value || 0;
}

export function isPrime(number) {
  if (number < 2) return false;
  for (let i = 2; i <= Math.sqrt(number); i += 1) {
    if (number % i === 0) return false;
  }
  return true;
}

export function nearestPrime(number) {
  if (number <= 2) return 2;
  let lower = number;
  let upper = number;
  while (lower > 2 || upper < number + 1000) {
    if (lower >= 2 && isPrime(lower)) return lower;
    if (isPrime(upper)) return upper;
    lower -= 1;
    upper += 1;
  }
  return 2;
}

export function isFibonacci(number) {
  let a = 0;
  let b = 1;
  while (b < number) [a, b] = [b, a + b];
  return number === 0 || b === number;
}

export function calculateReading(form) {
  const birthNumber = calculateBirthNumber(form.birthDate);
  const nameNumber = calculateNameNumber(form.fullName);
  const intuitiveNumber = Object.values(form.answers).reduce((sum, answer) => sum + (answerValues[answer] || 0), answerValues[form.intention] || 0);
  const baseNumber = birthNumber + nameNumber;
  const goldenNumber = baseNumber + intuitiveNumber;
  const root = digitalRoot(goldenNumber);
  const ratio = birthNumber ? nameNumber / birthNumber : 0;
  const phiDistance = Math.abs(ratio - phi);
  const geneIndex = goldenNumber % 64 || 64;
  const archetypes = scoreArchetypes({ ...form.answers, intention: form.intention });
  const planetaryTone = getPlanetaryTone(form.birthDate, form.answers.tension);

  return {
    ...form,
    birthNumber,
    nameNumber,
    intuitiveNumber,
    baseNumber,
    goldenNumber,
    digitalRoot: root,
    digitalRootMeaning: digitalRootMeanings[root],
    isPrime: isPrime(goldenNumber),
    nearestPrime: nearestPrime(goldenNumber),
    phiRatio: ratio,
    phiDistance,
    phiResonance: phiDistance < 0.12,
    fibonacciResonance: isFibonacci(goldenNumber),
    archetypes,
    gene: geneKeyInspiredThemes[geneIndex - 1],
    planetaryTone,
  };
}

export function buildMarkdown(reading) {
  const display = reading.displayName || reading.fullName || 'Your';
  return `# Golden Number Compass for ${display}

Your Golden Number is ${reading.goldenNumber}.

This is a symbolic reflection, not a fixed identity or scientific claim.

## Number Signature
- Birth Number: ${reading.birthNumber}
- Name Number: ${reading.nameNumber}
- Intuitive Number: ${reading.intuitiveNumber}
- Digital Root: ${reading.digitalRoot} (${reading.digitalRootMeaning})
- Pattern: ${reading.isPrime ? 'Prime' : 'Composite'}
- Nearest Prime: ${reading.nearestPrime}
- Phi Distance: ${reading.phiDistance.toFixed(3)}
- Fibonacci: ${reading.fibonacciResonance ? 'Yes' : 'No'}

## Archetype Compass
${reading.archetypes.map((a) => `- ${a.name}: ${a.percentage}% — gift: ${a.gift}; watch: ${a.watch}`).join('\n')}

## Gene Key Inspired Reflection
Index ${reading.gene.index}: Shadow ${reading.gene.shadow}, Gift ${reading.gene.gift}, Higher Potential ${reading.gene.higherPotential}

## Vedic-Inspired Planetary Tone
${reading.planetaryTone.name}: ${reading.planetaryTone.meaning}

## North Star
${northStar(reading)}

## Mantra
${mantra(reading)}
`;
}

export function northStar(reading) {
  return `To live in a way that honors ${reading.digitalRootMeaning} so that ${reading.intention.toLowerCase()} becomes a lived direction rather than a distant idea.`;
}

export function mantra(reading) {
  const primary = reading.archetypes[0]?.name || 'Sage';
  return `I move as the ${primary}, with curiosity, warmth and grounded choice.`;
}
