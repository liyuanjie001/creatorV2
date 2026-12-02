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
  expect(ad.text()).toContain('AI 创作视频，5 平台矩阵分发');
  expect(ad.text()).toContain('RoxyStudio');
  expect(ad.text()).toContain('创作 · 分发 · 数据复盘，让内容持续进阶');
  expect(ad.find('.roxy-ad-button').text()).toBe('查看详情');
  expect(ad.attributes('aria-label')).toBe('了解 RoxyStudio：AI 创作视频，5 平台矩阵分发');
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
  expect(app.find('h1').text().replace(/\s+/g, '')).toBe('出海内容宣发平台');
  expect(app.find('.roxy-hero h2').text()).toBe('AI 视频创作与海外社媒账号矩阵运营平台');
  expect(app.find('.page-transition').text()).toContain('从内容创作到矩阵分发，');
  expect(app.find('.page-transition strong').text()).toBe('串联出海增长的完整工作流。');
  expect(app.findAll('.platform-row')).toHaveLength(5);
  for (const name of ['TikTok', 'YouTube', 'Instagram', 'Facebook', 'X (Twitter)']) {
    expect(app.find('#distribution .product-preview').text()).toContain(name);
  }
  expect(app.find('#analytics .product-preview').text()).toContain('示例数据');
  expect(app.find('.roxy-feedback-loop').text()).toContain('数据回到创作，增长形成闭环');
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

test('官网首屏说明目标用户与一站式服务，保留出海内容宣发 slogan 和环绕式连接展示', async () => {
  const { app, router } = await open('/roxy-website-demo');
  const hero = app.find('.roxy-hero');
  expect(hero.find('[role="tablist"]').exists()).toBe(false);
  expect(hero.find('.product-preview').exists()).toBe(false);
  expect(hero.find('.roxy-workflow').exists()).toBe(false);
  expect(hero.find('.hero-capabilities').exists()).toBe(false);
  expect(hero.findAll('.hero-metric dt').map((item) => item.text())).toEqual([
    '管理账号',
    '发布内容',
    '内容播放',
    '内容互动率',
  ]);
  expect(hero.findAll('.hero-metric dd').map((item) => item.text().replace(/\s+/g, ''))).toEqual([
    '24个',
    '128条',
    '1.2M次',
    '8.6%',
  ]);
  const description = hero.find('.roxy-hero-description').text();
  expect(description).toContain('面向希望通过视频内容触达海外消费者的企业和个人');
  expect(description).toContain('助力流量获取、品牌建设与销售转化');
  expect(description).toContain('从 AI 内容创作、多账号管理，到社媒发布与数据分析，提供一站式服务');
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
    expect(section.findAll('.feature-points li')).toHaveLength(3);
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
