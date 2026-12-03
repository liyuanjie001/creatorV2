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
    .find((item) => item.text().includes('Roxy 官网（2）'));
  expect(websiteOption).toBeDefined();
  await websiteOption!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo'));
  await flushPromises();
  expect(app.find('main.roxy-website').exists()).toBe(true);
});

test('两个官网保留独立入口，官网（1）更新文案和转化板块并保留原有演示', async () => {
  const { app, router } = await open('/');
  await app.get('button[aria-label="演示"]').trigger('click');
  const options = app.get('[role="dialog"]').findAll('button');
  const original = options.find((item) => item.text().includes('Roxy 官网（1）'));
  expect(original).toBeDefined();
  expect(options.some((item) => item.text().includes('Roxy 官网（2）'))).toBe(true);
  await original!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo-1'));
  await flushPromises();
  expect(app.get('h1').text().replace(/\s+/g, '')).toBe('AI驱动的一站式海外社媒营销平台');
  expect(app.findAll('.feature-benefits')).toHaveLength(4);
  expect(app.find('.roxy-feedback-loop').exists()).toBe(false);
  expect(app.get('.workflow-section').element.nextElementSibling).toBe(app.get('#testimonials').element);
  expect(app.get('#testimonials').element.nextElementSibling).toBe(app.get('#audiences').element);
  expect(
    app.findAll('#testimonials .testimonial-group:not([aria-hidden]) .testimonial-card:not([aria-hidden])'),
  ).toHaveLength(8);
  expect(app.findAll('.network-platforms .network-node')).toHaveLength(5);
  expect(app.findAll('.audience-card')).toHaveLength(4);
  expect(app.findAll('.faq-list details')).toHaveLength(5);
  expect(app.find('.roxy-bottom-cta').exists()).toBe(true);
  expect(app.get('#creation h2').text()).toContain('更快出内容，');
  expect(app.get('#distribution h2').text().replace(/\s+/g, '')).toBe(
    '更易管账号，一个后台统筹多平台账号矩阵',
  );
  expect(app.get('#analytics h2').text()).toContain('一个产品，铺开五大社媒声量');
  expect(app.get('#insights h2').text()).toContain('用数据看清效果');
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  await router.push('/roxy-website-demo');
  await flushPromises();
  expect(app.get('h1').text().replace(/\s+/g, '')).toBe('AI视频创作与海外社媒矩阵运营平台');
  expect(app.find('.roxy-bottom-cta').exists()).toBe(true);
});

test('官网（1）工作流删除测算示例，用简短产品价值替代假设收益', async () => {
  const { app } = await open('/roxy-website-demo-1');
  const benefits = [
    { id: 'creation', labels: ['批量生成视频与图文', '减少重复内容制作'] },
    { id: 'distribution', labels: ['统一管理多平台矩阵', '规模化发布扩大覆盖'] },
    { id: 'analytics', labels: ['一份内容分发五大平台', '按目标市场安排发布'] },
    { id: 'insights', labels: ['多平台数据集中查看', '看清曝光与互动表现'] },
  ];

  for (const benefit of benefits) {
    const section = app.get(`#${benefit.id}`);
    expect(section.find('.feature-eyebrow').exists()).toBe(false);
    expect(
      section
        .get('.feature-benefits')
        .findAll('li')
        .map((item) => item.text()),
    ).toEqual(benefit.labels);
    expect(section.find('.feature-outcomes').exists()).toBe(false);
    expect(section.find('.outcome-details').exists()).toBe(false);
    expect(section.get('.feature-copy').text()).not.toMatch(/测算|60%|80%|83%|2×|¥500|¥200/);
    expect(section.find('.feature-cta').exists()).toBe(true);
    expect(section.find('.feature-demo').exists()).toBe(true);
  }
});

test('官网（1）整页移除主标题上方的装饰性小标题，保留内容与演示', async () => {
  const { app } = await open('/roxy-website-demo-1');
  expect(app.find('[class*="eyebrow"]').exists()).toBe(false);
  expect(app.get('#hero-title').text()).toContain('海外社媒营销平台');
  for (const id of ['product-demo-title', 'workflow-title', 'audience-title', 'faq-title', 'cta-title']) {
    expect(app.get(`#${id}`).text()).not.toBe('');
  }
  expect(app.findAll('.feature-demo')).toHaveLength(4);
  expect(app.findAll('#testimonials .testimonial-track')).toHaveLength(2);
});

test('官网（1）底部转化标题保持完整单行，不含强制换行', async () => {
  const { app } = await open('/roxy-website-demo-1');
  const title = app.get('#cta-title');
  expect(title.text()).toBe('用 AI，让出海社媒增长更简单');
  expect(title.find('br').exists()).toBe(false);
});

test('官网（1）工作流总标题统领四个功能板块，并突出增长全流程', async () => {
  const { app } = await open('/roxy-website-demo-1');
  const workflow = app.get('.workflow-section');
  expect(workflow.attributes('aria-labelledby')).toBe('workflow-title');
  expect(workflow.get('.page-transition > h2').text().replace(/\s+/g, '')).toBe('从内容生产到运营复盘，串联增长全流程');
  expect(workflow.get('#workflow-title span').text()).toBe('增长全流程');
  expect(workflow.findAll('.roxy-feature-section').map((section) => section.attributes('id'))).toEqual([
    'creation',
    'distribution',
    'analytics',
    'insights',
  ]);
  expect(workflow.get('.page-transition').element.nextElementSibling).toBe(workflow.get('#creation').element);
});

test('官网（1）首个工作流文案与爆款复刻演示一致，创作入口保持可用', async () => {
  const { app, router } = await open('/roxy-website-demo-1');
  const creation = app.get('#creation');
  expect(creation.find('.feature-eyebrow').exists()).toBe(false);
  expect(creation.get('h2').text().replace(/\s+/g, '')).toBe('更快出内容，AI批量生成，缩短内容创作周期');
  expect(creation.get('.feature-description').text()).toBe(
    '参考热门内容结构，结合产品卖点，用 AI 批量生成视频与图文，让创意更快变成可发布的营销素材。',
  );
  expect(creation.get('.feature-demo').text()).toContain('复刻爆款');
  expect(creation.get('.feature-cta').text()).toContain('从爆款开始创作');
  expect(creation.get('.feature-cta').attributes('href')).toBe(router.resolve('/inspiration').href);
});

test('官网（1）矩阵分发文案突出统一账号管理与规模化发布，保留账号连接入口', async () => {
  const { app, router } = await open('/roxy-website-demo-1');
  const distribution = app.get('#distribution');
  expect(distribution.get('h2').text().replace(/\s+/g, '')).toBe('更易管账号，一个后台统筹多平台账号矩阵');
  expect(distribution.get('.feature-description').text()).toBe(
    '一个后台统筹 TikTok、YouTube、Instagram、Facebook 和 X 的账号与发布任务，减少平台切换和协作成本，规模化分发优质内容。',
  );
  expect(distribution.get('.feature-cta').attributes('href')).toBe(router.resolve('/accounts').href);
});

test('官网（1）矩阵工作流展示五个平台的账号管理，支持筛选与搜索', async () => {
  const { app } = await open('/roxy-website-demo-1');
  const distribution = app.get('#distribution');
  expect(distribution.get('.preview-heading').text()).toContain('社媒账号管理');
  expect(distribution.find('.publish-layout').exists()).toBe(false);
  expect(distribution.findAll('.account-matrix-table tbody tr')).toHaveLength(5);
  expect(
    distribution.findAll('.account-matrix-table tbody tr').map((row) => row.findAll('td')[1]!.text()),
  ).toEqual(['TikTok', 'YouTube', 'Instagram', 'Facebook', 'X']);
  expect(distribution.get('.account-example-note').text()).toContain('均为示例');

  const filters = distribution.findAll('.account-filters button');
  await filters.find((button) => button.text() === 'Facebook')!.trigger('click');
  expect(distribution.findAll('.account-matrix-table tbody tr')).toHaveLength(1);
  expect(distribution.get('.account-matrix-table tbody').text()).toContain('品牌海外社群');
  await filters[0]!.trigger('click');
  const search = distribution.get('input[aria-label="搜索账号矩阵示例"]');
  await search.setValue('英国');
  expect(distribution.findAll('.account-matrix-table tbody tr')).toHaveLength(1);
  expect(distribution.get('.account-matrix-table tbody').text()).toContain('Instagram');
  await search.setValue('未匹配的账号');
  expect(distribution.findAll('.account-matrix-table tbody tr')).toHaveLength(0);
  expect(distribution.get('.account-empty').text()).toContain('没有匹配的账号');
  await search.setValue('');
  expect(distribution.findAll('.account-matrix-table tbody tr')).toHaveLength(5);
});

test('官网（1）第三步展示矩阵发布，第四步展示数据分析，文案和入口与演示一致', async () => {
  const { app, router } = await open('/roxy-website-demo-1');
  const publish = app.get('#analytics');
  expect(publish.get('h2').text().replace(/\s+/g, '')).toBe('更高分发效率，一个产品，铺开五大社媒声量');
  expect(publish.get('.feature-description').text()).toBe('放大优质内容覆盖面。');
  expect(publish.find('.scene-distribute .publish-layout').exists()).toBe(true);
  expect(publish.findAll('.platform-row')).toHaveLength(5);
  expect(publish.get('.exposure-trend figcaption').text()).toContain('发布后的曝光走势');
  expect(publish.get('.exposure-trend figcaption').text()).toContain('四周增长示意 · 示例数据');
  expect(publish.findAll('.exposure-weeks li').map((week) => week.text())).toEqual([
    '第1周100万',
    '第2周220万',
    '第3周460万',
    '第4周850万',
  ]);
  expect(app.findAll('.exposure-trend')).toHaveLength(1);
  expect(publish.get('.feature-cta').text()).toContain('开始矩阵发布');
  expect(publish.get('.feature-cta').attributes('href')).toBe(router.resolve('/tasks').href);

  const analytics = app.get('#insights');
  expect(analytics.get('h2').text().replace(/\s+/g, '')).toBe(
    '更准做优化，用数据看清效果让每轮运营可复盘、可迭代',
  );
  expect(analytics.get('.feature-headline-summary').text()).toBe('让每轮运营可复盘、可迭代');
  expect(analytics.find('.feature-description').exists()).toBe(false);
  expect(analytics.find('.scene-analytics .analytics-layout').exists()).toBe(true);
  expect(analytics.findAll('.metrics > div')).toHaveLength(3);
  expect(analytics.find('.bar-chart').exists()).toBe(true);
  expect(analytics.find('.insights-layout').exists()).toBe(false);
  expect(analytics.get('.feature-cta').attributes('href')).toBe(
    router.resolve('/analytics?tab=content').href,
  );
});

test('官网（2）不显示官网（1）新增的四周曝光趋势', async () => {
  const { app } = await open('/roxy-website-demo');
  expect(app.find('.exposure-trend').exists()).toBe(false);
});
