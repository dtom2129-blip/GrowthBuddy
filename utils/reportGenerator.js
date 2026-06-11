const { DIMENSIONS, pickStrengthsAndFocus } = require('./scoring');

const CHARACTER_BY_DIMENSION = {
  language: {
    name: '阿凡提',
    title: '机智表达型',
    trait: '善于观察和表达，喜欢用自己的方式回应世界',
    tag: '像阿凡提一样机灵会表达'
  },
  cognition: {
    name: '孙悟空',
    title: '好奇探索型',
    trait: '好奇心强，喜欢发现新线索，也愿意尝试新办法',
    tag: '像悟空一样爱探索'
  },
  attention: {
    name: '葫芦娃',
    title: '专注养成型',
    trait: '在喜欢的事情上愿意投入，具备一步步完成任务的潜力',
    tag: '像葫芦娃一样有韧劲'
  },
  socialEmotion: {
    name: '大耳朵图图',
    title: '温暖互动型',
    trait: '情绪丰富，愿意和熟悉的人互动，也在学习表达感受',
    tag: '像图图一样温暖会互动'
  },
  motor: {
    name: '哪吒',
    title: '活力行动型',
    trait: '行动力足，喜欢用身体和双手探索环境',
    tag: '像哪吒一样活力满满'
  },
  habit: {
    name: '喜羊羊',
    title: '生活小队长型',
    trait: '正在建立生活节奏，愿意在日常小事里获得掌控感',
    tag: '像喜羊羊一样聪明有条理'
  }
};

const SUGGESTION_BY_DIMENSION = {
  language: '每天安排 5 分钟亲子共读，用等待和追问鼓励孩子多表达一个词或一句话。',
  cognition: '把颜色、形状、大小分类放进日常游戏，让孩子在生活场景里观察和比较。',
  attention: '选择一个低干扰的小活动，从 3 分钟开始，逐步延长专注时长。',
  socialEmotion: '用角色扮演和轮流游戏帮助孩子练习表达感受、等待和回应。',
  motor: '安排跑跳、投掷、搭建、涂画等活动，让大动作和精细动作都得到练习。',
  habit: '把洗手、整理玩具、睡前流程做成固定小步骤，让孩子参与并获得掌控感。'
};

function getDimensionLabel(key) {
  const found = DIMENSIONS.find((item) => item.key === key);
  return found ? found.label : key;
}

function generateAIReport(profile, scores) {
  const { strengths, focusAreas } = pickStrengthsAndFocus(scores);
  const top = strengths[0] || { key: 'cognition', label: '认知理解' };
  const second = strengths[1] || top;
  const focus = focusAreas[0] || { key: 'attention', label: '专注力' };
  const character = CHARACTER_BY_DIMENSION[top.key] || CHARACTER_BY_DIMENSION.cognition;
  const supportCharacter = CHARACTER_BY_DIMENSION[second.key] || character;

  const summary = `${profile.childName || '孩子'}这次的成长角色更接近「${character.name}」：${character.trait}。从测评结果看，${top.label}是当前比较亮眼的能力，${second.label}也有不错的表现。接下来可以围绕${focus.label}设计轻量、可重复的亲子小游戏，让孩子在有趣的挑战里继续积累表达、探索和坚持的体验。`;

  const suggestions = [
    `把本周陪伴设计成「${character.name}小任务」：每天给孩子一个小线索、小挑战或小角色，让练习更像游戏。`,
    SUGGESTION_BY_DIMENSION[focus.key],
    SUGGESTION_BY_DIMENSION[top.key],
    '保持轻松鼓励的氛围，优先关注孩子的参与意愿和每天一点点进步。'
  ];

  return {
    tag: character.tag,
    characterName: character.name,
    characterTitle: character.title,
    characterTrait: character.trait,
    supportCharacterName: supportCharacter.name,
    strengths: strengths.map((item) => item.label),
    focusAreas: focusAreas.map((item) => item.label),
    summary,
    suggestions,
    keyword: `${character.name}式成长 · ${top.label}`,
    positiveComment: `${profile.childName || '孩子'}正在像${character.name}一样，用自己的节奏探索世界，每一次主动尝试都值得被看见。`
  };
}

module.exports = {
  generateAIReport,
  getDimensionLabel
};
