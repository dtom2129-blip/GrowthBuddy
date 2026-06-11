const ageRanges = ['0-1', '1-2', '2-3', '3-4', '4-5', '5-6'];
const concernLabels = ['语言表达', '专注力', '情绪管理', '社交能力', '认知启蒙', '生活习惯', '运动发展'];

Page({
  data: {
    childName: '',
    ageRanges,
    ageLabels: ageRanges.map((item) => `${item} 岁`),
    ageIndex: 2,
    concerns: concernLabels.map((label) => ({ label, selected: false })),
    selectedConcerns: []
  },

  onNameInput(event) {
    this.setData({ childName: event.detail.value });
  },

  onAgeChange(event) {
    this.setData({ ageIndex: Number(event.detail.value) });
  },

  toggleConcern(event) {
    const label = event.currentTarget.dataset.item;
    const selected = this.data.selectedConcerns.slice();
    const index = selected.indexOf(label);
    if (index >= 0) {
      selected.splice(index, 1);
    } else {
      selected.push(label);
    }
    this.setData({
      selectedConcerns: selected,
      concerns: this.data.concerns.map((item) => ({
        ...item,
        selected: selected.indexOf(item.label) >= 0
      }))
    });
  },

  next() {
    const childName = this.data.childName.trim();
    if (!childName) {
      wx.showToast({ title: '请填写孩子昵称', icon: 'none' });
      return;
    }
    if (!this.data.selectedConcerns.length) {
      wx.showToast({ title: '请选择至少一个关注点', icon: 'none' });
      return;
    }

    const app = getApp();
    app.saveAssessment({
      childName,
      ageRange: this.data.ageRanges[this.data.ageIndex],
      concerns: this.data.selectedConcerns,
      answers: [],
      scores: {},
      report: null,
      sevenDayPlan: []
    });

    wx.navigateTo({
      url: '/pages/assessment/assessment'
    });
  }
});
