export const planetaryTones = {
  Sun: {
    meaning: 'soul direction, vitality and clean leadership',
    strength: 'you can become a warm organizing center when you stop performing certainty',
    challenge: 'seeking recognition before the work has found its true rhythm',
    practice: 'name one thing you are willing to stand for this week',
  },
  Moon: {
    meaning: 'emotional world, belonging and intuition',
    strength: 'you sense subtle shifts and can make people feel remembered',
    challenge: 'letting moods decide what your deeper self already knows',
    practice: 'track what feels nourishing before making a major choice',
  },
  Mars: {
    meaning: 'courage, action and protection',
    strength: 'you can cut through hesitation and move energy into life',
    challenge: 'pushing when a cleaner boundary would do more',
    practice: 'take one direct action that protects your attention',
  },
  Mercury: {
    meaning: 'thought, communication and learning',
    strength: 'you can translate complexity into usable insight',
    challenge: 'staying in analysis when the next step is simple',
    practice: 'say the true sentence in the simplest possible words',
  },
  Jupiter: {
    meaning: 'wisdom, growth and meaning',
    strength: 'you can widen the frame and restore faith in the path',
    challenge: 'turning possibility into too many open doors',
    practice: 'choose the expansion that also creates integrity',
  },
  Venus: {
    meaning: 'beauty, love and attraction',
    strength: 'you know how to make life feel worth inhabiting',
    challenge: 'choosing harmony at the expense of honest desire',
    practice: 'let one beautiful choice also be a truthful one',
  },
  Saturn: {
    meaning: 'structure, discipline and karmic responsibility',
    strength: 'you can build what lasts because you respect limits',
    challenge: 'mistaking heaviness for maturity',
    practice: 'create one kind structure that makes freedom easier',
  },
  Rahu: {
    meaning: 'desire, future pull and disruption',
    strength: 'you can feel where life wants to mutate and modernize',
    challenge: 'chasing intensity when clarity would be more nourishing',
    practice: 'ask what the desire is teaching before you obey it',
  },
  Ketu: {
    meaning: 'release, past wisdom and detachment',
    strength: 'you can recognize what is complete and move lightly',
    challenge: 'leaving before the lesson has become embodied',
    practice: 'release one old role with gratitude, not drama',
  },
};

const monthTone = ['Saturn', 'Jupiter', 'Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Rahu', 'Ketu', 'Venus', 'Mars', 'Jupiter'];

export function getPlanetaryTone(birthDate, lifeTension) {
  const month = birthDate ? new Date(`${birthDate}T00:00:00`).getMonth() : 0;
  const tensionMap = {
    'Freedom vs Structure': 'Saturn',
    'Belonging vs Independence': 'Moon',
    'Depth vs Lightness': 'Mercury',
    'Creation vs Stability': 'Venus',
    'Control vs Trust': 'Saturn',
    'Visibility vs Privacy': 'Sun',
    'Giving vs Receiving': 'Venus',
    'Intuition vs Logic': 'Mercury',
    'Security vs Expansion': 'Jupiter',
    'Self-expression vs Acceptance': 'Sun',
  };
  const name = tensionMap[lifeTension] || monthTone[month] || 'Sun';
  return { name, ...planetaryTones[name] };
}
