App({
  globalData: {
    assessment: null
  },

  saveAssessment(data) {
    this.globalData.assessment = data;
    wx.setStorageSync('assessment', data);
  },

  getAssessment() {
    if (this.globalData.assessment) {
      return this.globalData.assessment;
    }
    const stored = wx.getStorageSync('assessment');
    this.globalData.assessment = stored || null;
    return this.globalData.assessment;
  },

  clearAssessment() {
    this.globalData.assessment = null;
    wx.removeStorageSync('assessment');
  }
});
