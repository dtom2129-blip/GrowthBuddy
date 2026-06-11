const { generateAIReport } = require('../../utils/reportGenerator');
const { generateSevenDayPlan } = require('../../utils/planGenerator');

exports.main = async (event) => {
  const childProfile = event.childProfile || {};
  const scores = event.scores || {};
  const report = generateAIReport(childProfile, scores);

  return {
    ...report,
    sevenDayPlan: generateSevenDayPlan(report, scores)
  };
};
