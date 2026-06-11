Page({
  data: {
    plan: [],
    childName: ''
  },

  onShow() {
    const assessment = getApp().getAssessment();
    if (!assessment || !assessment.sevenDayPlan) {
      wx.redirectTo({ url: '/pages/profile/profile' });
      return;
    }

    this.setData({
      plan: assessment.sevenDayPlan,
      childName: assessment.childName
    });
  }
});
