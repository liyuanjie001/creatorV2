import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { createMemoryHistory } from 'vue-router';
import App from '@/App.vue';
import { createAppRouter } from '@/router';
import { ACCESS_STORAGE_KEY } from '@/lib/access';
import { identityService } from '@/services/identity';

let wrapper: VueWrapper | undefined;

beforeEach(() => {
  localStorage.clear();
  identityService.demo();
  localStorage.setItem(ACCESS_STORAGE_KEY, __ACCESS_PASSWORD_HASH__);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

async function open(path: string) {
  const router = createAppRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, { attachTo: document.body, global: { plugins: [router] } });
  await flushPromises();
  return { app: wrapper, router };
}

test('Roxy 浏览器演示独立全屏呈现，广告可打开官网演示，窗口管理仍保留', async () => {
  const { app, router } = await open('/roxy-browser-demo');

  expect(app.find('main.roxy-browser-demo').exists()).toBe(true);
  expect(app.find('.mac-menu-bar').exists()).toBe(true);
  expect(app.find('.mac-app-window').exists()).toBe(true);
  expect(app.find('.mac-dock').exists()).toBe(true);
  expect(app.find('aside.roxy-side-nav').exists()).toBe(true);
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  expect(app.findAll('.roxy-window-table tbody tr')).toHaveLength(4);

  const ad = app.find('.roxy-ad-slot');
  expect(ad.text()).toContain('出海增长工作台');
  expect(ad.text()).toContain('RoxyStudio');
  expect(ad.text()).toContain('多账号管理 · 矩阵分发 · 数据分析');
  expect(ad.find('.roxy-ad-button').text()).toBe('查看详情');
  expect(ad.attributes('aria-label')).toBe('了解 RoxyStudio：出海增长工作台');
  expect(ad.findAll('button, a')).toHaveLength(0);
  const pushSpy = vi.spyOn(router, 'push');
  await ad.trigger('click', { button: 0 });
  expect(pushSpy).toHaveBeenCalledWith('/roxy-website-demo');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo'));
  await flushPromises();
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');
  expect(app.find('main.roxy-website').exists()).toBe(true);

  await router.push('/roxy-browser-demo');
  await flushPromises();
  const windowManager = app.find('.roxy-side-nav button[aria-current="page"]');
  const managerPush = vi.spyOn(router, 'push');
  await windowManager.trigger('click');
  expect(managerPush).toHaveBeenCalledWith('/roxy');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy'));
  await flushPromises();
  expect(app.text()).toContain('窗口管理');
});

test('官网展示内容增长四步闭环，免费试用入口指向注册模式', async () => {
  const { app, router } = await open('/roxy-website-demo');

  expect(app.find('main.roxy-website').exists()).toBe(true);
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  expect(app.find('h1').text().replace(/\s+/g, '')).toBe('出海增长工作台');
  expect(app.find('.roxy-site-footer').text()).toContain('出海增长工作台');
  expect(app.find('.roxy-hero h2').text()).toBe('AI 视频创作与海外社媒账号矩阵运营平台');
  expect(app.find('.roxy-hero').element.nextElementSibling?.id).toBe('product-showcase');
  expect(app.find('#product-showcase [role="tablist"]').exists()).toBe(true);
  expect(app.find('.page-transition').text()).toContain('从内容创作到矩阵分发，');
  expect(app.find('.page-transition strong').text()).toBe('串联出海增长的完整工作流。');
  expect(app.findAll('.platform-row')).toHaveLength(5);
  for (const name of ['TikTok', 'YouTube', 'Instagram', 'Facebook', 'X (Twitter)']) {
    expect(app.find('#distribution .product-preview').text()).toContain(name);
  }
  expect(app.find('#analytics .product-preview').text()).toContain('示例数据');
  expect(app.find('.roxy-feedback-loop').text()).toContain('数据回到创作，增长形成闭环');
  const bottomTrial = app.get('.roxy-feedback-loop .loop-trial-button');
  expect(bottomTrial.text()).toBe('立即试用');
  expect(bottomTrial.attributes('href')).toBe('/auth?mode=register');
  expect(app.find('.roxy-preview-note').exists()).toBe(false);
  expect(app.find('.roxy-bottom-cta').exists()).toBe(false);
  expect(app.text()).not.toContain('平台支持及可用功能以实际服务为准');
  expect(app.text()).not.toContain('开始你的内容增长');
  expect(app.text()).not.toContain('1800');
  expect(app.find('.roxy-hero-buttons').findAll('a')).toHaveLength(1);
  expect(app.find('.roxy-hero-buttons a').text()).toBe('免费试用');
  expect(app.text()).not.toContain('了解四步流程');

  const trial = app.findAll('a').find((link) => link.text().includes('免费试用'));
  const trialHref = trial?.attributes('href');
  expect(trialHref).toBe('/auth?mode=register');
  if (!trialHref) throw new Error('免费试用注册链接不存在');

  await router.push(trialHref);
  await flushPromises();
  expect(router.currentRoute.value.path).toBe('/auth');
  expect(router.currentRoute.value.query.mode).toBe('register');
  expect(app.text()).toContain('创建帐号');
  expect(app.text()).toContain('注册并进入');
});

test('官网爆款搜索后点击复刻，进入登录页而非创作页', async () => {
  const { app, router } = await open('/roxy-website-demo');
  await app.get('#showcase-tab-viral').trigger('click');
  await app.get('input[aria-label="搜索爆款视频"]').setValue('美甲');
  expect(app.findAll('.explorer-card')).toHaveLength(1);
  await app.get('.explorer-remake').trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/auth'));
  await flushPromises();
  expect(router.currentRoute.value.query.mode).toBe('login');
  expect(app.get('h1').text()).toBe('登录');
});

test('第一个功能板块改为复刻爆款，保留顶部首屏和其他流程', async () => {
  const { app } = await open('/roxy-website-demo');
  const section = app.find('#creation');
  expect(app.findAll('.roxy-feature-section')[0]!.attributes('id')).toBe('creation');
  expect(section.find('h2').text().replace(/\s+/g, '')).toBe('降低创作成本，让好创意更快验证。');
  expect(section.find('.feature-eyebrow').text()).toBe('01 / VIRAL VIDEO REMAKE');
  expect(section.find('.feature-description').text()).toBe(
    '借鉴 TikTok 爆款结构，减少从零策划的投入，把预算留给创意验证。',
  );
  expect(section.find('.feature-points').exists()).toBe(false);
  expect(section.find('.creation-layout').exists()).toBe(false);
  expect(section.text()).not.toContain('一个产品想法');
  expect(section.find('.preview-heading').text()).toContain('复刻爆款');
  expect(section.find('.preview-heading small').text()).toBe('示例数据');
  expect(section.find('.viral-filters').text()).toContain('品类');
  expect(section.find('.viral-filters').text()).toContain('国家/地区');
  expect(section.find('.viral-filters').text()).toContain('TikTok');
  expect(section.findAll('.viral-video-card')).toHaveLength(2);
  for (const card of section.findAll('.viral-video-card')) {
    expect(card.findAll('dt').map((item) => item.text())).toEqual(['浏览量', '销量', '销售额']);
    expect(card.findAll('dd').every((item) => item.text().length > 0)).toBe(true);
    expect(card.find('.viral-card-actions').text()).toContain('收藏灵感');
    expect(card.find('.viral-card-actions').text()).toContain('一键翻拍');
  }
  expect(app.find('.roxy-site-nav a[href="#creation"]').text()).toBe('复刻爆款');
  expect(app.find('.roxy-feedback-loop').text()).toContain('复刻爆款');
  expect(app.find('.roxy-hero h1').text().replace(/\s+/g, '')).toBe('出海增长工作台');
  expect(app.find('#distribution .publish-metrics').exists()).toBe(true);
});

test('四步工作流用前后对比呈现用户收益，并明确标注测算口径', async () => {
  const { app } = await open('/roxy-website-demo');
  const scenarios = [
    { id: 'creation', before: '¥500', after: '¥200', result: '60%', label: '单条制作成本' },
    { id: 'distribution', before: '5次', after: '1次', result: '80%', label: '发布提交次数' },
    { id: 'analytics', before: '60分钟', after: '10分钟', result: '83%', label: '每次报表整理用时' },
    { id: 'insights', before: '10%', after: '20%', result: '2×', label: '有效内容占比' },
  ];
  expect(app.findAll('.feature-outcomes')).toHaveLength(4);
  for (const scenario of scenarios) {
    const section = app.get(`section#${scenario.id}`);
    const outcomes = section.get('.feature-outcomes');
    expect(outcomes.attributes('aria-describedby')).toBe(`outcome-note-${scenario.id}`);
    expect(outcomes.get('.outcome-heading').text()).toContain('能为你带来什么');
    expect(outcomes.get('.outcome-example').text()).toBe('测算示例 · 非实际效果');
    expect(outcomes.get('.outcome-comparison dt').text()).toBe(scenario.label);
    expect(outcomes.get('.outcome-before').text()).toBe(scenario.before);
    expect(outcomes.get('.outcome-after').text()).toBe(scenario.after);
    expect(outcomes.get('.outcome-gain dd').text()).toBe(scenario.result);
    expect(outcomes.get('.outcome-note').attributes('id')).toBe(`outcome-note-${scenario.id}`);
    expect(outcomes.get('.outcome-note').text().length).toBeGreaterThan(30);
    expect(section.find('.feature-cta').exists()).toBe(true);
    expect(section.find('.product-preview').exists()).toBe(true);
  }
  expect(app.get('#creation .outcome-note').text()).toContain('同等交付标准');
  expect(app.get('#creation .outcome-note').text()).toContain('不保证爆款');
  expect(app.get('#distribution .outcome-note').text()).toContain('不含适配与审核');
  expect(app.get('#distribution .outcome-note').text()).toContain('实际支持以接入服务为准');
  expect(app.get('#analytics .outcome-note').text()).toContain('同范围报表');
  expect(app.get('#insights .outcome-note').text()).toContain('两轮各发布 20 条内容');
  expect(app.get('#insights .outcome-note').text()).toContain('达标数由 2 条增至 4 条');
  expect(app.get('#insights .outcome-note').text()).toContain('非实际效果或收益承诺');
});

test('工作流精简为一句说明，测算口径默认收起且可展开', async () => {
  const { app } = await open('/roxy-website-demo');
  for (const section of app.findAll('.roxy-feature-section')) {
    expect(section.get('.feature-description').text().length).toBeLessThanOrEqual(45);
    expect(section.find('.feature-points').exists()).toBe(false);
    expect(section.findAll('.feature-copy > p')).toHaveLength(1);
    const details = section.get('.outcome-details');
    const disclosure = details.element as HTMLDetailsElement;
    expect(disclosure.open).toBe(false);
    expect(details.get('summary').text()).toBe('查看测算口径');
    expect(section.get('.outcome-example').text()).toBe('测算示例 · 非实际效果');
    await details.get('summary').trigger('click');
    expect(disclosure.open).toBe(true);
    expect(details.get('.outcome-note').text().length).toBeGreaterThan(30);
    await details.get('summary').trigger('click');
    expect(disclosure.open).toBe(false);
  }
});

const featureActions = [
  { section: 'creation', label: '一键翻拍爆款', to: '/inspiration' },
  { section: 'distribution', label: '添加社媒账号', to: '/accounts' },
  { section: 'analytics', label: '查看内容数据', to: '/analytics?tab=content' },
  { section: 'insights', label: '开启数据分析', to: '/analytics?tab=compare&dimension=video' },
];

test('官网四个功能板块各展示一个工作台入口', async () => {
  const { app } = await open('/roxy-website-demo');
  expect(app.findAll('.roxy-feature-section .feature-cta')).toHaveLength(4);
  for (const action of featureActions) {
    const buttons = app.get(`section#${action.section} .feature-copy`).findAll('a');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]!.text()).toBe(action.label);
    expect(buttons[0]!.attributes('href')).toBe(action.to);
  }
});

test.each(featureActions)('$label 跳转对应工作台功能', async ({ section, to }) => {
  const { app, router } = await open('/roxy-website-demo');
  await app.get(`section#${section} .feature-cta`).trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.fullPath).toBe(to), { timeout: 10000 });
  await flushPromises();
  expect(app.find('main.roxy-website').exists()).toBe(false);
});

test.each(featureActions)('$label 未登录时保留工作台目标地址', async ({ section, to }) => {
  const { app, router } = await open('/roxy-website-demo');
  identityService.logout();
  await app.get(`section#${section} .feature-cta`).trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/auth'));
  expect(router.currentRoute.value.query.redirect).toBe(to);
});

test('多平台发布示意展示汇总和各平台曝光互动，且明确标注示例数据', async () => {
  const { app } = await open('/roxy-website-demo');
  const preview = app.find('#distribution .product-preview');
  expect(preview.find('.preview-heading small').text()).toBe('近 7 天 · 示例数据');
  expect(preview.findAll('.publish-metrics dt').map((item) => item.text())).toEqual([
    '总曝光',
    '总互动',
    '互动率',
  ]);
  const expected = [
    ['TikTok', '5.82万', '4,260'],
    ['YouTube', '3.26万', '1,980'],
    ['Instagram', '2.18万', '1,580'],
    ['Facebook', '9,700', '630'],
    ['X (Twitter)', '6,100', '410'],
  ];
  const rows = preview.findAll('.platform-row');
  expect(rows).toHaveLength(5);
  rows.forEach((row, index) => {
    expect(row.find('b').text()).toBe(expected[index]![0]);
    expect(row.findAll('.platform-performance dt').map((item) => item.text())).toEqual(['曝光', '互动']);
    expect(row.findAll('.platform-performance dd').map((item) => item.text())).toEqual(
      expected[index]!.slice(1),
    );
    expect(row.find('.platform-performance').attributes('aria-label')).toBe(
      `${expected[index]![0]} 发布效果`,
    );
  });
  const parseCount = (text: string) => Number(text.replace(/[,万]/g, '')) * (text.includes('万') ? 10000 : 1);
  const sum = (column: number) =>
    rows.reduce(
      (total, row) => total + parseCount(row.findAll('.platform-performance dd')[column]!.text()),
      0,
    );
  const metrics = preview.findAll('.publish-metrics dd');
  const metricValue = (index: number) => metrics[index]!.element.childNodes[0]!.textContent!.trim();
  expect(metricValue(0)).toBe('12.84万');
  expect(metricValue(1)).toBe('8,860');
  expect(metricValue(2)).toBe('6.9%');
  expect(parseCount(metricValue(0))).toBe(sum(0));
  expect(parseCount(metricValue(1))).toBe(sum(1));
  expect(metricValue(2)).toBe(`${((sum(1) / sum(0)) * 100).toFixed(1)}%`);
  expect(preview.text()).toContain('点赞 · 评论 · 分享 · 收藏');
  expect(preview.find('.publish-cover').exists()).toBe(true);
  expect(preview.find('.schedule-card').exists()).toBe(true);
  expect(preview.find('.publish-note').text()).toBe('平台接入与发布能力以实际开通服务为准');
  expect(app.findAll('.publish-metrics')).toHaveLength(1);
});

test('官网首屏说明目标用户与一站式服务，保留出海增长工作台 slogan 和环绕式连接展示', async () => {
  const { app, router } = await open('/roxy-website-demo');
  const hero = app.find('.roxy-hero');
  expect(hero.find('[role="tablist"]').exists()).toBe(false);
  expect(hero.find('.product-preview').exists()).toBe(false);
  expect(hero.find('.roxy-workflow').exists()).toBe(false);
  expect(hero.find('.hero-capabilities').exists()).toBe(false);
  expect(hero.findAll('.hero-metric dt').map((item) => item.text())).toEqual([
    '服务品牌与团队',
    '累计发布视频',
    '累计内容曝光',
    '平均内容互动率',
  ]);
  expect(hero.findAll('.hero-metric dd').map((item) => item.text().replace(/\s+/g, ''))).toEqual([
    '2,000+',
    '100万+',
    '10亿+',
    '8.6%',
  ]);
  expect(hero.findAll('.metric-value')).toHaveLength(4);
  expect(hero.get('#hero-data-title').text()).toBe('平台服务概览');
  expect(hero.get('.hero-metrics').attributes('aria-describedby')).toBe('hero-metrics-note');
  expect(hero.get('#hero-metrics-note').text()).toBe('数据仅为展示示例，非平台实际运营统计');
  expect(hero.findAll('.hero-metric dt .metric-icon')).toHaveLength(4);
  const description = hero.find('.roxy-hero-description').text();
  expect(description).toContain('面向希望通过视频内容触达海外消费者的企业和个人');
  expect(description).toContain('助力流量获取、品牌建设与销售转化');
  expect(description).toContain('从 AI 内容创作到社媒矩阵发布与数据分析，提供一站式服务');
  expect(description).not.toContain('从日常运营到效果复盘');
  expect(hero.find('.hero-audience').text()).toBe('为出海企业、品牌团队与个人创作者打造');
  expect(hero.find('.showcase-caption').exists()).toBe(false);
  expect(hero.find('.data-example-badge').text()).toBe('示例数据');
  expect(hero.find('.network-orbits').attributes('aria-hidden')).toBe('true');
  expect(hero.findAll('.orbit-track')).toHaveLength(2);
  expect(hero.find('.data-brand strong').text()).toBe('RoxyStudio');
  expect(hero.findAll('.network-label').map((label) => label.text())).toEqual([
    '连接你的账号',
    '连接全球平台',
  ]);
  expect(hero.findAll('.network-accounts .network-node')).toHaveLength(3);
  expect(
    hero.findAll('.network-platforms .network-node').map((item) => item.find('span:last-child').text()),
  ).toEqual(['TikTok', 'Instagram', 'Facebook', 'YouTube', 'X']);
  expect(hero.find('.network-platforms .platform-youtube').text()).toBe('▶');
  expect(hero.find('.network-platforms .platform-x').text()).toBe('𝕏');
  expect(hero.find('.hero-data-panel').attributes('aria-labelledby')).toBe('hero-data-title');
  expect(hero.find('.hero-scene').exists()).toBe(false);
  expect(hero.text()).not.toContain('TikTok Shop Partner');
  expect(hero.text()).not.toContain('200,000+');
  expect(hero.text()).not.toContain('5 平台工作流');
  expect(app.findAll('.roxy-site-nav a').map((link) => link.attributes('href'))).toEqual([
    '#distribution',
    '#analytics',
    '#insights',
    '#creation',
    '#faq',
  ]);
  for (const id of ['creation', 'distribution', 'analytics', 'insights']) {
    const section = app.find(`section#${id}`);
    expect(section.classes()).toContain('roxy-feature-section');
    expect(section.find('h2').exists()).toBe(true);
    expect(section.find('.feature-points').exists()).toBe(false);
    expect(section.find('.feature-outcomes').exists()).toBe(true);
    expect(section.find('.product-preview').exists()).toBe(true);
  }
  expect(app.findAll('.roxy-feature-section')).toHaveLength(4);
  expect(app.findAll('.product-preview')).toHaveLength(4);
  expect(app.findAll('.faq-list details')).toHaveLength(4);
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');
});

test('官网移除首屏补充说明、各功能板块下一步链接和图下注释', async () => {
  const { app, router } = await open('/roxy-website-demo');
  expect(app.find('.showcase-caption').exists()).toBe(false);
  expect(app.find('.feature-next').exists()).toBe(false);
  expect(app.find('.feature-note').exists()).toBe(false);
  expect(app.text()).not.toContain('也支持 AI 视频创作，为你的矩阵运营补充内容灵感');
  expect(app.text()).not.toContain('下一步：');
  expect(app.text()).not.toContain('带着经验，回到 AI 创作');
  expect(app.text()).not.toContain('让每一次内容投入，都留下可以复盘的记录');
  expect(app.findAll('.roxy-feature-section .product-preview')).toHaveLength(4);
  expect(app.find('.data-example-badge').text()).toBe('示例数据');
  expect(app.find('#faq').text()).toContain('具体账号授权、内容类型及发布能力以实际接入服务为准');
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');
});

test('官网流程导航滚动到对应模块，不改变应用路由，移动菜单可关闭', async () => {
  const { app, router } = await open('/roxy-website-demo');
  const scroll = vi.fn();
  const creation = app.find('#creation').element;
  Object.defineProperty(creation, 'scrollIntoView', { value: scroll, configurable: true });

  await app.find('.roxy-site-nav a[href="#creation"]').trigger('click');
  expect(scroll).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');

  const menu = app.find('.roxy-mobile-menu');
  await menu.trigger('click');
  expect(menu.attributes('aria-expanded')).toBe('true');
  expect(app.find('.roxy-mobile-nav').exists()).toBe(true);
  await app.find('.roxy-mobile-nav a[href="#creation"]').trigger('click');
  expect(scroll).toHaveBeenCalledTimes(2);
  expect(app.find('.roxy-mobile-nav').exists()).toBe(false);
  expect(menu.attributes('aria-expanded')).toBe('false');
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');

  for (const link of app.findAll('.roxy-site-nav a')) {
    expect(app.find(link.attributes('href')!).exists()).toBe(true);
  }
});

test('推广计划由留白分隔线独立分组，并使用彩色图标', async () => {
  const { app } = await open('/');
  const separator = app.find('[role="separator"][aria-label="推广计划分隔线"]');
  const promotion = app.find('nav a[aria-label="推广计划"]');

  expect(separator.exists()).toBe(true);
  expect(separator.classes()).toContain('my-3');
  expect(separator.element.nextElementSibling).toBe(promotion.element);
  expect(promotion.find('svg').classes()).toContain('text-orange-500');
  expect(promotion.find('svg').classes()).toContain('fill-orange-100');
});

test('左下角演示面板的 Roxy 选项打开各自的应用内演示页', async () => {
  const { app, router } = await open('/');

  expect(app.find('aside[aria-label="一级导航"] button[aria-label="演示"]').exists()).toBe(true);
  expect(app.find('header button[aria-label="演示"]').exists()).toBe(false);
  expect(app.find('aside[aria-label="一级导航"] button[aria-label="新手引导"]').exists()).toBe(false);
  await app.find('button[aria-label="演示"]').trigger('click');
  expect(
    app
      .find('[role="dialog"]')
      .findAll('button')
      .some((item) => item.text().includes('新手引导')),
  ).toBe(true);
  const browserOption = app
    .find('[role="dialog"]')
    .findAll('button')
    .find((item) => item.text().includes('Roxy 浏览器'));
  expect(browserOption).toBeDefined();
  await browserOption!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-browser-demo'));
  await flushPromises();
  expect(app.find('main.roxy-browser-demo').exists()).toBe(true);

  await router.push('/');
  await flushPromises();
  await app.find('button[aria-label="演示"]').trigger('click');
  const websiteOption = app
    .find('[role="dialog"]')
    .findAll('button')
    .find((item) => item.text().includes('Roxy 官网'));
  expect(websiteOption).toBeDefined();
  await websiteOption!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo'));
  await flushPromises();
  expect(app.find('main.roxy-website').exists()).toBe(true);
});
