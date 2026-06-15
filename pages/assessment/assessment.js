const { getQuestionsByAge } = require('../../utils/questions');
const { calculateScores } = require('../../utils/scoring');
const { generateAIReport } = require('../../utils/reportGenerator');
const { generateSevenDayPlan } = require('../../utils/planGenerator');
const { submitAssessmentReport } = require('../../services/api');

Page({
  data: {
    profile: null,
    questions: [],
    currentIndex: 0,
    selectedIndex: -1,
    answers: [],
    progress: 0
  },

  onLoad() {
    const app = getApp();
    const profile = app.getAssessment();
    if (!profile) {
      wx.redirectTo({ url: '/pages/profile/profile' });
      return;
    }

    const questions = getQuestionsByAge(profile.ageRange).map((question) => ({
      ...question,
      options: question.options.map((option, index) => ({
        ...option,
        code: ['A', 'B', 'C', 'D'][index]
      }))
    }));
    this.setData({
      profile,
      questions,
      progress: questions.length ? Math.round((1 / questions.length) * 100) : 0
    });
  },

  selectOption(event) {
    this.setData({
      selectedIndex: Number(event.currentTarget.dataset.index)
    });
  },

  nextQuestion() {
    if (this.data.selectedIndex < 0) {
      wx.showToast({ title: '请选择一个选项', icon: 'none' });
      return;
    }

    const current = this.data.questions[this.data.currentIndex];
    const option = current.options[this.data.selectedIndex];
    const answers = this.data.answers.concat({
      questionId: current.id,
      optionIndex: this.data.selectedIndex,
      score: option.score
    });

    if (this.data.currentIndex < this.data.questions.length - 1) {
      const nextIndex = this.data.currentIndex + 1;
      this.setData({
        answers,
        currentIndex: nextIndex,
        selectedIndex: -1,
        progress: Math.round(((nextIndex + 1) / this.data.questions.length) * 100)
      });
      return;
    }

    wx.showLoading({ title: '生成报告中' });
    submitAssessmentReport({
      childName: this.data.profile.childName,
      ageRange: this.data.profile.ageRange,
      concerns: this.data.profile.concerns
    }, answers)
      .then((remoteResult) => {
        this.saveAndGoReport({
          answers,
          scores: remoteResult.scores,
          report: remoteResult.report,
          sevenDayPlan: remoteResult.sevenDayPlan
        });
      })
      .catch(() => {
        const scores = calculateScores(this.data.questions, answers);
        const report = generateAIReport(this.data.profile, scores);
        const sevenDayPlan = generateSevenDayPlan(report, scores);
        this.saveAndGoReport({ answers, scores, report, sevenDayPlan });
      })
      .finally(() => {
        wx.hideLoading();
      });
  },

  saveAndGoReport({ answers, scores, report, sevenDayPlan }) {
    const app = getApp();
    app.saveAssessment({
      ...this.data.profile,
      answers,
      scores,
      report,
      sevenDayPlan
    });

    wx.redirectTo({
      url: '/pages/report/report'
    });
  }
});
