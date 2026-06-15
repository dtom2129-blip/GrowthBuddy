# 3 分钟 AI 儿童成长测评报告 MVP

微信小程序原生 MVP，用本地题库和规则引擎生成 0-6 岁儿童成长画像、能力条、7 天亲子陪伴任务和分享卡片。

## 运行方式

1. 打开微信开发者工具。
2. 选择「导入项目」。
3. 项目目录选择本目录 `miniprogram`。
4. AppID 可使用测试号或沿用 `project.config.json` 中的 `touristappid`。
5. 编译后从首页点击「开始测评」体验完整流程。

## 目录结构

```text
pages/
  index/          首页
  profile/        基础信息与关注点
  assessment/     本地题库测评
  report/         成长画像报告与分享卡
  plan/           7 天亲子任务
components/
  score-bar/      能力条组件
  growth-card/    分享卡组件
utils/
  questions.js        本地静态题库
  scoring.js          百分制评分与维度排序
  reportGenerator.js  本地规则报告生成，预留 generateAIReport
  planGenerator.js    7 天任务推荐
cloudfunctions/
  generateReport/     后续云函数接入占位
```

## 已实现能力

- 首页进入测评流程。
- 填写孩子昵称、年龄段和家长关注点。
- 根据年龄段展示本地静态题库。
- 按语言表达、认知理解、专注力、社交情绪、运动发展、生活习惯计算百分制得分。
- 使用本地规则生成成长标签、优势能力、重点陪伴方向、总结和建议。
- 根据优势维度匹配正向趣味成长角色，如哪吒、孙悟空、阿凡提等，让报告更适合亲子分享。
- 根据测评结果生成 7 天亲子陪伴任务。
- 展示不含详细分数的成长分享卡。
- 支持配置 Spring Boot 后端 API，优先请求后端生成报告，失败时自动使用本地规则兜底。
- 全流程本地存储，不上传照片、视频、音频或测评数据。

## 后端 API 配置

后端部署到阿里云并配置 HTTPS 域名后，修改：

```js
// services/config.js
module.exports = {
  apiBaseUrl: 'https://api.your-domain.com'
};
```

`apiBaseUrl` 为空时，小程序保持纯本地规则生成报告。

## 后续扩展点

- 将 `utils/reportGenerator.js` 中的 `generateAIReport(profile, scores)` 替换为云函数或大模型 API 调用。
- 完善 `cloudfunctions/generateReport`，接收 `childProfile`、`scores`、`answers` 并返回报告与计划。
- 增加隐私授权说明、数据删除入口和云端存储策略。
- 扩展题库按更细年龄段和关注点动态筛题。
- 将分享卡升级为 canvas 海报并接入真实小程序码。

## 合规说明

本测评结果仅作为家庭陪伴和早期教育参考，不构成医学诊断、心理诊断或专业发育评估。如家长对孩子发育情况有明显担忧，请咨询专业医生或儿童发展相关专业人士。
