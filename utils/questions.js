const AGE_RANGES = ['0-1', '1-2', '2-3', '3-4', '4-5', '5-6'];

const questions = [
  {
    id: 'q1',
    ageRanges: AGE_RANGES,
    dimension: 'language',
    question: '孩子是否愿意用语言、动作或表情表达需求？',
    options: [
      { text: '很少表达', score: 1 },
      { text: '偶尔表达', score: 2 },
      { text: '经常表达', score: 3 },
      { text: '表达清晰且主动', score: 4 }
    ]
  },
  {
    id: 'q2',
    ageRanges: AGE_RANGES,
    dimension: 'cognition',
    question: '孩子是否能听懂并完成简单指令？',
    options: [
      { text: '基本不能', score: 1 },
      { text: '偶尔可以', score: 2 },
      { text: '大多数时候可以', score: 3 },
      { text: '可以完成两步以上指令', score: 4 }
    ]
  },
  {
    id: 'q3',
    ageRanges: AGE_RANGES,
    dimension: 'attention',
    question: '孩子是否能持续玩一个活动 3-5 分钟？',
    options: [
      { text: '很难持续', score: 1 },
      { text: '偶尔可以', score: 2 },
      { text: '大多数时候可以', score: 3 },
      { text: '可以持续更久', score: 4 }
    ]
  },
  {
    id: 'q4',
    ageRanges: AGE_RANGES,
    dimension: 'socialEmotion',
    question: '孩子遇到不顺心时，是否能在安抚下逐渐平静？',
    options: [
      { text: '需要很长时间', score: 1 },
      { text: '偶尔能平静', score: 2 },
      { text: '多数时候能平静', score: 3 },
      { text: '能尝试表达感受', score: 4 }
    ]
  },
  {
    id: 'q5',
    ageRanges: AGE_RANGES,
    dimension: 'motor',
    question: '孩子是否喜欢爬、跑、跳、搭积木或涂画等活动？',
    options: [
      { text: '兴趣较少', score: 1 },
      { text: '偶尔参与', score: 2 },
      { text: '经常参与', score: 3 },
      { text: '主动尝试新动作', score: 4 }
    ]
  },
  {
    id: 'q6',
    ageRanges: AGE_RANGES,
    dimension: 'habit',
    question: '孩子在吃饭、睡觉、收纳等日常环节中是否有稳定节奏？',
    options: [
      { text: '节奏较不稳定', score: 1 },
      { text: '需要较多提醒', score: 2 },
      { text: '多数时候配合', score: 3 },
      { text: '能主动参与', score: 4 }
    ]
  },
  {
    id: 'q7',
    ageRanges: ['1-2', '2-3', '3-4', '4-5', '5-6'],
    dimension: 'language',
    question: '亲子共读或看图时，孩子是否会指认、模仿或说出内容？',
    options: [
      { text: '较少回应', score: 1 },
      { text: '偶尔回应', score: 2 },
      { text: '愿意跟随互动', score: 3 },
      { text: '会主动表达想法', score: 4 }
    ]
  },
  {
    id: 'q8',
    ageRanges: ['2-3', '3-4', '4-5', '5-6'],
    dimension: 'cognition',
    question: '孩子是否能进行简单分类，如颜色、形状、大小或用途？',
    options: [
      { text: '暂时兴趣不多', score: 1 },
      { text: '在帮助下尝试', score: 2 },
      { text: '能完成常见分类', score: 3 },
      { text: '能说出分类理由', score: 4 }
    ]
  },
  {
    id: 'q9',
    ageRanges: ['2-3', '3-4', '4-5', '5-6'],
    dimension: 'attention',
    question: '孩子完成拼图、积木或手工时，是否能跟随步骤进行？',
    options: [
      { text: '较快转移兴趣', score: 1 },
      { text: '能完成一小步', score: 2 },
      { text: '能跟随简单步骤', score: 3 },
      { text: '能坚持完成作品', score: 4 }
    ]
  },
  {
    id: 'q10',
    ageRanges: ['1-2', '2-3', '3-4', '4-5', '5-6'],
    dimension: 'socialEmotion',
    question: '孩子是否愿意和熟悉的人进行轮流、分享或模仿互动？',
    options: [
      { text: '较少参与', score: 1 },
      { text: '偶尔参与', score: 2 },
      { text: '多数时候愿意', score: 3 },
      { text: '会主动发起互动', score: 4 }
    ]
  },
  {
    id: 'q11',
    ageRanges: ['2-3', '3-4', '4-5', '5-6'],
    dimension: 'motor',
    question: '孩子是否能较协调地完成跑跳、投掷、穿珠或撕贴等动作？',
    options: [
      { text: '需要较多帮助', score: 1 },
      { text: '能尝试一部分', score: 2 },
      { text: '多数动作较协调', score: 3 },
      { text: '动作灵活且有信心', score: 4 }
    ]
  },
  {
    id: 'q12',
    ageRanges: ['2-3', '3-4', '4-5', '5-6'],
    dimension: 'habit',
    question: '孩子是否愿意参与穿衣、洗手、整理玩具等自理活动？',
    options: [
      { text: '多数需要代劳', score: 1 },
      { text: '愿意尝试一点', score: 2 },
      { text: '能完成部分步骤', score: 3 },
      { text: '会主动完成或提醒', score: 4 }
    ]
  }
];

function getQuestionsByAge(ageRange) {
  return questions.filter((item) => item.ageRanges.includes(ageRange));
}

module.exports = {
  questions,
  getQuestionsByAge
};
