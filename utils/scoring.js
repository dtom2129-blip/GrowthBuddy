const DIMENSIONS = [
  { key: 'language', label: '语言表达' },
  { key: 'cognition', label: '认知理解' },
  { key: 'attention', label: '专注力' },
  { key: 'socialEmotion', label: '社交情绪' },
  { key: 'motor', label: '运动发展' },
  { key: 'habit', label: '生活习惯' }
];

function calculateScores(questions, answers) {
  const totals = {};
  const counts = {};
  DIMENSIONS.forEach(({ key }) => {
    totals[key] = 0;
    counts[key] = 0;
  });

  answers.forEach((answer) => {
    const question = questions.find((item) => item.id === answer.questionId);
    if (!question) return;
    totals[question.dimension] += answer.score;
    counts[question.dimension] += 1;
  });

  const scores = {};
  DIMENSIONS.forEach(({ key }) => {
    if (!counts[key]) {
      scores[key] = 0;
      return;
    }
    const min = counts[key] * 1;
    const max = counts[key] * 4;
    scores[key] = Math.round(((totals[key] - min) / (max - min)) * 100);
  });

  return scores;
}

function getRankedDimensions(scores) {
  return DIMENSIONS
    .map((item) => ({ ...item, score: scores[item.key] || 0 }))
    .sort((a, b) => b.score - a.score);
}

function pickStrengthsAndFocus(scores) {
  const ranked = getRankedDimensions(scores);
  const strengths = ranked.slice(0, 2);
  const focusAreas = ranked.slice(-2).reverse();

  return {
    strengths,
    focusAreas
  };
}

module.exports = {
  DIMENSIONS,
  calculateScores,
  getRankedDimensions,
  pickStrengthsAndFocus
};
