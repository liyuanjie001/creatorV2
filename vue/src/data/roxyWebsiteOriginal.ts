import { audiences, websiteFaqs } from './roxyWebsite';

const audienceCopy: Record<string, { title: string; description: string; tag: string }> = {
  跨境电商卖家: {
    title: '跨境电商企业',
    description: '围绕商品卖点批量创作视频与图文，通过多平台分发拓展商品曝光，为店铺引流与业务转化创造机会。',
    tag: '让商品内容更快触达海外用户',
  },
  品牌出海团队: {
    title: '品牌出海团队',
    description: '统一管理品牌社媒矩阵、内容与发布计划，持续传递品牌价值，让海外营销更高效、更有序。',
    tag: '从品牌曝光到持续增长',
  },
  海外营销服务商: {
    title: '海外营销服务商',
    description: '集中统筹多个客户的账号、素材与运营任务，减少工具切换和沟通成本，提升团队交付效率。',
    tag: '更轻松地服务多个品牌',
  },
  个人创作者: {
    title: '内容创作团队',
    description: '用 AI 加快视频与图文生产，将内容创作、分发与复盘连接起来，让团队持续产出并优化优质内容。',
    tag: '让创意更快落地，让内容持续迭代',
  },
};

export const originalAudiences = audiences.map((audience) => ({
  ...audience,
  ...audienceCopy[audience.title],
}));

const originalFaqQuestions = new Set([
  'RoxyStudio 支持哪些海外社媒平台？',
  '如何绑定 TikTok 等社媒账号？',
  '是否支持视频和图文发布？',
  'AI 视频创作如何消耗积分？',
  '是否支持团队成员协作？',
]);

export const originalWebsiteFaqs = websiteFaqs.filter((item) => originalFaqQuestions.has(item.question));
