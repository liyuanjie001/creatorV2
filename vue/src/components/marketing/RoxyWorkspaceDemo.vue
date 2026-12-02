<script setup lang="ts">
import { computed, ref } from 'vue';
import { BarChart3, Check, Link2, Plus, Send, UsersRound, X } from 'lucide-vue-next';

defineProps<{ scene: 'accounts' | 'team' | 'publish' | 'analytics' }>();
const titles = { accounts: '账号管理', team: '团队协作', publish: '我的作品', analytics: '数据分析' };
const notice = ref('');
const platforms = ['TikTok', 'Instagram', 'Facebook', 'YouTube', 'X'];
const accounts = ref([
  { id: 1, name: '品牌主账号', platform: 'TikTok', market: '美国' },
  { id: 2, name: '新品内容号', platform: 'Instagram', market: '英国' },
  { id: 3, name: '品牌视频频道', platform: 'YouTube', market: '美国' },
]);
const platformFilter = ref('全部平台');
const accountSearch = ref('');
const filteredAccounts = computed(() =>
  accounts.value.filter(
    (account) =>
      (platformFilter.value === '全部平台' || platformFilter.value === account.platform) &&
      `${account.name} ${account.platform} ${account.market}`
        .toLowerCase()
        .includes(accountSearch.value.trim().toLowerCase()),
  ),
);
const binding = ref(false);
const accountName = ref('');
const newPlatform = ref('TikTok');
function bindAccount() {
  if (!accountName.value.trim()) return;
  accounts.value.push({
    id: accounts.value.length + 1,
    name: accountName.value.trim(),
    platform: newPlatform.value,
    market: '美国',
  });
  accountName.value = '';
  binding.value = false;
  platformFilter.value = '全部平台';
  accountSearch.value = '';
  notice.value = '模拟连接完成：账号已加入演示列表，未进行真实平台授权。';
}
const members = ref([
  { id: 1, name: '管理员', role: '所有者', project: '全部项目' },
  { id: 2, name: '内容创作者', role: '创作者', project: '新品推广' },
]);
const inviting = ref(false);
const memberName = ref('');
const memberRole = ref('创作者');
function inviteMember() {
  if (!memberName.value.trim()) return;
  members.value.push({
    id: members.value.length + 1,
    name: memberName.value.trim(),
    role: memberRole.value,
    project: '新品推广',
  });
  memberName.value = '';
  inviting.value = false;
  notice.value = '模拟邀请完成：成员已添加到演示团队，未发送邀请邮件。';
}
const works = ref([
  { id: 1, title: '新品日常 · 产品故事', image: 'cover-1.jpg', status: '未发布' },
  { id: 2, title: '护肤精华 · 质地特写', image: 'cover-2.jpg', status: '未发布' },
  { id: 3, title: '晨间仪式 · 使用场景', image: 'cover-3.jpg', status: '已发布' },
]);
const workFilter = ref('全部');
const workSearch = ref('');
const selectedWorks = ref<number[]>([]);
const visibleWorks = computed(() =>
  works.value.filter(
    (work) =>
      (workFilter.value === '全部' || work.status === workFilter.value) &&
      work.title.includes(workSearch.value.trim()),
  ),
);
const publishing = ref(false);
const publishPlatforms = ref(['TikTok']);
const publishMode = ref('立即发布');
const schedule = ref('');
function preparePublish(id?: number) {
  if (id !== undefined) selectedWorks.value = [id];
  if (!selectedWorks.value.length) return;
  publishing.value = true;
  notice.value = '';
}
function simulatePublish() {
  if (
    !selectedWorks.value.length ||
    !publishPlatforms.value.length ||
    (publishMode.value === '定时发布' && !schedule.value)
  )
    return;
  const count = selectedWorks.value.length;
  for (const work of works.value)
    if (selectedWorks.value.includes(work.id))
      work.status = publishMode.value === '定时发布' ? '已排期' : '已发布';
  notice.value = `已模拟${publishMode.value === '定时发布' ? '排期' : '发布'} ${count} 条作品至 ${publishPlatforms.value.join('、')}。仅更新演示状态，未发送至社交平台。`;
  publishing.value = false;
  selectedWorks.value = [];
}
const analyticsAccount = ref('全部账号');
const period = ref('7');
const metric = ref('播放量');
const metricNames = ['播放量', '点赞', '评论', '分享', '粉丝'];
const metricTotals: Record<string, number> = { 播放量: 24800, 点赞: 1240, 评论: 186, 分享: 268, 粉丝: 320 };
const factor = computed(
  () =>
    (analyticsAccount.value === '全部账号' ? 1 : analyticsAccount.value === '品牌主账号' ? 0.65 : 0.35) *
    (period.value === '30' ? 3.8 : 1),
);
function total(name: string) {
  return Math.round(metricTotals[name]! * factor.value).toLocaleString('en-US');
}
const trend = computed(() => {
  const scale = Math.max(1, Math.round((metricTotals[metric.value]! * factor.value) / 25));
  return (period.value === '7' ? [4, 6, 5, 8, 7, 10, 12] : [3, 5, 4, 7, 9, 6, 12, 10, 15, 13, 17, 20]).map(
    (value) => value * scale,
  );
});
const chartPoints = computed(() =>
  trend.value
    .map(
      (value, index) =>
        `${20 + (index * 660) / (trend.value.length - 1)},${150 - (value / Math.max(...trend.value)) * 120}`,
    )
    .join(' '),
);
const detail = ref<number | null>(null);
</script>

<template>
  <div class="workspace-demo">
    <header class="workspace-header">
      <div>
        <BarChart3 v-if="scene === 'analytics'" :size="20" />
        <UsersRound v-else-if="scene === 'team'" :size="20" />
        <Send v-else-if="scene === 'publish'" :size="20" />
        <Link2 v-else :size="20" />
        <h3>{{ titles[scene] }}</h3>
      </div>
      <span>可交互演示 · 示例数据</span>
    </header>
    <p class="workspace-hint">
      {{
        {
          accounts: '试试切换平台、搜索账号，或模拟连接一个新账号。',
          team: '试试邀请一位成员，并为成员调整协作角色。',
          publish: '勾选作品，选择发布平台，体验立即发布或定时排期。',
          analytics: '切换账号、时间范围和数据指标，查看趋势与内容表现。',
        }[scene]
      }}
    </p>
    <p v-if="notice" class="demo-notice" role="status">
      <Check :size="15" />
      {{ notice }}
    </p>

    <template v-if="scene === 'accounts'">
      <div class="demo-tabs">
        <button
          v-for="platform in ['全部平台', ...platforms]"
          :key="platform"
          type="button"
          :aria-pressed="platformFilter === platform"
          @click="platformFilter = platform"
        >
          {{ platform }}
        </button>
      </div>
      <div class="demo-stats">
        <div>
          <span>全部账号</span>
          <strong>{{ accounts.length }}</strong>
        </div>
        <div>
          <span>授权有效（演示）</span>
          <strong>{{ accounts.length }}</strong>
        </div>
        <div>
          <span>覆盖平台</span>
          <strong>{{ new Set(accounts.map((account) => account.platform)).size }}</strong>
        </div>
      </div>
      <div class="demo-toolbar">
        <input v-model="accountSearch" aria-label="搜索演示账号" placeholder="搜索账号、平台或市场" />
        <button type="button" class="demo-primary" @click="binding = true">
          <Plus :size="14" />
          连接账号
        </button>
      </div>
      <form v-if="binding" class="demo-form" aria-label="模拟连接账号" @submit.prevent="bindAccount">
        <label>
          账号名称
          <input v-model="accountName" required maxlength="40" placeholder="例如：新品推广账号" />
        </label>
        <label>
          媒体平台
          <select v-model="newPlatform">
            <option v-for="platform in platforms" :key="platform">{{ platform }}</option>
          </select>
        </label>
        <div>
          <button class="demo-primary" type="submit">模拟连接</button>
          <button type="button" @click="binding = false">取消</button>
        </div>
        <small>不会打开真实授权页面或索取平台密码。</small>
      </form>
      <div class="demo-table-wrap">
        <table>
          <thead>
            <tr>
              <th>账号</th>
              <th>平台</th>
              <th>目标市场</th>
              <th>授权状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="account in filteredAccounts" :key="account.id">
              <td>
                <span class="demo-avatar">{{ account.name.slice(0, 1) }}</span>
                {{ account.name }}
              </td>
              <td>{{ account.platform }}</td>
              <td>{{ account.market }}</td>
              <td><span class="demo-badge">已连接 · 演示</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!filteredAccounts.length" class="demo-empty">没有匹配账号，试试其他关键词或平台。</p>
    </template>

    <template v-else-if="scene === 'team'">
      <div class="demo-stats">
        <div>
          <span>团队成员</span>
          <strong>{{ members.length }}</strong>
        </div>
        <div>
          <span>协作项目</span>
          <strong>2</strong>
        </div>
        <div>
          <span>团队积分（示例）</span>
          <strong>3,528</strong>
        </div>
      </div>
      <div class="demo-toolbar">
        <h4>一起创作，各司其职</h4>
        <button type="button" class="demo-primary" @click="inviting = true">
          <Plus :size="14" />
          邀请成员
        </button>
      </div>
      <form v-if="inviting" class="demo-form" aria-label="模拟邀请成员" @submit.prevent="inviteMember">
        <label>
          成员名称
          <input v-model="memberName" required maxlength="40" placeholder="例如：视频创作者" />
        </label>
        <label>
          协作角色
          <select v-model="memberRole">
            <option>创作者</option>
            <option>运营者</option>
            <option>管理员</option>
          </select>
        </label>
        <div>
          <button type="submit" class="demo-primary">模拟邀请</button>
          <button type="button" @click="inviting = false">取消</button>
        </div>
        <small>仅添加演示成员，不发送真实邀请。</small>
      </form>
      <div class="demo-table-wrap">
        <table>
          <thead>
            <tr>
              <th>成员</th>
              <th>角色</th>
              <th>分配项目</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="member in members" :key="member.id">
              <td>
                <span class="demo-avatar">{{ member.name.slice(0, 1) }}</span>
                {{ member.name }}
              </td>
              <td>
                <span v-if="member.id === 1">所有者</span>
                <select
                  v-else
                  v-model="member.role"
                  :aria-label="`${member.name}的协作角色`"
                  @change="notice = '角色已在本地演示中更新。'"
                >
                  <option>创作者</option>
                  <option>运营者</option>
                  <option>管理员</option>
                </select>
              </td>
              <td>{{ member.project }}</td>
              <td><span class="demo-badge">有效成员</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-else-if="scene === 'publish'">
      <div class="demo-tabs">
        <button
          v-for="status in ['全部', '未发布', '已发布', '已排期']"
          :key="status"
          type="button"
          :aria-pressed="workFilter === status"
          @click="workFilter = status"
        >
          {{ status }}
        </button>
      </div>
      <div class="demo-toolbar">
        <input v-model="workSearch" aria-label="搜索演示作品" placeholder="搜索作品名称" />
        <button
          type="button"
          class="demo-primary"
          :disabled="!selectedWorks.length"
          @click="preparePublish()"
        >
          发布所选（{{ selectedWorks.length }}）
        </button>
      </div>
      <form
        v-if="publishing"
        class="demo-form publish-config"
        aria-label="发布配置演示"
        @submit.prevent="simulatePublish"
      >
        <strong>为 {{ selectedWorks.length }} 条作品配置发布</strong>
        <fieldset>
          <legend>选择媒体平台</legend>
          <label v-for="platform in platforms" :key="platform">
            <input v-model="publishPlatforms" type="checkbox" :value="platform" />
            {{ platform }}
          </label>
        </fieldset>
        <label>
          发布方式
          <select v-model="publishMode">
            <option>立即发布</option>
            <option>定时发布</option>
          </select>
        </label>
        <label v-if="publishMode === '定时发布'">
          发布时间
          <input v-model="schedule" type="datetime-local" required />
        </label>
        <div>
          <button type="submit" class="demo-primary" :disabled="!publishPlatforms.length">
            确认模拟发布
          </button>
          <button type="button" @click="publishing = false">取消</button>
        </div>
        <small>不会产生真实发布任务，不会调用媒体平台。</small>
      </form>
      <div class="demo-table-wrap">
        <table>
          <thead>
            <tr>
              <th>选择</th>
              <th>作品</th>
              <th>生成状态</th>
              <th>发布状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="work in visibleWorks" :key="work.id">
              <td>
                <input
                  v-model="selectedWorks"
                  type="checkbox"
                  :value="work.id"
                  :aria-label="`选择作品：${work.title}`"
                />
              </td>
              <td>
                <div class="demo-work">
                  <img :src="`/images/creation-covers/${work.image}`" alt="" loading="lazy" />
                  <span>
                    {{ work.title }}
                    <small>视频 · 9:16 · 15 秒</small>
                  </span>
                </div>
              </td>
              <td><span class="demo-badge">生成成功</span></td>
              <td>{{ work.status }}</td>
              <td>
                <button
                  type="button"
                  :aria-label="`发布作品：${work.title}`"
                  @click="preparePublish(work.id)"
                >
                  去发布
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="!visibleWorks.length" class="demo-empty">没有符合条件的作品。</p>
    </template>

    <template v-else>
      <div class="demo-toolbar analytics-toolbar">
        <label>
          账号
          <select v-model="analyticsAccount" aria-label="分析账号">
            <option>全部账号</option>
            <option>品牌主账号</option>
            <option>新品内容号</option>
          </select>
        </label>
        <label>
          时间范围
          <select v-model="period" aria-label="分析时间范围">
            <option value="7">近 7 天</option>
            <option value="30">近 30 天</option>
          </select>
        </label>
      </div>
      <div class="analytics-metrics">
        <button
          v-for="name in metricNames"
          :key="name"
          type="button"
          :aria-pressed="metric === name"
          @click="metric = name"
        >
          <span>{{ name }}</span>
          <strong>{{ total(name) }}</strong>
        </button>
      </div>
      <div class="demo-chart">
        <div>
          <strong>{{ metric }}趋势</strong>
          <span>{{ analyticsAccount }} · 近 {{ period }} 天 · 示例</span>
        </div>
        <svg
          viewBox="0 0 700 175"
          role="img"
          :aria-label="`${analyticsAccount}近${period}天${metric}趋势，示例数据`"
        >
          <path d="M20 30H680 M20 90H680 M20 150H680" stroke="#e4edf7" stroke-dasharray="5 5" fill="none" />
          <polyline
            :points="chartPoints"
            fill="none"
            stroke="#3298f5"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <p>趋势数据：{{ trend.join(' / ') }}</p>
      </div>
      <h4>内容表现</h4>
      <div class="demo-table-wrap">
        <table>
          <thead>
            <tr>
              <th>作品</th>
              <th>播放量</th>
              <th>互动</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(work, index) in works" :key="work.id">
              <td>{{ work.title }}</td>
              <td>{{ Math.round((9200 * factor) / (index + 1)).toLocaleString('en-US') }}</td>
              <td>{{ Math.round((620 * factor) / (index + 1)).toLocaleString('en-US') }}</td>
              <td>
                <button
                  type="button"
                  :aria-label="`查看数据：${work.title}`"
                  @click="detail = detail === work.id ? null : work.id"
                >
                  {{ detail === work.id ? '收起详情' : '数据详情' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="detail !== null" class="demo-detail" role="status">
        <strong>{{ works.find((work) => work.id === detail)?.title }}</strong>
        <p>
          当前展示{{ analyticsAccount }}近 {{ period }} 天的示例表现，可结合播放量和互动指标对比内容方向。
        </p>
        <button type="button" @click="detail = null">
          <X :size="12" />
          关闭详情
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.workspace-demo {
  min-height: 550px;
  padding: 24px;
  background: white;
  border-radius: 11px;
  color: #385676;
  font-size: 12px;
}
.workspace-header,
.workspace-header > div {
  display: flex;
  align-items: center;
  gap: 9px;
}
.workspace-header {
  justify-content: space-between;
  gap: 12px;
}
.workspace-header svg {
  color: #3099e7;
}
h3 {
  margin: 0;
  font-size: 17px;
}
.workspace-header > span {
  color: #93a4b8;
  font-size: 10px;
}
.workspace-hint {
  margin: 13px 0 22px;
  color: #8a9eb4;
  line-height: 1.8;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 8px 12px;
  border: 1px solid #dce7f2;
  border-radius: 7px;
  background: #f6faff;
  color: #3c7caf;
  font-size: 11px;
  cursor: pointer;
}
button:hover {
  background: #e8f4ff;
}
button:disabled {
  opacity: 0.45;
  cursor: default;
}
.demo-primary {
  background: #159aef;
  border-color: #159aef;
  color: white;
}
.demo-primary:hover {
  background: #0788db;
}
input,
select {
  min-width: 0;
  border: 1px solid #dce7f2;
  border-radius: 7px;
  background: white;
  padding: 9px;
  color: #486582;
  font: inherit;
}
input:focus-visible,
select:focus-visible,
button:focus-visible {
  outline: 2px solid #7abaff;
  outline-offset: 2px;
}
input[type='checkbox'] {
  accent-color: #159aef;
}
.demo-tabs {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.demo-tabs button[aria-pressed='true'] {
  background: #159aef;
  border-color: #159aef;
  color: white;
}
.demo-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 22px;
}
.demo-stats > div {
  padding: 17px;
  border: 1px solid #e0e9f4;
  border-radius: 11px;
}
.demo-stats span {
  display: block;
  color: #8b9fb5;
  font-size: 11px;
}
.demo-stats strong {
  display: block;
  margin-top: 10px;
  font-size: 25px;
  color: #284866;
}
.demo-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 15px;
}
.demo-toolbar > input {
  width: 270px;
  max-width: 100%;
}
h4 {
  margin: 0 0 14px;
  font-size: 13px;
}
.demo-toolbar h4 {
  margin: 0;
}
.demo-table-wrap {
  overflow: auto;
}
table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  text-align: left;
}
th {
  background: #f7faff;
  color: #8b9fb7;
  font-size: 10px;
  font-weight: 500;
}
th,
td {
  padding: 15px 12px;
  border-bottom: 1px solid #edf2f8;
  white-space: nowrap;
}
.demo-avatar {
  display: inline-grid;
  width: 30px;
  height: 30px;
  margin-right: 9px;
  place-items: center;
  border-radius: 50%;
  background: #eaf5ff;
  color: #348fd3;
}
.demo-badge {
  padding: 4px 6px;
  border-radius: 5px;
  background: #eaf9f2;
  color: #4a9c7b;
  font-size: 10px;
}
.demo-empty {
  text-align: center;
  padding: 40px 0;
  color: #93a4b8;
}
.demo-form {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  padding: 17px;
  margin: 0 0 18px;
  border: 1px solid #cce4fb;
  border-radius: 10px;
  background: #f6fbff;
}
.demo-form > label {
  display: grid;
  gap: 7px;
  font-size: 11px;
}
.demo-form > div {
  display: flex;
  gap: 8px;
}
.demo-form > small {
  width: 100%;
  color: #93a4b8;
  font-size: 10px;
}
.demo-notice {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px;
  border-radius: 8px;
  background: #edf9f4;
  color: #47856f;
  line-height: 1.7;
}
.demo-notice svg {
  flex-shrink: 0;
}
.demo-work {
  display: flex;
  align-items: center;
  gap: 10px;
}
.demo-work img {
  width: 38px;
  height: 50px;
  object-fit: cover;
  border-radius: 5px;
}
.demo-work small {
  display: block;
  margin-top: 7px;
  color: #96a7b9;
  font-size: 9px;
}
.publish-config > strong {
  width: 100%;
}
fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 12px;
  border: 1px solid #ddeaf6;
  border-radius: 7px;
}
legend {
  color: #7f96b0;
  font-size: 10px;
}
fieldset label {
  display: flex;
  align-items: center;
  gap: 5px;
}
.analytics-toolbar label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #8b9fb5;
}
.analytics-metrics {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}
.analytics-metrics button {
  display: block;
  padding: 14px 8px;
  background: white;
}
.analytics-metrics button[aria-pressed='true'] {
  border-color: #7db9f3;
  background: #f0f8ff;
}
.analytics-metrics span {
  display: block;
  color: #8ba0b7;
  font-size: 11px;
}
.analytics-metrics strong {
  display: block;
  margin-top: 7px;
  font-size: 21px;
  font-weight: 600;
  color: #3787cd;
}
.demo-chart {
  margin: 16px 0 24px;
  border: 1px solid #e1eaf5;
  padding: 14px;
  border-radius: 10px;
}
.demo-chart > div {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.demo-chart > div span {
  color: #9aa9bb;
  font-size: 10px;
}
.demo-chart svg {
  width: 100%;
  height: 190px;
  display: block;
}
.demo-chart p {
  margin: 0;
  color: #92a4b9;
  font-size: 9px;
  overflow-wrap: anywhere;
}
.demo-detail {
  margin-top: 15px;
  padding: 14px;
  border-radius: 9px;
  background: #f1f8ff;
}
.demo-detail p {
  color: #8097b0;
  line-height: 1.8;
}
@media (max-width: 600px) {
  .workspace-demo {
    padding: 16px 12px;
  }
  .workspace-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 6px;
  }
  h3 {
    font-size: 15px;
  }
  .demo-stats {
    gap: 7px;
  }
  .demo-stats > div {
    padding: 12px 9px;
  }
  .demo-stats strong {
    font-size: 21px;
  }
  .demo-toolbar > input {
    flex: 1;
    width: 160px;
  }
  .analytics-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .analytics-metrics strong {
    font-size: 18px;
  }
  .demo-form > label {
    width: 100%;
  }
  .demo-chart > div {
    flex-direction: column;
  }
  .demo-chart svg {
    height: 150px;
  }
}
</style>
