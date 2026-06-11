const TASKS_BY_DIMENSION = {
  language: [
    { title: '图画接话', play: '一起看一本图画书，家长说半句，请孩子补充一个词或动作。', goal: '提升语言表达和亲子回应。' },
    { title: '今日小播报', play: '睡前请孩子说一件今天喜欢的事，家长帮忙扩展成完整句。', goal: '练习回忆、表达和情绪命名。' }
  ],
  cognition: [
    { title: '颜色寻宝', play: '请孩子在家里找出 3 个同色物品，并尝试说出名字。', goal: '训练颜色认知、观察力和语言表达。' },
    { title: '大小排队', play: '拿 3 个不同大小的物品，让孩子从小到大排一排。', goal: '建立比较、排序和分类意识。' }
  ],
  attention: [
    { title: '三分钟拼搭', play: '一起用积木搭一个小房子，期间尽量减少打断。', goal: '培养持续投入和完成感。' },
    { title: '安静贴纸', play: '选一页贴纸或涂色任务，陪孩子完成一个明确小目标。', goal: '练习专注、手眼协调和步骤感。' }
  ],
  socialEmotion: [
    { title: '轮流小餐厅', play: '用玩具扮演点餐和服务员，练习轮流说话和等待。', goal: '发展社交回应和情绪表达。' },
    { title: '情绪表情镜', play: '一起做开心、生气、害怕等表情，并说说什么时候会这样。', goal: '帮助孩子识别和表达感受。' }
  ],
  motor: [
    { title: '客厅障碍赛', play: '用抱枕设置安全路线，让孩子爬、绕、跳完成挑战。', goal: '锻炼身体协调和动作计划。' },
    { title: '小手撕贴画', play: '把彩纸撕成小片贴成太阳、花朵或小车。', goal: '发展精细动作和创造力。' }
  ],
  habit: [
    { title: '玩具回家', play: '睡前和孩子一起把 5 个玩具送回固定位置。', goal: '建立整理意识和生活秩序感。' },
    { title: '洗手小队长', play: '把洗手拆成冲湿、抹泡泡、搓一搓、冲干净四步。', goal: '培养自理习惯和流程记忆。' }
  ]
};

const DEFAULT_TASKS = [
  { title: '亲子共读五分钟', play: '选择一本孩子喜欢的书，读到关键画面时停下来等孩子回应。', goal: '提升亲子互动和表达兴趣。' },
  { title: '家中找一找', play: '请孩子找出圆形、红色或软软的物品各一个。', goal: '培养观察、分类和生活认知。' }
];

function generateSevenDayPlan(report, scores) {
  const keys = Object.keys(scores || {}).sort((a, b) => (scores[a] || 0) - (scores[b] || 0));
  const priorityKeys = keys.length ? keys : ['language', 'cognition', 'attention'];
  const pool = [];

  priorityKeys.forEach((key) => {
    (TASKS_BY_DIMENSION[key] || []).forEach((task) => pool.push(task));
  });
  DEFAULT_TASKS.forEach((task) => pool.push(task));

  return Array.from({ length: 7 }).map((_, index) => {
    const task = pool[index % pool.length];
    return {
      day: index + 1,
      title: task.title,
      play: task.play,
      goal: task.goal,
      duration: index < 3 ? '5 分钟' : '8 分钟'
    };
  });
}

module.exports = {
  generateSevenDayPlan
};
