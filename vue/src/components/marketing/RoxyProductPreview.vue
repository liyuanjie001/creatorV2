<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import {
  ArrowRight,
  BarChart3,
  Check,
  CirclePlay,
  Clapperboard,
  Clock3,
  ChevronDown,
  Flame,
  Lightbulb,
  Repeat2,
  Sparkles,
  Star,
  Search,
  UsersRound,
} from 'lucide-vue-next';

const props = defineProps<{
  scene: 'create' | 'viral' | 'accounts' | 'distribute' | 'analytics' | 'insights';
  compact?: boolean;
  efficiencyComparison?: boolean;
  exposureTrend?: boolean;
  workflow?: boolean;
}>();
const exposureGradientId = `exposure-gradient-${useId()}`;
const exposureWeeks = [
  { week: '第1周', value: '100万' },
  { week: '第2周', value: '220万' },
  { week: '第3周', value: '460万' },
  { week: '第4周', value: '850万' },
];
const scenes = {
  create: { title: 'AI 创作工作台', icon: Clapperboard, path: 'workspace / create' },
  viral: { title: '复刻爆款', icon: Flame, path: 'workspace / inspiration' },
  accounts: { title: '社媒账号管理', icon: UsersRound, path: 'workspace / accounts' },
  distribute: { title: '多平台发布', icon: ArrowRight, path: 'workspace / publish' },
  analytics: { title: '内容数据总览', icon: BarChart3, path: 'workspace / analytics' },
  insights: { title: '内容复盘与新一轮创作', icon: Repeat2, path: 'workspace / insights' },
};
const current = computed(() => scenes[props.scene]);
const viralVideos = [
  {
    title: '晨间护肤，把产品融入日常',
    author: '@glow.daily',
    image: 'cover-1.jpg',
    views: '128.6万',
    sales: '8,420',
    revenue: '$168,400',
    duration: '00:32',
  },
  {
    title: '好物开箱，让细节成为卖点',
    author: '@beauty.finds',
    image: 'cover-2.jpg',
    views: '96.2万',
    sales: '5,680',
    revenue: '$113,600',
    duration: '00:28',
  },
];
const visibleViralVideos = computed(() =>
  props.efficiencyComparison ? viralVideos.slice(0, 1) : viralVideos,
);
const platforms = [
  {
    name: 'TikTok',
    mark: '♪',
    tone: 'black',
    caption: '用一条视频，分享产品的日常用法',
    exposure: 58200,
    interactions: 4260,
  },
  {
    name: 'YouTube',
    mark: '▶',
    tone: 'red',
    caption: 'Shorts · 发现你的下一个日常好物',
    exposure: 32600,
    interactions: 1980,
  },
  {
    name: 'Instagram',
    mark: '◎',
    tone: 'pink',
    caption: 'Reels · 把灵感带进每一天',
    exposure: 21800,
    interactions: 1580,
  },
  {
    name: 'Facebook',
    mark: 'f',
    tone: 'blue',
    caption: '与你的社群分享新的产品故事',
    exposure: 9700,
    interactions: 630,
  },
  {
    name: 'X (Twitter)',
    mark: '𝕏',
    tone: 'black',
    caption: '一个想法，一段值得分享的产品故事',
    exposure: 6100,
    interactions: 410,
  },
];
const totalExposure = platforms.reduce((total, platform) => total + platform.exposure, 0);
const accountExamples = [
  { platform: 'TikTok', mark: '♪', tone: 'black', name: '品牌主账号', handle: '@roxy.brand', market: '美国' },
  {
    platform: 'YouTube',
    mark: '▶',
    tone: 'red',
    name: '品牌视频频道',
    handle: '@roxy.studio',
    market: '美国',
  },
  {
    platform: 'Instagram',
    mark: '◎',
    tone: 'pink',
    name: '品牌生活方式',
    handle: '@roxy.life',
    market: '英国',
  },
  {
    platform: 'Facebook',
    mark: 'f',
    tone: 'blue',
    name: '品牌海外社群',
    handle: '@roxy.community',
    market: '加拿大',
  },
  { platform: 'X', mark: '𝕏', tone: 'black', name: '品牌资讯账号', handle: '@roxy.global', market: '全球' },
];
const accountPlatform = ref('全部平台');
const accountQuery = ref('');
const visibleAccounts = computed(() =>
  accountExamples.filter(
    (account) =>
      (accountPlatform.value === '全部平台' || account.platform === accountPlatform.value) &&
      `${account.name} ${account.handle} ${account.platform} ${account.market}`
        .toLowerCase()
        .includes(accountQuery.value.trim().toLowerCase()),
  ),
);
const totalInteractions = platforms.reduce((total, platform) => total + platform.interactions, 0);
const interactionRate = `${((totalInteractions / totalExposure) * 100).toFixed(1)}%`;
function formatCount(value: number) {
  return value >= 10000 ? `${(value / 10000).toFixed(2)}万` : value.toLocaleString('en-US');
}
const chartBars = [30, 46, 37, 61, 48, 73, 65, 87, 70, 96, 84, 100];
const visibleChartBars = computed(() => (props.workflow ? [30, 46, 61, 48, 73, 87, 100] : chartBars));
</script>

<template>
  <div
    class="product-preview"
    :class="[{ 'is-compact': compact, 'workflow-preview': workflow }, `scene-${scene}`]"
  >
    <div class="preview-toolbar">
      <span class="window-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span class="preview-path">roxy.studio / {{ current.path }}</span>
      <span class="demo-label">界面示意</span>
    </div>
    <div class="preview-content">
      <div class="preview-heading">
        <span>
          <component :is="current.icon" :size="16" />
          {{ current.title }}
        </span>
        <small>
          {{
            scene === 'distribute'
              ? '近 7 天 · 示例数据'
              : scene === 'analytics' || scene === 'insights' || scene === 'viral' || scene === 'accounts'
                ? '示例数据'
                : '品牌内容项目'
          }}
        </small>
      </div>

      <div v-if="scene === 'accounts'" class="accounts-layout">
        <div class="account-overview" aria-label="账号矩阵概览">
          <div>
            <span>已连接账号</span>
            <strong>
              5
              <small>个</small>
            </strong>
          </div>
          <div>
            <span>覆盖社媒平台</span>
            <strong>
              5
              <small>个</small>
            </strong>
          </div>
          <div>
            <span>授权状态</span>
            <strong class="account-health">
              <Check :size="15" />
              全部正常
            </strong>
          </div>
        </div>
        <div class="account-filters" aria-label="筛选账号平台">
          <button
            v-for="platform in ['全部平台', ...accountExamples.map((account) => account.platform)]"
            :key="platform"
            type="button"
            :aria-pressed="accountPlatform === platform"
            @click="accountPlatform = platform"
          >
            {{ platform }}
          </button>
        </div>
        <div class="account-list-heading">
          <span>
            账号列表
            <small>{{ visibleAccounts.length }}</small>
          </span>
          <label class="account-search">
            <Search :size="13" aria-hidden="true" />
            <input
              v-model="accountQuery"
              type="search"
              aria-label="搜索账号矩阵示例"
              placeholder="搜索账号或市场"
            />
          </label>
        </div>
        <div class="account-table-scroll">
          <table class="account-matrix-table" aria-label="五大平台账号管理示例">
            <thead>
              <tr>
                <th scope="col">社媒账号</th>
                <th scope="col">平台</th>
                <th scope="col">目标市场</th>
                <th scope="col">连接状态</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="account in visibleAccounts" :key="account.platform">
                <td>
                  <div class="account-identity">
                    <span
                      class="account-platform-mark"
                      :class="`account-tone-${account.tone}`"
                      aria-hidden="true"
                    >
                      {{ account.mark }}
                    </span>
                    <div>
                      <strong>{{ account.name }}</strong>
                      <small>{{ account.handle }}</small>
                    </div>
                  </div>
                </td>
                <td>{{ account.platform }}</td>
                <td>{{ account.market }}</td>
                <td>
                  <span class="account-connected">
                    <i aria-hidden="true" />
                    已连接
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="!visibleAccounts.length" class="account-empty" role="status">
          没有匹配的账号，试试其他平台或关键词。
        </p>
        <p class="account-example-note">账号与连接状态均为示例，不涉及真实平台授权。</p>
      </div>
      <div v-else-if="scene === 'viral'" class="viral-layout">
        <div class="viral-filters" aria-label="筛选条件示意">
          <span>
            品类
            <b>美妆个护</b>
            <ChevronDown :size="11" aria-hidden="true" />
          </span>
          <span>
            国家/地区
            <b>美国</b>
            <ChevronDown :size="11" aria-hidden="true" />
          </span>
          <small>
            <Flame :size="11" aria-hidden="true" />
            TikTok 带货爆款
          </small>
        </div>
        <div class="viral-video-grid" :class="{ 'has-efficiency-comparison': efficiencyComparison }">
          <article v-for="video in visibleViralVideos" :key="video.title" class="viral-video-card">
            <div class="viral-video-cover">
              <img :src="`/images/creation-covers/${video.image}`" :alt="video.title" loading="lazy" />
              <span class="viral-platform">♪ TikTok</span>
              <span class="viral-duration">{{ video.duration }}</span>
              <CirclePlay :size="30" aria-hidden="true" />
              <div>
                <b>{{ video.title }}</b>
                <small>{{ video.author }}</small>
              </div>
            </div>
            <dl class="viral-video-metrics" :aria-label="`${video.title}销售数据示意`">
              <div>
                <dt>浏览量</dt>
                <dd>{{ video.views }}</dd>
              </div>
              <div>
                <dt>销量</dt>
                <dd>{{ video.sales }}</dd>
              </div>
              <div>
                <dt>销售额</dt>
                <dd>{{ video.revenue }}</dd>
              </div>
            </dl>
            <div class="viral-card-actions" aria-label="操作入口示意">
              <span>
                <Star :size="12" aria-hidden="true" />
                收藏灵感
              </span>
              <span>
                <Repeat2 :size="12" aria-hidden="true" />
                一键翻拍
              </span>
            </div>
          </article>
          <aside v-if="efficiencyComparison" class="efficiency-card" aria-label="内容制作效率对比示意">
            <h3>同样的内容量，制作更快</h3>
            <p class="efficiency-baseline">以传统制作耗时 100 为基准</p>
            <dl class="efficiency-comparison">
              <div class="efficiency-row">
                <dt>传统逐条制作</dt>
                <dd>100</dd>
                <dd class="efficiency-track" aria-hidden="true">
                  <span class="efficiency-bar is-traditional" />
                </dd>
              </div>
              <div class="efficiency-row">
                <dt>AI 批量生成与适配</dt>
                <dd>约 30</dd>
                <dd class="efficiency-track" aria-hidden="true">
                  <span class="efficiency-bar is-ai" />
                </dd>
              </div>
            </dl>
            <div class="efficiency-result">
              <strong>
                70
                <span>%</span>
              </strong>
              <p>同等内容量，制作耗时减少约 70%</p>
            </div>
            <small class="efficiency-note">测算示意，实际耗时因内容与任务而异</small>
          </aside>
        </div>
        <div class="viral-remake-path" aria-label="爆款复刻流程">
          <span>
            <Flame :size="12" aria-hidden="true" />
            发现爆款
          </span>
          <ArrowRight :size="12" aria-hidden="true" />
          <span>参考内容结构</span>
          <ArrowRight :size="12" aria-hidden="true" />
          <span>
            <Sparkles :size="12" aria-hidden="true" />
            创作自己的视频
          </span>
        </div>
      </div>

      <div v-else-if="scene === 'create'" class="creation-layout">
        <div class="creative-brief">
          <span class="field-label">你的创作想法</span>
          <div class="prompt-box">
            为我的新品创作一条短视频，
            <br />
            自然展示产品如何融入日常生活。
          </div>
          <span class="field-label">产品与素材</span>
          <div class="asset-row">
            <span class="asset-icon"><Clapperboard :size="18" /></span>
            <span>
              我的产品素材
              <small>产品信息 · 图片 · 参考视频</small>
            </span>
            <Check :size="14" />
          </div>
          <div class="creative-options">
            <span>9:16 竖屏</span>
            <span>产品故事</span>
          </div>
          <div class="mock-action">
            <Sparkles :size="14" />
            AI 辅助创作
          </div>
        </div>
        <div class="creative-results">
          <div class="results-topline">
            <span>把灵感变成不同表达</span>
            <span>02 个创意方向</span>
          </div>
          <div class="video-pair">
            <figure v-for="(caption, index) in ['从生活场景切入', '让产品细节说话']" :key="caption">
              <div class="video-image">
                <img
                  :src="`/images/creation-covers/cover-${index + 1}.jpg`"
                  alt="产品视频创意示意"
                  loading="lazy"
                />
                <span class="video-tag">创意 {{ index + 1 }}</span>
                <CirclePlay :size="30" />
                <b>{{ caption }}</b>
              </div>
              <figcaption>{{ index === 0 ? '生活方式 · 场景化表达' : '产品展示 · 卖点聚焦' }}</figcaption>
            </figure>
          </div>
          <div class="script-status">
            <Check :size="12" />
            产品信息
            <span />
            创意脚本
            <span />
            分镜确认
          </div>
        </div>
      </div>

      <template v-else-if="scene === 'distribute'">
        <dl class="publish-metrics" aria-label="发布效果总览（示例数据）">
          <div>
            <dt>总曝光</dt>
            <dd>
              {{ formatCount(totalExposure) }}
              <small>五平台累计曝光</small>
            </dd>
          </div>
          <div>
            <dt>总互动</dt>
            <dd>
              {{ formatCount(totalInteractions) }}
              <small>点赞 · 评论 · 分享 · 收藏</small>
            </dd>
          </div>
          <div>
            <dt>互动率</dt>
            <dd>
              {{ interactionRate }}
              <small>互动量 / 曝光量</small>
            </dd>
          </div>
        </dl>
        <div class="publish-layout">
          <div class="publish-video">
            <div class="publish-cover">
              <img src="/images/creation-covers/cover-2.jpg" alt="待发布视频示意" loading="lazy" />
              <CirclePlay :size="32" />
              <span>新品日常 · 视频作品</span>
            </div>
            <div class="schedule-card">
              <Clock3 :size="15" />
              <span>
                按目标市场排期
                <small>每个账号，独立设置</small>
              </span>
            </div>
          </div>
          <div class="publish-platforms">
            <div class="results-topline">
              <span>一条作品，多平台表达</span>
              <span>5 平台工作流</span>
            </div>
            <div v-for="platform in platforms" :key="platform.name" class="platform-row">
              <span class="platform-mark" :class="platform.tone">{{ platform.mark }}</span>
              <div class="platform-copy">
                <b>{{ platform.name }}</b>
                <small>{{ platform.caption }}</small>
              </div>
              <dl class="platform-performance" :aria-label="`${platform.name} 发布效果`">
                <div>
                  <dt>曝光</dt>
                  <dd>{{ formatCount(platform.exposure) }}</dd>
                </div>
                <div>
                  <dt>互动</dt>
                  <dd>{{ formatCount(platform.interactions) }}</dd>
                </div>
              </dl>
            </div>
            <span class="publish-note">平台接入与发布能力以实际开通服务为准</span>
          </div>
        </div>
        <figure v-if="exposureTrend" class="exposure-trend">
          <figcaption>
            <strong>发布后的曝光走势</strong>
            <span>四周增长示意 · 示例数据</span>
          </figcaption>
          <svg
            viewBox="0 0 640 190"
            :preserveAspectRatio="workflow ? 'none' : undefined"
            role="img"
            aria-label="曝光增长示例：第1周100万，第2周220万，第3周460万，第4周850万"
          >
            <defs>
              <linearGradient :id="exposureGradientId" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#279bff" stop-opacity="0.23" />
                <stop offset="100%" stop-color="#279bff" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <path class="exposure-grid" d="M 16 50 H 624 M 16 108 H 624 M 16 166 H 624" />
            <path
              d="M 80 150 L 240 131 L 400 93 L 560 30 V 166 H 80 Z"
              :fill="`url(#${exposureGradientId})`"
            />
            <path class="exposure-line" d="M 80 150 L 240 131 L 400 93 L 560 30" />
            <g class="exposure-points">
              <circle cx="80" cy="150" r="4" />
              <circle cx="240" cy="131" r="4" />
              <circle cx="400" cy="93" r="4" />
            </g>
            <circle class="exposure-point-halo" cx="560" cy="30" r="12" />
            <circle class="exposure-point-final" cx="560" cy="30" r="6" />
          </svg>
          <ol class="exposure-weeks" aria-label="四周曝光示例数据">
            <li v-for="item in exposureWeeks" :key="item.week">
              <span>{{ item.week }}</span>
              <strong>{{ item.value }}</strong>
            </li>
          </ol>
        </figure>
      </template>

      <div v-else-if="scene === 'analytics'" class="analytics-layout">
        <div class="analytics-filters">
          <span>
            全部账号
            <i>⌄</i>
          </span>
          <span>
            全部平台
            <i>⌄</i>
          </span>
          <span>
            近 7 天
            <i>⌄</i>
          </span>
        </div>
        <div class="metrics">
          <div>
            <small>播放量</small>
            <strong>
              24.8
              <span>k</span>
            </strong>
            <em>看见内容触达</em>
          </div>
          <div>
            <small>互动量</small>
            <strong>1,240</strong>
            <em>了解观众反馈</em>
          </div>
          <div>
            <small>已发布内容</small>
            <strong>18</strong>
            <em>追踪发布节奏</em>
          </div>
        </div>
        <div class="chart-heading">
          <b>内容表现趋势</b>
          <span>
            <i />
            播放量
          </span>
        </div>
        <div class="bar-chart" aria-label="示例播放量趋势">
          <span v-for="(height, index) in visibleChartBars" :key="index" :style="{ height: `${height}%` }" />
        </div>
        <div class="chart-axis">
          <span>周一</span>
          <span>周二</span>
          <span>周三</span>
          <span>周四</span>
          <span>周五</span>
          <span>周六</span>
          <span>周日</span>
        </div>
        <div v-if="workflow" class="analytics-review">
          <div class="review-heading">
            <b>找到值得复用的内容</b>
            <span>互动率对比 · 示例</span>
          </div>
          <div class="review-content-row">
            <img src="/images/creation-covers/cover-1.jpg" alt="生活场景内容示例" loading="lazy" />
            <span>生活场景内容</span>
            <i><span style="width: 82%" /></i>
            <strong>8.2%</strong>
          </div>
          <div class="review-content-row">
            <img src="/images/creation-covers/cover-2.jpg" alt="产品特写内容示例" loading="lazy" />
            <span>产品特写内容</span>
            <i><span style="width: 51%" /></i>
            <strong>5.1%</strong>
          </div>
          <div class="review-recommendation">
            <Lightbulb :size="15" aria-hidden="true" />
            <span>
              <b>下轮创作建议</b>
              保留场景化表达，测试不同开头
            </span>
          </div>
        </div>
      </div>

      <div v-else class="insights-layout">
        <div class="insight-summary">
          <span class="insight-icon"><Lightbulb :size="20" /></span>
          <div>
            <b>从内容表现中，找到可复用的经验</b>
            <small>把数据对比，转化为下一次创作的参考</small>
          </div>
        </div>
        <div class="comparison">
          <div>
            <span>创意 A · 场景故事</span>
            <div>
              <i style="width: 84%" />
              <b>16.2k</b>
            </div>
          </div>
          <div>
            <span>创意 B · 产品展示</span>
            <div>
              <i style="width: 48%" />
              <b>8.6k</b>
            </div>
          </div>
        </div>
        <div class="insight-points">
          <div>
            <Check :size="13" />
            <span>
              保留有效选题
              <small>将场景化表达作为下一轮参考</small>
            </span>
          </div>
          <div>
            <Check :size="13" />
            <span>
              尝试新的开头
              <small>围绕同一卖点，测试不同叙事</small>
            </span>
          </div>
        </div>
        <div class="next-brief">
          <span>
            <Sparkles :size="15" />
            新一轮创作简报
          </span>
          <p>延续生活场景主题，尝试一个新的开头。</p>
          <span class="brief-link">
            带着经验，回到创作
            <ArrowRight :size="13" />
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-preview {
  overflow: hidden;
  border: 1px solid #dde7f1;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 18px 55px #244b7610;
  color: #243d5a;
  font-size: 12px;
  text-align: left;
}
.preview-toolbar {
  display: flex;
  height: 38px;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #e9eef5;
  background: #f8fafc;
  padding: 0 16px;
}
.window-dots {
  display: flex;
  gap: 5px;
}
.window-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d9e3ed;
}
.window-dots i:first-child {
  background: #e7b9b4;
}
.window-dots i:nth-child(2) {
  background: #e7d4a6;
}
.window-dots i:last-child {
  background: #b6d9c7;
}
.preview-path {
  color: #90a0b2;
  font-size: 9px;
  letter-spacing: 0.2px;
}
.demo-label {
  margin-left: auto;
  color: #94a3b5;
  font-size: 9px;
  white-space: nowrap;
}
.preview-content {
  min-height: 340px;
  padding: 22px;
}
.preview-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 20px;
}
.preview-heading > span {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 650;
}
.preview-heading svg {
  color: #4b87cf;
}
.preview-heading > small {
  color: #94a3b5;
  font-size: 9px;
}
.account-overview {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}
.account-overview > div {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid #e5edf5;
  border-radius: 8px;
  background: #f8fbff;
}
.account-overview > div > span {
  color: #7b8da3;
  font-size: 10px;
}
.account-overview strong {
  font-size: 23px;
  font-weight: 650;
}
.account-overview strong small {
  color: #8b9bb0;
  font-size: 10px;
  font-weight: 400;
}
.account-overview .account-health {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 29px;
  color: #2c8a72;
  font-size: 12px;
}
.account-filters {
  display: flex;
  gap: 5px;
  overflow-x: auto;
  border-bottom: 1px solid #e9eff5;
  padding-bottom: 10px;
}
.account-filters button {
  flex-shrink: 0;
  border: 0;
  border-radius: 5px;
  padding: 7px 9px;
  background: transparent;
  color: #73859b;
  font-size: 10px;
  cursor: pointer;
}
.account-filters button[aria-pressed='true'] {
  background: #eaf2ff;
  color: #3278cd;
}
.account-filters button:focus-visible,
.account-search:focus-within {
  outline: 2px solid #82b4f0;
  outline-offset: 2px;
}
.account-list-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 16px 0 12px;
  font-weight: 600;
}
.account-list-heading > span > small {
  margin-left: 4px;
  color: #8497ae;
  font-weight: 400;
}
.account-search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 9px;
  border: 1px solid #e2eaf3;
  border-radius: 6px;
  color: #8a9bb0;
}
.account-search input {
  width: 135px;
  min-width: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #4c6481;
  font-size: 10px;
}
.account-search input::placeholder {
  color: #91a1b4;
}
.account-table-scroll {
  overflow-x: auto;
}
.account-matrix-table {
  width: 100%;
  min-width: 395px;
  border-collapse: collapse;
  white-space: nowrap;
  font-size: 10px;
}
.account-matrix-table th {
  padding: 10px 8px;
  background: #f7f9fc;
  color: #8696aa;
  text-align: left;
  font-weight: 400;
}
.account-matrix-table td {
  padding: 12px 8px;
  border-bottom: 1px solid #edf2f7;
  color: #6e839c;
}
.account-identity {
  display: flex;
  align-items: center;
  gap: 9px;
}
.account-identity strong {
  display: block;
  color: #3b5574;
  font-size: 11px;
  font-weight: 500;
}
.account-identity small {
  display: block;
  margin-top: 4px;
  color: #94a3b6;
  font-size: 9px;
}
.account-platform-mark {
  display: grid;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 8px;
  color: white;
  font-size: 17px;
  font-weight: 600;
}
.account-tone-black {
  background: #202b3b;
}
.account-tone-red {
  background: #ec5260;
  font-size: 12px;
}
.account-tone-pink {
  background: linear-gradient(135deg, #9263d9, #df6895, #efb577);
}
.account-tone-blue {
  background: #4388e8;
}
.account-connected {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #358c76;
}
.account-connected i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #53aa8c;
}
.account-example-note {
  margin: 14px 0 0;
  color: #94a3b6;
  font-size: 9px;
  line-height: 1.6;
}
.account-empty {
  margin: 20px 0;
  text-align: center;
  color: #8092a8;
}
@media (max-width: 600px) {
  .account-overview {
    gap: 6px;
  }
  .account-overview > div {
    padding: 10px 7px;
  }
  .account-overview .account-health {
    gap: 3px;
    font-size: 10px;
  }
}
.viral-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
  color: #8697ab;
  font-size: 9px;
}
.viral-filters > span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e1eaf4;
  border-radius: 6px;
  padding: 7px 9px;
  background: #fbfdff;
}
.viral-filters b {
  color: #526f91;
  font-weight: 500;
}
.viral-filters > small {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  color: #be806a;
  font-size: 8px;
}
.viral-video-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.viral-video-card {
  overflow: hidden;
  border: 1px solid #e4ebf4;
  border-radius: 10px;
  background: white;
}
.efficiency-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: center;
  border-radius: 12px;
  padding: 22px;
  background: linear-gradient(150deg, #142e53, #0b1933);
  color: #fff;
}
.efficiency-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.5;
}
.efficiency-baseline {
  margin: 6px 0 0;
  color: #b8c8df;
  font-size: 11px;
  line-height: 1.6;
}
.efficiency-comparison {
  display: grid;
  gap: 18px;
  margin: 22px 0;
}
.efficiency-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: baseline;
  font-size: 11px;
}
.efficiency-row dd {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.efficiency-track {
  grid-column: 1 / -1;
  height: 12px;
  overflow: hidden;
  border-radius: 5px;
  background: repeating-linear-gradient(125deg, #7e9db34a 0 1px, transparent 1px 4px), #ffffff08;
}
.efficiency-bar {
  display: block;
  height: 100%;
  border-radius: inherit;
}
.efficiency-bar.is-traditional {
  width: 100%;
  background: #809bbb;
}
.efficiency-bar.is-ai {
  width: 30%;
  background: #28a7f5;
}
.efficiency-result strong {
  display: block;
  font-size: 44px;
  font-weight: 750;
  letter-spacing: -1.5px;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
.efficiency-result strong span {
  font-size: 36px;
}
.efficiency-result p {
  margin: 8px 0 0;
  color: #d1dcee;
  font-size: 11px;
  line-height: 1.6;
}
.efficiency-note {
  margin-top: 12px;
  color: #a5b7cf;
  font-size: 9px;
  line-height: 1.6;
}
.viral-video-cover {
  position: relative;
  height: 182px;
  overflow: hidden;
  color: white;
  background: #e7edf4;
}
.viral-video-cover::after {
  position: absolute;
  inset: 40% 0 0;
  background: linear-gradient(transparent, #10293cd9);
  content: '';
}
.viral-video-cover > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.viral-platform,
.viral-duration {
  position: absolute;
  z-index: 1;
  top: 9px;
  border: 1px solid #ffffff40;
  border-radius: 5px;
  background: #1423338c;
  padding: 3px 6px;
  font-size: 8px;
}
.viral-platform {
  left: 9px;
}
.viral-duration {
  right: 9px;
}
.viral-video-cover > svg {
  position: absolute;
  z-index: 1;
  top: 42%;
  left: calc(50% - 15px);
  filter: drop-shadow(0 2px 4px #0003);
}
.viral-video-cover > div {
  position: absolute;
  z-index: 1;
  right: 10px;
  bottom: 11px;
  left: 10px;
}
.viral-video-cover b {
  display: block;
  font-size: 11px;
  font-weight: 550;
  line-height: 1.6;
}
.viral-video-cover small {
  display: block;
  margin-top: 3px;
  color: #d5e1ec;
  font-size: 8px;
}
.viral-video-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  margin: 0;
  padding: 12px 9px;
}
.viral-video-metrics dt {
  color: #8a9bb0;
  font-size: 8px;
}
.viral-video-metrics dd {
  margin: 5px 0 0;
  color: #426181;
  font-size: 11px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.viral-video-metrics > div:last-child dd {
  color: #328970;
}
.viral-card-actions {
  display: flex;
  gap: 7px;
  border-top: 1px solid #edf2f7;
  padding: 9px;
}
.viral-card-actions > span {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 1px solid #e3ebf6;
  border-radius: 5px;
  padding: 6px 3px;
  color: #7087a0;
  font-size: 9px;
}
.viral-card-actions > span:last-child {
  border-color: #dceafa;
  background: #eaf4ff;
  color: #367cc5;
}
.viral-remake-path {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
  border: 1px solid #e2ebf7;
  border-radius: 7px;
  background: #f6faff;
  padding: 10px 6px;
  color: #8ca3bd;
  font-size: 9px;
}
.viral-remake-path > span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #587caa;
}
.creation-layout {
  display: grid;
  grid-template-columns: 0.95fr 1.2fr;
  gap: 22px;
}
.creative-brief {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.field-label {
  color: #7890a9;
  font-size: 10px;
}
.prompt-box {
  min-height: 64px;
  border: 1px solid #e0e9f4;
  border-radius: 8px;
  background: #fafcff;
  padding: 10px;
  font-size: 11px;
  line-height: 1.8;
}
.asset-row {
  display: flex;
  align-items: center;
  gap: 9px;
  border: 1px solid #e8edf3;
  border-radius: 8px;
  padding: 9px;
  font-size: 10px;
}
.asset-row small,
.schedule-card small {
  display: block;
  margin-top: 3px;
  color: #98a6b6;
  font-size: 8px;
}
.asset-row > svg {
  margin-left: auto;
  color: #46a991;
}
.asset-icon {
  display: grid;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 6px;
  background: #edf5ff;
  color: #5b8dcc;
}
.creative-options {
  display: flex;
  gap: 8px;
  color: #8192a8;
  font-size: 9px;
}
.creative-options span {
  border: 1px solid #e4ebf4;
  border-radius: 5px;
  padding: 5px 8px;
}
.mock-action {
  display: flex;
  min-height: 32px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: auto;
  border-radius: 7px;
  background: #e7f1ff;
  color: #357cc6;
  font-size: 11px;
}
.results-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  color: #698099;
  font-size: 10px;
}
.results-topline > span:last-child {
  color: #9eacbc;
  font-size: 8px;
}
.video-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.video-pair figure {
  min-width: 0;
  margin: 0;
}
.video-image {
  position: relative;
  height: 207px;
  overflow: hidden;
  border-radius: 9px;
  background: #dee7ed;
}
.video-image::after,
.publish-cover::after {
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(transparent, #11283bb8);
  content: '';
}
.video-image img,
.publish-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.video-image > svg,
.publish-cover > svg {
  position: absolute;
  z-index: 1;
  top: 43%;
  left: calc(50% - 15px);
  color: white;
  filter: drop-shadow(0 2px 4px #0003);
}
.video-tag {
  position: absolute;
  z-index: 1;
  top: 9px;
  left: 9px;
  border: 1px solid #ffffff66;
  border-radius: 4px;
  background: #ffffffcf;
  padding: 3px 5px;
  color: #4f6580;
  font-size: 8px;
}
.video-image b {
  position: absolute;
  z-index: 1;
  right: 5px;
  bottom: 16px;
  left: 5px;
  color: white;
  font-size: 11px;
  font-weight: 500;
  text-align: center;
}
figcaption {
  margin-top: 8px;
  color: #899ab0;
  font-size: 8px;
  text-align: center;
}
.script-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 14px;
  color: #7a93ad;
  font-size: 8px;
}
.script-status > svg {
  color: #47a28c;
}
.script-status > span {
  width: 9px;
  height: 1px;
  margin: 0 3px;
  background: #cedcea;
}
.publish-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 0 0 18px;
}
.publish-metrics > div {
  min-width: 0;
  border: 1px solid #e0ebf5;
  border-radius: 9px;
  background: linear-gradient(135deg, #f1f8ff, #fbfdff);
  padding: 11px 12px;
}
.publish-metrics > div:nth-child(2) {
  background: linear-gradient(135deg, #eff9f6, #fbfdfc);
  border-color: #deeee7;
}
.publish-metrics > div:nth-child(3) {
  background: linear-gradient(135deg, #f3f2ff, #fdfcff);
  border-color: #e8e5f6;
}
.publish-metrics dt {
  color: #758ba3;
  font-size: 10px;
}
.publish-metrics dd {
  margin: 5px 0 3px;
  color: #285c92;
  font-size: clamp(19px, 2vw, 24px);
  font-weight: 650;
  letter-spacing: -0.6px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.publish-metrics > div:nth-child(2) dd {
  color: #27816d;
}
.publish-metrics > div:nth-child(3) dd {
  color: #7770b7;
}
.publish-metrics small {
  display: block;
  margin-top: 5px;
  color: #8498ae;
  font-size: 8px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.6;
}
.publish-layout {
  display: grid;
  grid-template-columns: 0.65fr 1.35fr;
  gap: 22px;
}
.exposure-trend {
  margin: 18px 0 0;
  border: 1px solid #e5edf6;
  border-radius: 12px;
  background: #fff;
  padding: 16px 12px 14px;
}
.exposure-trend figcaption {
  display: grid;
  justify-content: stretch;
  align-items: start;
  gap: 5px;
  padding: 0 6px;
  margin: 0;
  text-align: left;
}
.exposure-trend figcaption strong {
  color: #224668;
  font-size: 13px;
  font-weight: 650;
}
.exposure-trend figcaption span {
  color: #8a9bae;
  font-size: 10px;
}
.exposure-trend svg {
  display: block;
  width: 100%;
  height: auto;
  margin-top: 10px;
  overflow: visible;
}
.exposure-grid {
  fill: none;
  stroke: #e2edf9;
  stroke-dasharray: 4 5;
  vector-effect: non-scaling-stroke;
}
.exposure-line {
  fill: none;
  stroke: #279bff;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
.exposure-points circle {
  fill: #fff;
  stroke: #279bff;
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}
.exposure-point-halo {
  fill: #d5ebff;
}
.exposure-point-final {
  fill: #279bff;
}
.exposure-weeks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
}
.exposure-weeks li {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3px 5px;
  color: #8496aa;
  font-size: 10px;
  line-height: 1.5;
}
.exposure-weeks strong {
  color: #355979;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.publish-cover {
  position: relative;
  height: 204px;
  overflow: hidden;
  border-radius: 8px;
  background: #f0f4f9;
}
.publish-cover > span {
  position: absolute;
  z-index: 1;
  right: 6px;
  bottom: 14px;
  left: 6px;
  color: white;
  font-size: 10px;
  text-align: center;
}
.schedule-card {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  border: 1px solid #e1ebf5;
  border-radius: 7px;
  background: #f7faff;
  padding: 10px;
  color: #6e87a1;
  font-size: 9px;
}
.platform-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 7px;
  border: 1px solid #e8edf4;
  border-radius: 7px;
  padding: 9px;
}
.platform-mark {
  display: grid;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 7px;
  color: white;
  font-size: 14px;
  font-weight: 700;
}
.black {
  background: #172c3f;
}
.red {
  background: #f25265;
  font-size: 10px;
}
.pink {
  background: linear-gradient(35deg, #eda64b, #d84991, #8868d2);
}
.blue {
  background: #357fec;
}
.platform-row > div {
  min-width: 0;
}
.platform-row b {
  font-size: 10px;
  font-weight: 600;
}
.platform-row small {
  display: block;
  max-width: 160px;
  margin-top: 3px;
  overflow: hidden;
  color: #99a7b7;
  font-size: 8px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.platform-copy {
  flex: 1;
}
.platform-performance {
  display: grid;
  flex-shrink: 0;
  gap: 5px;
  margin: 0 0 0 auto;
  min-width: 72px;
}
.platform-performance > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 9px;
}
.platform-performance dt {
  color: #8b9db0;
  font-size: 8px;
}
.platform-performance dd {
  margin: 0;
  color: #345d86;
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.platform-performance > div:last-child dd {
  color: #348572;
}
.publish-note {
  display: block;
  color: #98a7b9;
  font-size: 8px;
  line-height: 1.7;
}
.analytics-filters {
  display: flex;
  gap: 7px;
  margin-bottom: 16px;
}
.analytics-filters > span {
  display: flex;
  min-width: 75px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border: 1px solid #e2eaf3;
  border-radius: 5px;
  padding: 6px 8px;
  color: #7b8ea5;
  font-size: 9px;
}
.analytics-filters i {
  color: #a1afc0;
  font-style: normal;
}
.analytics-filters > span:last-child {
  margin-left: auto;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 22px;
}
.metrics > div {
  border: 1px solid #e8eef5;
  border-radius: 8px;
  background: #fafcff;
  padding: 12px;
}
.metrics small {
  color: #8494a9;
  font-size: 9px;
}
.metrics strong {
  display: block;
  margin-top: 3px;
  font-size: 25px;
  font-weight: 650;
  letter-spacing: -0.8px;
}
.metrics strong span {
  font-size: 18px;
}
.metrics em {
  display: block;
  margin-top: 4px;
  color: #9babbc;
  font-size: 8px;
  font-style: normal;
}
.chart-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
}
.chart-heading b {
  font-weight: 500;
}
.chart-heading > span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #8a9bb1;
  font-size: 8px;
}
.chart-heading i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7eaff3;
}
.bar-chart {
  display: flex;
  height: 96px;
  align-items: flex-end;
  gap: 12px;
  margin-top: 16px;
  border-bottom: 1px solid #e2eaf4;
  background: repeating-linear-gradient(0deg, transparent 0 31px, #eef2f8 31px 32px);
  padding: 0 8px;
}
.bar-chart > span {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(#5e9ff0, #c1dbfa);
}
.bar-chart > span:nth-last-child(-n + 4) {
  background: linear-gradient(#8a8fe8, #d4d7fa);
}
.chart-axis {
  display: flex;
  justify-content: space-between;
  margin: 7px 7px 0;
  color: #a1aec0;
  font-size: 8px;
}
.insight-summary {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 19px;
}
.insight-icon {
  display: grid;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 10px;
  background: #eef0ff;
  color: #8584cf;
}
.insight-summary b {
  font-size: 11px;
  font-weight: 600;
}
.insight-summary small {
  display: block;
  margin-top: 5px;
  color: #9aa9bb;
  font-size: 9px;
}
.comparison {
  display: grid;
  gap: 10px;
  border: 1px solid #e5ebf5;
  border-radius: 8px;
  padding: 14px;
}
.comparison > div > span {
  color: #758ba5;
  font-size: 9px;
}
.comparison > div > div {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 5px;
}
.comparison i {
  height: 9px;
  border-radius: 3px;
  background: linear-gradient(90deg, #7fa9ea, #b1c5ef);
}
.comparison > div:last-child i {
  background: #d2dbe8;
}
.comparison b {
  font-size: 10px;
  font-weight: 500;
}
.insight-points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
}
.insight-points > div {
  display: flex;
  gap: 6px;
  color: #5d7b9f;
  font-size: 10px;
}
.insight-points svg {
  flex-shrink: 0;
  color: #79a3c7;
}
.insight-points small {
  display: block;
  margin-top: 4px;
  color: #a0adbe;
  font-size: 8px;
  line-height: 1.7;
}
.next-brief {
  margin-top: 18px;
  border: 1px solid #d9e6f7;
  border-radius: 8px;
  background: #f2f7fe;
  padding: 12px 14px;
}
.next-brief > span {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #4e7cb3;
  font-size: 10px;
}
.next-brief p {
  margin: 8px 0;
  color: #8096b0;
  font-size: 10px;
  line-height: 1.7;
}
.next-brief .brief-link {
  justify-content: space-between;
  border-top: 1px solid #dfe9f6;
  padding-top: 9px;
  font-size: 9px;
}
.is-compact .preview-content {
  min-height: 338px;
}
@media (max-width: 600px) {
  .preview-toolbar {
    gap: 8px;
    padding: 0 11px;
  }
  .preview-path {
    max-width: 180px;
    overflow: hidden;
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .preview-content {
    min-height: 0;
    padding: 14px;
  }
  .preview-heading {
    margin-bottom: 16px;
  }
  .preview-heading > span {
    font-size: 11px;
  }
  .preview-heading > small {
    font-size: 8px;
  }
  .creation-layout {
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .viral-filters {
    gap: 6px;
  }
  .viral-filters > small {
    width: 100%;
    margin-left: 0;
  }
  .viral-video-grid {
    gap: 8px;
  }
  .viral-video-grid.has-efficiency-comparison {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .viral-video-cover {
    height: 166px;
  }
  .viral-video-cover b {
    font-size: 10px;
  }
  .viral-video-metrics {
    grid-template-columns: 1fr;
    gap: 7px;
  }
  .viral-video-metrics > div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 4px;
  }
  .viral-video-metrics dd {
    margin: 0;
  }
  .viral-card-actions {
    flex-wrap: wrap;
    gap: 5px;
    padding: 7px;
  }
  .viral-card-actions > span {
    flex-basis: 100%;
  }
  .viral-remake-path {
    gap: 5px;
    font-size: 8px;
  }
  .creative-brief {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 8px;
  }
  .field-label {
    display: none;
  }
  .prompt-box {
    grid-column: 1 / -1;
    min-height: 0;
    font-size: 10px;
  }
  .asset-row {
    grid-column: 1 / -1;
  }
  .creative-options {
    flex-wrap: wrap;
    gap: 4px;
  }
  .creative-options span {
    padding: 4px 5px;
    font-size: 8px;
  }
  .video-image {
    height: 180px;
  }
  .script-status {
    margin-top: 10px;
  }
  .publish-layout {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .publish-metrics {
    gap: 6px;
    margin-bottom: 14px;
  }
  .publish-metrics > div {
    padding: 9px 8px;
  }
  .publish-metrics small {
    font-size: 7px;
  }
  .publish-video {
    display: grid;
    grid-template-columns: 76px 1fr;
    gap: 12px;
    align-items: center;
  }
  .publish-cover {
    height: 84px;
  }
  .publish-cover > span {
    display: none;
  }
  .schedule-card {
    margin: 0;
  }
  .platform-row small {
    max-width: 100%;
  }
  .platform-row {
    gap: 8px;
    padding: 9px 8px;
  }
  .metrics {
    gap: 7px;
  }
  .metrics > div {
    padding: 9px;
  }
  .metrics strong {
    font-size: 21px;
  }
  .metrics em {
    font-size: 7px;
  }
  .analytics-filters {
    gap: 5px;
  }
  .analytics-filters > span {
    min-width: 0;
    gap: 8px;
    padding: 5px;
    font-size: 8px;
  }
  .bar-chart {
    gap: 7px;
  }
  .insight-summary {
    gap: 8px;
  }
  .insight-summary b {
    font-size: 10px;
  }
  .insight-summary small {
    font-size: 8px;
  }
  .insight-points {
    gap: 7px;
  }
  .is-compact .preview-content {
    min-height: 468px;
  }
}

/* The four homepage illustrations share one canvas and a consistent content hierarchy. */
.workflow-preview {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 620px;
}
.workflow-preview .preview-toolbar {
  flex: 0 0 38px;
}
.workflow-preview .preview-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  padding: 20px;
}
.workflow-preview .preview-heading {
  flex-shrink: 0;
  min-height: 20px;
  margin-bottom: 16px;
}
.workflow-preview .viral-layout,
.workflow-preview .accounts-layout,
.workflow-preview .analytics-layout {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}
.workflow-preview .viral-filters {
  flex-shrink: 0;
  margin-bottom: 12px;
}
.workflow-preview .viral-video-grid {
  flex: 1;
  min-height: 0;
}
.workflow-preview .viral-video-card {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.workflow-preview .viral-video-cover {
  flex: 1;
  min-height: 0;
  height: auto;
}
.workflow-preview .viral-video-metrics,
.workflow-preview .viral-card-actions {
  flex-shrink: 0;
}
.workflow-preview .efficiency-card {
  padding: 20px;
}
.workflow-preview .efficiency-card h3 {
  font-size: 16px;
}
.workflow-preview .efficiency-result strong {
  font-size: 38px;
}
.workflow-preview .efficiency-result strong span {
  font-size: 28px;
}
.workflow-preview .viral-remake-path {
  flex-shrink: 0;
  margin-top: 12px;
}
.workflow-preview .account-overview {
  gap: 10px;
  margin-bottom: 14px;
}
.workflow-preview .account-overview > div {
  gap: 6px;
  padding: 12px;
}
.workflow-preview .account-filters {
  flex-shrink: 0;
}
.workflow-preview .account-list-heading {
  margin: 14px 0 10px;
}
.workflow-preview .account-table-scroll {
  flex: 1;
  min-height: 0;
}
.workflow-preview .account-matrix-table {
  min-width: 0;
  height: 100%;
}
.workflow-preview .account-matrix-table td {
  padding: 7px 6px;
}
.workflow-preview .account-example-note {
  flex-shrink: 0;
  margin-top: 12px;
}
.workflow-preview .publish-metrics {
  flex-shrink: 0;
  margin-bottom: 12px;
}
.workflow-preview .publish-metrics > div {
  padding: 9px 10px;
}
.workflow-preview .publish-metrics dd {
  font-size: 22px;
}
.workflow-preview .publish-metrics small {
  margin-top: 3px;
  font-size: 7px;
}
.workflow-preview .publish-layout {
  flex-shrink: 0;
  grid-template-columns: minmax(0, 0.6fr) minmax(0, 1.4fr);
  gap: 12px;
  grid-template-rows: minmax(0, 1fr);
  height: 244px;
}
.workflow-preview .publish-video {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  grid-template-columns: 1fr;
  gap: 8px;
  min-height: 0;
}
.workflow-preview .publish-cover {
  height: 100%;
}
.workflow-preview .schedule-card {
  margin: 0;
  padding: 8px;
  font-size: 8px;
}
.workflow-preview .publish-platforms {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.workflow-preview .publish-platforms .results-topline {
  margin-bottom: 8px;
  font-size: 8px;
}
.workflow-preview .platform-row {
  flex: 1;
  gap: 7px;
  min-height: 0;
  margin-bottom: 5px;
  padding: 5px 7px;
}
.workflow-preview .platform-mark {
  width: 22px;
  height: 22px;
}
.workflow-preview .platform-performance {
  gap: 2px;
  min-width: 61px;
  line-height: 1.2;
}
.workflow-preview .platform-row b {
  display: block;
  line-height: 1.3;
}
.workflow-preview .platform-performance dd {
  font-size: 9px;
}
.workflow-preview .platform-row small {
  max-width: 140px;
  margin-top: 2px;
  font-size: 7px;
  line-height: 1.3;
}
.workflow-preview .publish-note {
  font-size: 7px;
}
.workflow-preview .exposure-trend {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  margin-top: 14px;
  padding: 12px 10px;
}
.workflow-preview .exposure-trend figcaption {
  flex-shrink: 0;
  gap: 3px;
}
.workflow-preview .exposure-trend svg {
  flex: 1;
  min-height: 0;
  height: 0;
  margin-top: 6px;
}
.workflow-preview .exposure-weeks {
  flex-shrink: 0;
}
.workflow-preview .analytics-filters {
  flex-shrink: 0;
  margin-bottom: 12px;
}
.workflow-preview .metrics {
  flex-shrink: 0;
  gap: 10px;
  margin-bottom: 16px;
}
.workflow-preview .metrics > div {
  padding: 10px;
}
.workflow-preview .bar-chart {
  flex: 1;
  min-height: 90px;
  margin-top: 12px;
}
.analytics-review {
  flex-shrink: 0;
  margin-top: 16px;
  border: 1px solid #e4ecf7;
  border-radius: 10px;
  background: #f9fbff;
  padding: 12px;
}
.review-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 10px;
}
.review-heading span {
  color: #91a1b6;
  font-size: 8px;
}
.review-content-row {
  display: grid;
  grid-template-columns: 28px 1fr 1fr 36px;
  align-items: center;
  gap: 9px;
  margin-top: 6px;
  color: #6a819a;
  font-size: 9px;
}
.review-content-row img {
  width: 28px;
  height: 28px;
  border-radius: 5px;
  object-fit: cover;
}
.review-content-row i {
  height: 6px;
  border-radius: 6px;
  background: #e8eef8;
  overflow: hidden;
}
.review-content-row i span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #78a8eb;
}
.review-content-row:nth-of-type(3) i span {
  background: #a8b6d9;
}
.review-content-row strong {
  color: #486c96;
  font-size: 10px;
  text-align: right;
}
.review-recommendation {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  border-top: 1px solid #e5edf7;
  padding-top: 9px;
  color: #7189a6;
  font-size: 9px;
}
.review-recommendation svg {
  flex-shrink: 0;
  color: #7186c9;
}
.review-recommendation b {
  margin-right: 10px;
  color: #486790;
}
@media (max-width: 760px) {
  .workflow-preview {
    height: 700px;
  }
}
@container (max-width: 520px) {
  .workflow-preview .preview-content {
    padding: 14px;
  }
  .workflow-preview .viral-video-grid {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 12px;
  }
  .workflow-preview .viral-video-card {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    grid-template-rows: minmax(0, 1fr) auto;
  }
  .workflow-preview .viral-video-cover {
    grid-row: 1 / -1;
    height: 100%;
  }
  .workflow-preview .viral-video-metrics {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
  }
  .workflow-preview .viral-card-actions {
    gap: 4px;
    padding: 6px;
  }
  .workflow-preview .viral-card-actions > span {
    font-size: 8px;
  }
  .workflow-preview .efficiency-card {
    padding: 16px;
  }
  .workflow-preview .efficiency-comparison {
    gap: 12px;
    margin: 14px 0;
  }
  .workflow-preview .efficiency-result {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .workflow-preview .efficiency-result p {
    margin: 0;
    font-size: 10px;
  }
  .workflow-preview .account-overview {
    gap: 6px;
  }
  .workflow-preview .account-overview > div {
    padding: 10px 7px;
  }
  .workflow-preview .account-overview > div > span {
    font-size: 8px;
  }
  .workflow-preview .account-overview .account-health {
    font-size: 9px;
  }
  .workflow-preview .account-identity {
    gap: 5px;
  }
  .workflow-preview .account-identity strong {
    font-size: 9px;
  }
  .workflow-preview .account-identity small {
    display: none;
  }
  .workflow-preview .account-platform-mark {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    font-size: 12px;
  }
  .workflow-preview .account-matrix-table {
    font-size: 9px;
  }
  .workflow-preview .account-matrix-table th,
  .workflow-preview .account-matrix-table td {
    padding-right: 3px;
    padding-left: 3px;
  }
  .workflow-preview .publish-layout {
    grid-template-columns: 1fr;
    grid-template-rows: 64px minmax(0, 1fr);
    height: 286px;
  }
  .workflow-preview .publish-video {
    grid-template-columns: 64px minmax(0, 1fr);
    grid-template-rows: 1fr;
    align-items: stretch;
  }
  .workflow-preview .publish-cover > span {
    display: none;
  }
  .workflow-preview .platform-row small {
    display: none;
  }
  .workflow-preview .platform-performance {
    display: flex;
    gap: 12px;
  }
  .workflow-preview .platform-performance > div {
    gap: 5px;
  }
  .workflow-preview .publish-metrics {
    gap: 6px;
  }
  .workflow-preview .publish-metrics > div {
    padding: 9px 7px;
  }
  .workflow-preview .publish-metrics dd {
    font-size: 20px;
  }
  .workflow-preview .publish-metrics small {
    font-size: 7px;
  }
  .workflow-preview .exposure-weeks li {
    font-size: 9px;
  }
  .workflow-preview .metrics {
    gap: 6px;
  }
  .workflow-preview .metrics > div {
    padding: 9px 7px;
  }
  .review-content-row {
    grid-template-columns: 26px 1.4fr 1fr 32px;
    gap: 6px;
    font-size: 8px;
  }
  .review-recommendation span {
    line-height: 1.7;
  }
  .review-recommendation b {
    display: block;
  }
}
</style>
