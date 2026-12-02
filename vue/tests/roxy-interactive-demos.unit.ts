import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { nextTick } from 'vue';
import RoxyAiDemo from '@/components/marketing/RoxyAiDemo.vue';
import RoxyWorkspaceDemo from '@/components/marketing/RoxyWorkspaceDemo.vue';

let wrapper: VueWrapper | undefined;
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('IntersectionObserver', undefined);
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
async function ai() {
  wrapper = mount(RoxyAiDemo);
  await nextTick();
  return wrapper;
}
function workspace(scene: 'accounts' | 'team' | 'publish' | 'analytics') {
  wrapper = mount(RoxyWorkspaceDemo, { props: { scene } });
  return wrapper;
}

test('AI 演示自动展开对话和分镜，支持暂停、继续、重播与卸载清理', async () => {
  const app = await ai();
  expect(app.get('.ai-conversation').attributes('data-phase')).toBe('0');
  await vi.advanceTimersByTimeAsync(1900);
  expect(app.get('.ai-conversation').attributes('data-phase')).toBe('1');
  await app.get('button[aria-label="暂停对话演示"]').trigger('click');
  await vi.advanceTimersByTimeAsync(4000);
  expect(app.get('.ai-conversation').attributes('data-phase')).toBe('1');
  await app.get('button[aria-label="继续对话演示"]').trigger('click');
  await vi.advanceTimersByTimeAsync(5700);
  expect(app.findAll('.ai-shots figure')).toHaveLength(3);
  expect(vi.getTimerCount()).toBe(0);
  await app.get('button[aria-label="重播对话演示"]').trigger('click');
  expect(app.get('.ai-conversation').attributes('data-phase')).toBe('0');
  expect(vi.getTimerCount()).toBe(1);
  app.unmount();
  wrapper = undefined;
  expect(vi.getTimerCount()).toBe(0);
});

test('AI 可输入想法得到明确标注的模拟回复，不发起网络请求', async () => {
  const fetchSpy = vi.spyOn(globalThis, 'fetch');
  const app = await ai();
  expect(app.get('button[type="submit"]').attributes('disabled')).toBeDefined();
  await app.get('#ai-demo-prompt').setValue('增加特写，节奏轻快');
  await app.get('form').trigger('submit');
  expect(app.text()).toContain('已记录你的调整方向「增加特写，节奏轻快」');
  expect(app.text()).toContain('未调用真实 AI 或生成视频');
  expect((app.get('input').element as HTMLInputElement).value).toBe('');
  expect(app.findAll('.ai-shots figure')).toHaveLength(3);
  expect(fetchSpy).not.toHaveBeenCalled();
});

test('AI 离开可见区域或隐藏页面时停止，减少动态效果时直接展示完整对话', async () => {
  let onIntersection: (entries: { isIntersecting: boolean }[]) => void = () => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof onIntersection) {
        onIntersection = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  const app = await ai();
  expect(vi.getTimerCount()).toBe(0);
  onIntersection([{ isIntersecting: true }]);
  await nextTick();
  expect(vi.getTimerCount()).toBe(1);
  onIntersection([{ isIntersecting: false }]);
  await nextTick();
  expect(vi.getTimerCount()).toBe(0);
  onIntersection([{ isIntersecting: true }]);
  await nextTick();
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
  document.dispatchEvent(new Event('visibilitychange'));
  await nextTick();
  expect(vi.getTimerCount()).toBe(0);
  app.unmount();
  wrapper = undefined;
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  const reduced = await ai();
  expect(reduced.findAll('.ai-shots figure')).toHaveLength(3);
  expect(vi.getTimerCount()).toBe(0);
});

test('账号演示可筛选、搜索并模拟连接新账号', async () => {
  const app = workspace('accounts');
  await app.findAll('.demo-tabs button')[1]!.trigger('click');
  expect(app.findAll('tbody tr')).toHaveLength(1);
  await app.get('input[aria-label="搜索演示账号"]').setValue('不存在');
  expect(app.findAll('tbody tr')).toHaveLength(0);
  const open = app.findAll('button').find((button) => button.text() === '连接账号')!;
  await open.trigger('click');
  await app.get('form input').setValue('海外品牌号');
  await app.get('form select').setValue('Facebook');
  await app.get('form').trigger('submit');
  expect(app.findAll('tbody tr')).toHaveLength(4);
  expect(app.text()).toContain('海外品牌号');
  expect(app.get('[role="status"]').text()).toContain('未进行真实平台授权');
});

test('团队演示可邀请成员并调整角色，不触发实际邀请', async () => {
  const app = workspace('team');
  await app
    .findAll('button')
    .find((button) => button.text() === '邀请成员')!
    .trigger('click');
  await app.get('form input').setValue('新创作者');
  await app.get('form select').setValue('运营者');
  await app.get('form').trigger('submit');
  expect(app.findAll('tbody tr')).toHaveLength(3);
  expect(app.get('[role="status"]').text()).toContain('未发送邀请邮件');
  await app.get('select[aria-label="新创作者的协作角色"]').setValue('管理员');
  expect(app.get('[role="status"]').text()).toContain('角色已在本地演示中更新');
});

test('发布演示支持作品选择、多个平台和即时或定时模拟发布', async () => {
  const app = workspace('publish');
  expect(app.get('.demo-toolbar button').attributes('disabled')).toBeDefined();
  await app.findAll('tbody input')[0]!.setValue(true);
  await app.get('.demo-toolbar button').trigger('click');
  await app.get('input[value="YouTube"]').setValue(true);
  await app.get('form').trigger('submit');
  expect(app.get('[role="status"]').text()).toContain('已模拟发布 1 条作品至 TikTok、YouTube');
  expect(app.findAll('tbody tr')[0]!.text()).toContain('已发布');
  await app.findAll('tbody button')[1]!.trigger('click');
  await app.get('form select').setValue('定时发布');
  await app.get('input[type="datetime-local"]').setValue('2026-12-10T10:00');
  await app.get('form').trigger('submit');
  expect(app.findAll('tbody tr')[1]!.text()).toContain('已排期');
  expect(app.get('[role="status"]').text()).toContain('未发送至社交平台');
});

test('数据演示切换账号周期与指标后，数值、图表、详情同步更新', async () => {
  const app = workspace('analytics');
  const initial = app.get('.analytics-metrics').text();
  const initialPoints = app.get('polyline').attributes('points');
  await app.get('select[aria-label="分析时间范围"]').setValue('30');
  expect(app.get('.analytics-metrics').text()).not.toBe(initial);
  expect(app.get('polyline').attributes('points')).not.toBe(initialPoints);
  await app.get('select[aria-label="分析账号"]').setValue('新品内容号');
  await app.findAll('.analytics-metrics button')[1]!.trigger('click');
  expect(app.get('.demo-chart strong').text()).toBe('点赞趋势');
  expect(app.get('svg[role="img"]').attributes('aria-label')).toContain('新品内容号近30天点赞');
  await app.findAll('tbody button')[0]!.trigger('click');
  expect(app.get('.demo-detail').text()).toContain('新品内容号近 30 天');
  await app.get('.demo-detail button').trigger('click');
  expect(app.find('.demo-detail').exists()).toBe(false);
});
