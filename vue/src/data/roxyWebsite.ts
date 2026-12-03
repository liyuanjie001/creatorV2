import {
  BarChart3,
  Building2,
  Clapperboard,
  Globe2,
  Lightbulb,
  Repeat2,
  Send,
  ShoppingBag,
  UsersRound,
} from 'lucide-vue-next';

export const websiteSeo = {
  title: 'RoxyStudio - AI 视频创作与海外社媒矩阵发布平台',
  description:
    'RoxyStudio 是一站式 AI 视频创作与海外社媒矩阵运营平台，支持 AI 营销视频生成、多平台内容发布、账号管理与数据分析，帮助出海企业和创作者提升海外内容营销效率。',
};

export const platforms = [
  { name: 'TikTok', mark: '♪', tone: 'tiktok' },
  { name: 'YouTube', mark: '▶', tone: 'youtube' },
  { name: 'Facebook', mark: 'f', tone: 'facebook' },
  { name: 'Instagram', mark: '◎', tone: 'instagram' },
  { name: 'X', mark: '𝕏', tone: 'x' },
];

export const workflow = [
  {
    number: '01',
    title: 'AI 内容创作',
    description: '通过 AI 分析产品卖点与用户需求，快速生成营销视频和图文内容。',
    icon: Clapperboard,
    image: 'ai-creation.jpg',
    target: 'creation',
    detail: '从一个想法，到一条营销视频',
  },
  {
    number: '02',
    title: '海外矩阵发布',
    description: '绑定海外社媒账号，统一管理内容发布任务，实现多平台内容分发。',
    icon: Send,
    image: 'batch-publishing.jpg',
    target: 'distribution',
    detail: '一次准备，有序触达多个平台',
  },
  {
    number: '03',
    title: '内容数据分析',
    description: '追踪作品表现与账号数据，掌握内容运营效果，为后续创作提供参考。',
    icon: BarChart3,
    image: 'account-analytics.jpg',
    target: 'analytics',
    detail: '看清反馈，再开启下一轮创作',
  },
];

export const websiteFeatures = [
  {
    id: 'creation',
    number: '01',
    eyebrow: 'AI CONTENT CREATION',
    icon: Clapperboard,
    headline: ['AI 智能创作，', '快速生成营销内容'],
    description:
      '无需复杂的视频制作流程，通过 AI 理解产品卖点与目标用户需求，快速生成适合海外社媒传播的视频内容。',
    points: [
      { title: '智能视频生成', description: '基于产品信息和创作需求，生成营销视频。' },
      { title: '爆款视频复刻', description: '参考热门视频内容，创作相似风格的营销素材。' },
      { title: '视频智能拆解', description: '分析内容结构，为二次创作提供参考。' },
      { title: '视频修改优化', description: '按需调整视频内容，提升素材利用效率。' },
    ],
    cta: { label: '了解 AI 创作能力', to: '/create' },
    image: 'ai-creation.jpg',
    imageTitle: 'AI 创作工作台',
    alt: 'RoxyStudio AI 创作工作台：对话式创作、素材选择、视频生成与作品预览',
    caption: '对话式创作，让产品信息自然变成内容灵感。',
    scene: 'create' as const,
  },
  {
    id: 'distribution',
    number: '02',
    eyebrow: 'MULTI-PLATFORM PUBLISHING',
    icon: Send,
    headline: ['一次创作，', '多平台矩阵分发'],
    description: '告别重复上传与手动发布，统一管理海外社媒账号，让优质内容触达更多目标用户。',
    points: [
      { title: '账号授权管理', description: '通过官方授权方式绑定和管理社媒账号。' },
      { title: '多平台内容发布', description: '将视频和图文分发至多个海外社媒平台。' },
      { title: '内容定时发布', description: '提前安排计划，灵活管理内容发布时间。' },
      { title: '发布任务管理', description: '在一处查看发布任务和执行状态。' },
    ],
    cta: { label: '了解矩阵发布', to: '/accounts' },
    image: 'batch-publishing.jpg',
    imageTitle: '多平台发布工作台',
    alt: 'RoxyStudio 多平台发布工作台：社媒账号选择、内容编辑、发布排期和任务状态',
    caption: 'TikTok / YouTube / Facebook / Instagram / X',
    scene: 'distribute' as const,
  },
  {
    id: 'analytics',
    number: '03',
    eyebrow: 'CONTENT ANALYTICS',
    icon: BarChart3,
    headline: ['内容数据分析，', '快速掌握运营表现'],
    description: '告别繁琐的数据整理，通过统一数据看板掌握作品表现与账号运营情况。',
    points: [
      { title: '作品数据统计', description: '查看视频播放量、互动量等作品表现。' },
      { title: '账号数据分析', description: '统一查看已绑定账号的运营数据。' },
      { title: '多平台数据汇总', description: '集中查看不同社媒平台的数据表现。' },
      { title: '数据趋势分析', description: '通过可视化图表了解内容表现变化。' },
    ],
    cta: { label: '查看数据分析', to: '/analytics?tab=content' },
    image: 'account-analytics.jpg',
    imageTitle: '内容与账号数据看板',
    alt: 'RoxyStudio 数据看板：核心指标卡片、账号表现趋势与多平台数据汇总',
    caption: '让分散的数据，成为清晰可读的运营反馈。',
    scene: 'analytics' as const,
  },
  {
    id: 'insights',
    number: '04',
    eyebrow: 'DATA-DRIVEN OPTIMIZATION',
    icon: Repeat2,
    headline: ['不再凭感觉创作，', '让每次优化都有依据'],
    description: '结合历史内容表现与运营数据，分析内容效果，为下一轮创作和发布提供参考。',
    points: [
      { title: '作品表现对比', description: '对比不同作品的播放和互动表现。' },
      { title: '内容效果观察', description: '观察不同主题与表达方式的运营效果。' },
      { title: '创作方向调整', description: '结合反馈，找到下一轮创作的方向。' },
      { title: '发布策略优化', description: '持续复盘内容与排期，积累运营经验。' },
    ],
    cta: { label: '开始数据驱动创作', to: '/analytics?tab=compare&dimension=video' },
    image: '',
    imageTitle: '内容对比与创作复盘',
    alt: '内容数据对比和下一轮创作建议的产品界面演示',
    caption: '发现有效内容 → 提炼创作方向 → 再次创作与发布',
    scene: 'insights' as const,
  },
];

export const audiences = [
  {
    title: '跨境电商卖家',
    image: 'ecommerce.jpg',
    imageAlt: '电商卖家在笔记本电脑旁核对订单并打包商品',
    description: '快速生成商品营销视频，持续更新海外社媒内容，提升商品曝光。',
    icon: ShoppingBag,
    tag: '让商品被更多人看见',
  },
  {
    title: '品牌出海团队',
    image: 'brand-team.jpg',
    imageAlt: '品牌团队围绕电脑讨论运营数据与工作计划',
    description: '建立品牌海外内容矩阵，通过持续内容运营触达目标消费者。',
    icon: Building2,
    tag: '持续传递品牌价值',
  },
  {
    title: '海外营销服务商',
    image: 'marketing-agency.jpg',
    imageAlt: '营销团队围坐会议桌，借助笔记本电脑交流方案',
    description: '统一管理多个客户的内容创作和账号发布任务，提高团队运营效率。',
    icon: Globe2,
    tag: '把多客户运营变得有序',
  },
  {
    title: '个人创作者',
    image: 'creator.jpg',
    imageAlt: '内容创作者使用相机和环形灯录制视频',
    description: '降低视频创作和多账号运营门槛，更高效地开展海外内容创作。',
    icon: UsersRound,
    tag: '让灵感更轻松地落地',
  },
];

export const advantages = [
  {
    title: '从素材到成片，创作更连贯',
    description: '在同一工作空间中组织产品素材、完善创意，再预览视频作品。',
    image: 'ai-creation.jpg',
    icon: Lightbulb,
    target: 'creation',
    label: 'AI 创作能力演示',
  },
  {
    title: '从一个账号，到内容矩阵',
    description: '集中管理社媒账号与发布任务，让每一条内容的分发都有条理。',
    image: 'media-accounts.jpg',
    icon: Send,
    target: 'distribution',
    label: '矩阵管理能力演示',
  },
  {
    title: '从内容表现，到下一次优化',
    description: '将作品与账号数据放在一起看，让创作和运营形成持续反馈。',
    image: 'account-analytics.jpg',
    icon: BarChart3,
    target: 'analytics',
    label: '数据分析能力演示',
  },
];

export const websiteFaqs = [
  {
    question: 'RoxyStudio 是什么产品？',
    answer:
      'RoxyStudio 是一个 AI 视频创作与海外社媒矩阵运营平台，将内容创作、多平台发布、账号管理与数据分析连接在同一工作空间中，帮助出海企业和创作者提升内容营销效率。',
  },
  {
    question: 'RoxyStudio 适合谁使用？',
    answer:
      '适合希望通过视频内容触达海外用户的品牌、跨境商家、内容团队和个人创作者，将内容创作、账号运营与数据复盘放在同一条工作流中。',
  },
  {
    question: 'RoxyStudio 支持哪些海外社媒平台？',
    answer:
      '本页展示 TikTok、YouTube、Instagram、Facebook 与 X 的矩阵工作流。具体账号授权、内容类型及发布能力以实际接入服务为准，并不代表所有平台均已开放直接发布。',
  },
  {
    question: '如何绑定 TikTok 等社媒账号？',
    answer:
      '进入「账号管理」添加账号，并按平台要求完成官方授权。当前项目是交互原型，账号授权和发布为模拟流程；正式服务需接入相应平台的 OAuth 与发布接口。请勿在演示流程中输入真实社媒密码。',
    link: { label: '查看账号管理', to: '/accounts' },
  },
  {
    question: '是否支持视频和图文发布？',
    answer:
      '产品工作流支持管理视频和图文发布任务，选择目标账号并安排立即或定时发布。不同平台对内容类型、格式与时长有不同要求，可用能力以对应平台的实际接入为准。',
  },
  {
    question: 'AI 视频创作如何消耗积分？',
    answer:
      '积分用于 AI 创作等服务，实际消耗以创作任务提交时显示的费用为准。你可以在个人中心查看余额，在积分充值页面查看可用档位。当前原型中的生成和计费均为演示。',
    link: { label: '查看积分充值', to: '/purchase?tab=credits' },
  },
  {
    question: '不同套餐有什么区别？',
    answer:
      '现有套餐分为个人版与团队版，不同档位的积分额度、账号权益和协作能力有所区别。团队版按所选席位计算价格与积分；具体权益、价格和有效期请查看当前套餐页。',
    link: { label: '查看价格套餐', to: '/purchase' },
  },
  {
    question: '是否支持团队成员协作？',
    answer:
      '支持团队成员邀请、项目分工和权限管理。你可以按项目分配账号与资源，协同开展创作和发布；可用席位与权益以所选套餐为准。',
    link: { label: '查看团队工作空间', to: '/team' },
  },
  {
    question: '如何查看账号和作品数据？',
    answer:
      '进入「数据分析」，查看作品播放和互动表现、账号运营数据及趋势，并通过对比分析为下一轮内容创作提供参考。当前页面中的数据为产品演示数据。',
    link: { label: '查看数据分析', to: '/analytics' },
  },
  {
    question: '必须从零开始制作内容吗？',
    answer:
      '不必。你可以使用已有产品信息、图片、素材或参考灵感开展创作，也可以在专家模式中逐步确认脚本与分镜。AI 辅助创作的内容仍需由你审核后使用。',
  },
  {
    question: '数据分析可以保证内容增长吗？',
    answer:
      '数据用于辅助复盘与创作决策，不保证播放量或转化结果。页面中的界面和数字为示意，实际表现取决于内容、受众与平台反馈。',
  },
];
