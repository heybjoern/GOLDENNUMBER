const shadows = ['Self-doubt', 'Control', 'Comparison', 'Restlessness', 'Defensiveness', 'Numbness', 'Scattered focus', 'Over-effort'];
const gifts = ['Creative direction', 'Trust', 'Original rhythm', 'Presence', 'Courage', 'Tender honesty', 'Pattern clarity', 'Devoted action'];
const potentials = ['Original expression', 'Surrender', 'Radiant simplicity', 'Wholeness', 'Clean power', 'Open-hearted wisdom', 'Quiet mastery', 'Living service'];

export const geneKeyInspiredThemes = Array.from({ length: 64 }, (_, index) => {
  const i = index + 1;
  return {
    index: i,
    shadow: shadows[index % shadows.length],
    gift: gifts[(index * 2) % gifts.length],
    higherPotential: potentials[(index * 3) % potentials.length],
    question: `Where could ${gifts[(index * 2) % gifts.length].toLowerCase()} become more available if you met ${shadows[index % shadows.length].toLowerCase()} with curiosity instead of judgment?`,
  };
});
