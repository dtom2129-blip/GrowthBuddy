const { DIMENSIONS } = require('../../utils/scoring');

Page({
  data: {
    assessment: null,
    scoreList: []
  },

  onShow() {
    const assessment = getApp().getAssessment();
    if (!assessment || !assessment.report) {
      wx.redirectTo({ url: '/pages/profile/profile' });
      return;
    }

    const scoreList = DIMENSIONS.map((item) => ({
      ...item,
      score: assessment.scores[item.key] || 0
    }));

    this.setData({ assessment, scoreList });
  },

  goPlan() {
    wx.navigateTo({
      url: '/pages/plan/plan'
    });
  },

  restart() {
    getApp().clearAssessment();
    wx.reLaunch({
      url: '/pages/index/index'
    });
  },

  onShareAppMessage() {
    const report = this.data.assessment.report;
    return {
      title: `${this.data.assessment.childName}的成长角色：${report.characterName}`,
      path: '/pages/index/index'
    };
  }
});
