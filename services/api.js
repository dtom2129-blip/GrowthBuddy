const { apiBaseUrl } = require('./config');

function request({ url, method = 'GET', data }) {
  if (!apiBaseUrl) {
    return Promise.reject(new Error('API base URL is not configured'));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${apiBaseUrl}${url}`,
      method,
      data,
      header: {
        'content-type': 'application/json'
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
          return;
        }
        reject(new Error(`Request failed with status ${res.statusCode}`));
      },
      fail: reject
    });
  });
}

function submitAssessmentReport(childProfile, answers) {
  return request({
    url: '/api/assessment/report',
    method: 'POST',
    data: {
      childProfile,
      answers
    }
  });
}

module.exports = {
  submitAssessmentReport
};
