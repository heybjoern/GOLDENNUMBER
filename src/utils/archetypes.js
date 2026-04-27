export const archetypeProfiles = {
  Innocent: {
    motivation: 'to return to simplicity, trust and clean-hearted presence',
    gift: 'freshness, sincerity and hope without forcing the room',
    shadow: 'avoiding complexity or disappointment',
    watch: 'do not confuse peace with passivity',
  },
  Sage: {
    motivation: 'to understand what is true beneath the noise',
    gift: 'discernment, language and clear seeing',
    shadow: 'overthinking as a way to stay protected',
    watch: 'let wisdom become action, not a beautiful hiding place',
  },
  Explorer: {
    motivation: 'to keep moving toward aliveness and honest experience',
    gift: 'freedom, range and brave curiosity',
    shadow: 'leaving too early when things get intimate or structured',
    watch: 'choose commitments that make you more free, not less alive',
  },
  Hero: {
    motivation: 'to meet challenge and discover strength through action',
    gift: 'courage, focus and protective energy',
    shadow: 'turning life into a test you must always pass',
    watch: 'softness can be part of your power',
  },
  Outlaw: {
    motivation: 'to break stale patterns and make room for the real',
    gift: 'liberation, honesty and catalytic force',
    shadow: 'rebelling even when tenderness is required',
    watch: 'aim your fire at the pattern, not the people around it',
  },
  Magician: {
    motivation: 'to transform perception and reveal hidden possibility',
    gift: 'imagination, timing and pattern recognition',
    shadow: 'using mystery to avoid plain truth',
    watch: 'ground the vision so it can help real life',
  },
  Everyman: {
    motivation: 'to belong, include and make life human',
    gift: 'relatability, steadiness and social intelligence',
    shadow: 'shrinking your edge to stay accepted',
    watch: 'belonging does not require self-erasure',
  },
  Lover: {
    motivation: 'to connect deeply with beauty, people and felt meaning',
    gift: 'devotion, sensual intelligence and emotional warmth',
    shadow: 'merging with what you love before you can hear yourself',
    watch: 'keep your center while opening your heart',
  },
  Jester: {
    motivation: 'to bring play, truth and relief through lightness',
    gift: 'humor, immediacy and creative disruption',
    shadow: 'using sparkle to dodge grief or responsibility',
    watch: 'let joy include honesty',
  },
  Caregiver: {
    motivation: 'to protect, nourish and make others feel held',
    gift: 'kindness, reliability and emotional generosity',
    shadow: 'giving until resentment starts speaking for you',
    watch: 'receive before your care becomes a performance',
  },
  Creator: {
    motivation: 'to shape inner vision into something others can experience',
    gift: 'originality, craft and generative focus',
    shadow: 'perfectionism that delays expression',
    watch: 'finish enough for the work to meet the world',
  },
  Ruler: {
    motivation: 'to create order, responsibility and meaningful standards',
    gift: 'leadership, structure and long-range vision',
    shadow: 'control when trust would work better',
    watch: 'authority is strongest when it protects life',
  },
};

export const answerArchetypeMap = {
  Ocean: ['Lover', 'Magician'],
  Mountain: ['Hero', 'Ruler'],
  Forest: ['Explorer', 'Caregiver'],
  Desert: ['Sage', 'Explorer'],
  'City at night': ['Outlaw', 'Creator'],
  Garden: ['Innocent', 'Caregiver', 'Lover'],
  Temple: ['Sage', 'Magician'],
  'Open road': ['Explorer'],
  Truth: ['Sage'],
  Beauty: ['Lover', 'Creator'],
  Freedom: ['Explorer', 'Outlaw'],
  Love: ['Lover', 'Caregiver'],
  Power: ['Ruler', 'Hero'],
  Peace: ['Innocent', 'Caregiver'],
  Mystery: ['Magician', 'Sage'],
  Creation: ['Creator'],
  Service: ['Caregiver'],
  Joy: ['Jester'],
  Clarity: ['Sage', 'Ruler'],
  Warmth: ['Caregiver', 'Lover'],
  Energy: ['Hero', 'Jester'],
  Structure: ['Ruler', 'Sage'],
  Ideas: ['Creator', 'Sage'],
  Depth: ['Sage', 'Magician'],
  Humor: ['Jester'],
  Calm: ['Innocent', 'Caregiver'],
  Challenge: ['Hero', 'Outlaw'],
  Inspiration: ['Creator', 'Magician'],
  'To be seen': ['Lover', 'Creator'],
  'To belong': ['Everyman', 'Caregiver'],
  'To be free': ['Explorer', 'Outlaw'],
  'To create': ['Creator'],
  'To lead': ['Ruler', 'Hero'],
  'To understand': ['Sage'],
  'To love deeply': ['Lover', 'Caregiver'],
  'To transform': ['Magician', 'Outlaw'],
  'To feel safe': ['Innocent', 'Caregiver'],
  'To live with meaning': ['Sage', 'Explorer'],
  Sun: ['Hero', 'Ruler'],
  Moon: ['Lover', 'Magician'],
  Star: ['Explorer', 'Innocent'],
  Spiral: ['Magician', 'Creator'],
  Key: ['Sage', 'Magician'],
  Door: ['Explorer', 'Magician'],
  Flame: ['Hero', 'Outlaw'],
  Tree: ['Caregiver', 'Ruler'],
  Mirror: ['Sage', 'Lover'],
  Circle: ['Everyman', 'Caregiver'],
  Sword: ['Hero', 'Ruler'],
  Lotus: ['Innocent', 'Magician'],
};

export const digitalRootMeanings = {
  1: 'initiation, originality and the courage to begin',
  2: 'relationship, listening and the art of balance',
  3: 'expression, play and creative communication',
  4: 'structure, devotion and grounded craft',
  5: 'movement, change and lived freedom',
  6: 'care, beauty and responsibility of the heart',
  7: 'inquiry, depth and inner knowing',
  8: 'power, stewardship and material responsibility',
  9: 'completion, compassion and wider perspective',
};

export function scoreArchetypes(answers) {
  const scores = Object.keys(archetypeProfiles).reduce((acc, key) => ({ ...acc, [key]: 0 }), {});
  Object.values(answers).forEach((answer) => {
    (answerArchetypeMap[answer] || []).forEach((archetype) => {
      scores[archetype] += 1;
    });
  });
  const total = Object.values(scores).reduce((sum, score) => sum + score, 0) || 1;
  return Object.entries(scores)
    .map(([name, score]) => ({
      name,
      score,
      percentage: Math.round((score / total) * 100),
      ...archetypeProfiles[name],
    }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 3);
}
