<script setup lang="ts">
import { Eye, Heart, Send, UsersRound } from 'lucide-vue-next';
const heroPlatforms = [
  { name: 'TikTok', mark: '♪' },
  { name: 'Instagram', mark: '◎' },
  { name: 'Facebook', mark: 'f' },
  { name: 'YouTube', mark: '▶' },
  { name: 'X', mark: '𝕏' },
];
const heroAccountGroups = [
  { initial: 'B', name: '品牌主账号' },
  { initial: 'P', name: '产品内容号' },
  { initial: 'R', name: '区域运营号' },
];
const heroMetrics = [
  { value: '2,000', label: '服务品牌与团队', unit: '', suffix: '+', icon: UsersRound },
  { value: '100', label: '累计发布视频', unit: '万', suffix: '+', icon: Send },
  { value: '10', label: '累计内容曝光', unit: '亿', suffix: '+', icon: Eye },
  { value: '8.6', label: '平均内容互动率', unit: '%', suffix: '', icon: Heart },
];
</script>

<template>
  <div class="hero-showcase" aria-label="矩阵运营数据示意">
    <div class="hero-network">
      <div class="network-orbits" aria-hidden="true">
        <span class="orbit-track orbit-outer" />
        <span class="orbit-track orbit-inner" />
        <span class="orbit-point point-start" />
        <span class="orbit-point point-end" />
      </div>
      <div class="network-accounts" aria-label="账号管理示意">
        <span class="network-label">
          <UsersRound :size="13" />
          连接你的账号
        </span>
        <div v-for="account in heroAccountGroups" :key="account.initial" class="network-node">
          <span class="network-avatar" aria-hidden="true">{{ account.initial }}</span>
          <span>{{ account.name }}</span>
        </div>
      </div>
      <section class="hero-data-panel" aria-labelledby="hero-data-title">
        <div class="data-panel-heading">
          <div class="data-brand">
            <span class="data-brand-mark" aria-hidden="true">R</span>
            <div>
              <strong>RoxyStudio</strong>
              <span id="hero-data-title">平台服务概览</span>
            </div>
          </div>
          <span class="data-example-badge">示例数据</span>
        </div>
        <dl class="hero-metrics" aria-describedby="hero-metrics-note">
          <div v-for="metric in heroMetrics" :key="metric.label" class="hero-metric">
            <dt>
              <span class="metric-icon" aria-hidden="true">
                <component :is="metric.icon" :size="15" />
              </span>
              {{ metric.label }}
            </dt>
            <dd>
              <span class="metric-value">{{ metric.value }}</span>
              <span v-if="metric.unit" class="metric-unit">{{ metric.unit }}</span>
              <sup v-if="metric.suffix">{{ metric.suffix }}</sup>
            </dd>
          </div>
        </dl>
        <p id="hero-metrics-note" class="data-panel-footer">数据仅为展示示例，非平台实际运营统计</p>
      </section>
      <div class="network-platforms" aria-label="多平台分发示意">
        <span class="network-label">
          <Send :size="13" />
          连接全球平台
        </span>
        <div v-for="platform in heroPlatforms" :key="platform.name" class="network-node">
          <span
            class="network-platform-icon"
            :class="`platform-${platform.name.toLowerCase()}`"
            aria-hidden="true"
          >
            {{ platform.mark }}
          </span>
          <span>{{ platform.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-showcase {
  max-width: 1180px;
  margin: 64px auto 0;
}
.hero-network {
  position: relative;
  display: grid;
  grid-template-columns: minmax(140px, 1fr) minmax(0, 560px) minmax(140px, 1fr);
  align-items: center;
  gap: 42px;
  padding: 34px 14px;
  isolation: isolate;
}
.network-orbits {
  position: absolute;
  z-index: -1;
  inset: 0 3%;
  pointer-events: none;
}
.orbit-track {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 99%;
  height: 70%;
  border: 1px solid #c5dbf2;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(-12deg);
}
.orbit-inner {
  width: 88%;
  height: 92%;
  border-color: #dce3f5;
  transform: translate(-50%, -50%) rotate(12deg);
}
.orbit-point {
  position: absolute;
  width: 8px;
  height: 8px;
  border: 2px solid white;
  border-radius: 50%;
  background: #79adeb;
  box-shadow: 0 0 0 5px #eaf2ff;
}
.point-start {
  top: 8%;
  left: 29%;
}
.point-end {
  right: 29%;
  bottom: 8%;
  background: #a997d6;
  box-shadow: 0 0 0 5px #f0edfa;
}
.hero-data-panel {
  position: relative;
  z-index: 1;
  border: 1px solid #fff;
  border-radius: 22px;
  background: linear-gradient(140deg, #fffffffa, #f7fbfffa);
  padding: 24px;
  box-shadow:
    0 24px 65px #375f8d14,
    0 2px 8px #375f8d08;
}
.data-panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 18px;
  border-bottom: 1px solid #e7eef6;
}
.data-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.data-brand-mark {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 11px;
  background: linear-gradient(145deg, #2d91f1, #2360c2);
  color: white;
  font-size: 22px;
  font-weight: 750;
  font-style: italic;
}
.data-brand strong {
  display: block;
  color: #274665;
  font-size: 14px;
  letter-spacing: -0.3px;
}
.data-brand div > span {
  display: block;
  margin-top: 3px;
  color: #8b9db2;
  font-size: 9px;
}
.data-example-badge {
  border: 1px solid #e3ebf4;
  border-radius: 5px;
  padding: 4px 7px;
  color: #859cb7;
  font-size: 9px;
}
.hero-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0;
  margin: 7px 0 0;
}
.hero-metric {
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;
  justify-content: center;
  gap: 13px;
  min-width: 0;
  padding: 28px 12px;
}
.hero-metric:nth-child(odd) {
  border-right: 1px solid #e9eff6;
}
.hero-metric:nth-child(-n + 2) {
  border-bottom: 1px solid #e9eff6;
}
.hero-metric:nth-child(even) {
  padding-left: 27px;
}
.metric-icon {
  display: grid;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  place-items: center;
  border-radius: 10px;
  background: #eaf3ff;
  color: #4782c3;
}
.hero-metric:nth-child(2) .metric-icon {
  background: #e9f5f1;
  color: #5d9784;
}
.hero-metric:nth-child(3) .metric-icon {
  background: #f0edfa;
  color: #8b78b5;
}
.hero-metric:nth-child(4) .metric-icon {
  background: #fff1e8;
  color: #c49169;
}
.hero-metric dt {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #657d98;
  font-size: 10px;
}
.hero-metric dd {
  margin: 0;
  color: #1658a5;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 700;
  font-variant-numeric: lining-nums tabular-nums;
  letter-spacing: -1px;
  line-height: 1.1;
  white-space: nowrap;
}
.metric-unit {
  margin-left: 3px;
  font-size: 0.65em;
  font-weight: 750;
  letter-spacing: 0;
}
.hero-metric dd sup {
  position: relative;
  top: -0.45em;
  margin-left: 3px;
  font-size: 0.43em;
  vertical-align: baseline;
  letter-spacing: 0;
}
.data-panel-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 5px 0 0;
  border-top: 1px solid #e7eef6;
  padding-top: 15px;
  color: #8c9eb3;
  font-size: 9px;
}
.data-panel-footer > span {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #afc7e5;
}
.network-accounts,
.network-platforms {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 19px;
}
.network-platforms {
  gap: 12px;
}
.network-node {
  display: inline-flex;
  min-width: 130px;
  align-items: center;
  gap: 10px;
  border: 1px solid #ffffff;
  border-radius: 14px;
  background: #fffffff2;
  padding: 10px 14px 10px 10px;
  box-shadow: 0 8px 24px #3c638f0e;
  color: #64809f;
  font-size: 11px;
  white-space: nowrap;
}
.network-accounts .network-node:nth-of-type(1) {
  transform: translateX(18px) rotate(-5deg);
}
.network-accounts .network-node:nth-of-type(2) {
  transform: translateX(-14px) rotate(2deg);
}
.network-accounts .network-node:nth-of-type(3) {
  transform: translateX(12px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(1) {
  transform: translateX(-14px) rotate(4deg);
}
.network-platforms .network-node:nth-of-type(2) {
  transform: translateX(12px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(3) {
  transform: translateX(-8px) rotate(3deg);
}
.network-platforms .network-node:nth-of-type(4) {
  transform: translateX(14px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(5) {
  transform: translateX(-10px) rotate(2deg);
}
.network-avatar,
.network-platform-icon {
  display: grid;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9px;
  background: #deebff;
  color: #5182bd;
  font-size: 13px;
  font-weight: 650;
}
.network-accounts .network-node:nth-of-type(2) .network-avatar {
  background: #e8e2fa;
  color: #8b76b5;
}
.network-accounts .network-node:nth-of-type(3) .network-avatar {
  background: #def3ed;
  color: #5b9884;
}
.network-platform-icon {
  background: #132338;
  color: white;
  font-size: 19px;
}
.network-platform-icon.platform-instagram {
  background: linear-gradient(135deg, #7d4dd3, #d64b89, #efae5a);
}
.network-platform-icon.platform-facebook {
  background: #2479ea;
}
.network-platform-icon.platform-youtube {
  background: #f03c3c;
  font-size: 15px;
}
.network-platform-icon.platform-x {
  background: #111827;
}
.network-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 1px;
  color: #8da2bb;
  font-size: 10px;
}

/* Preserve the original illustration within the updated two-column hero. */
.hero-showcase {
  min-width: 0;
  width: 100%;
  margin: 0;
}
.hero-network {
  grid-template-columns: 90px minmax(0, 1fr) 90px;
  gap: 12px;
  padding: 35px 0;
}
.hero-data-panel {
  padding: 18px 15px;
  border-color: #e2edf9;
  border-radius: 18px;
}
.hero-metric {
  padding: 25px 8px;
  gap: 10px;
}
.hero-metric:nth-child(even) {
  padding-left: 17px;
}
.hero-metric dd {
  font-size: 30px;
}
.hero-metric dt {
  gap: 5px;
  font-size: 9px;
}
.metric-icon {
  width: 22px;
  height: 22px;
  flex-basis: 22px;
  border-radius: 7px;
}
.metric-icon svg {
  width: 12px;
}
.network-node {
  min-width: 90px;
  padding: 9px 6px;
  gap: 5px;
  font-size: 9px;
  border-radius: 10px;
}
.network-avatar,
.network-platform-icon {
  width: 23px;
  height: 23px;
  font-size: 13px;
  border-radius: 7px;
}
.network-label {
  font-size: 8px;
  gap: 3px;
  white-space: nowrap;
}
.network-label svg {
  width: 11px;
}
.network-accounts .network-node:nth-of-type(n),
.network-platforms .network-node:nth-of-type(n) {
  transform: rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(even) {
  transform: rotate(3deg);
}
.data-brand {
  gap: 7px;
}
.data-brand-mark {
  width: 30px;
  height: 30px;
  font-size: 19px;
}
.data-brand strong {
  font-size: 12px;
}
.data-brand div > span {
  font-size: 8px;
}
.data-example-badge {
  padding: 3px 4px;
  font-size: 8px;
  white-space: nowrap;
}
.data-panel-footer {
  font-size: 8px;
  text-align: center;
  line-height: 1.7;
}
@media (min-width: 1500px) {
  .hero-network {
    grid-template-columns: 102px minmax(0, 1fr) 102px;
    gap: 16px;
  }
  .hero-metric dd {
    font-size: 34px;
  }
}
@media (min-width: 701px) and (max-width: 1050px) {
  .hero-network {
    grid-template-columns: 1fr 1fr;
    gap: 20px 10px;
    padding: 20px 0;
  }
  .hero-data-panel {
    grid-column: 1 / -1;
    grid-row: 1;
  }
  .network-accounts,
  .network-platforms {
    gap: 8px;
  }
  .network-accounts {
    align-self: start;
  }
  .network-platforms {
    grid-template-columns: 1fr 1fr;
    gap: 8px 5px;
  }
  .network-platforms .network-label {
    grid-column: 1 / -1;
  }
  .network-platforms .network-node {
    min-width: 0;
    font-size: 0;
    padding: 6px;
  }
  .network-platforms .network-node:last-child {
    grid-column: 1 / -1;
  }
}
@media (max-width: 700px) {
  .hero-network {
    grid-template-columns: 74px minmax(0, 1fr) 74px;
    gap: 8px;
    padding: 25px 0;
  }
  .network-node {
    min-width: 74px;
    font-size: 8px;
    padding: 7px 4px;
    gap: 4px;
  }
  .network-avatar,
  .network-platform-icon {
    width: 19px;
    height: 19px;
    border-radius: 5px;
    font-size: 11px;
  }
  .network-label {
    font-size: 7px;
  }
  .network-label svg {
    display: none;
  }
  .hero-data-panel {
    padding: 12px 8px;
    border-radius: 12px;
  }
  .data-brand-mark {
    display: none;
  }
  .data-brand strong {
    font-size: 11px;
  }
  .data-example-badge {
    font-size: 6px;
    padding: 2px 3px;
  }
  .hero-metric {
    padding: 20px 3px;
    gap: 8px;
  }
  .hero-metric:nth-child(even) {
    padding-left: 7px;
  }
  .hero-metric dd {
    font-size: 25px;
  }
  .hero-metric dt {
    font-size: 7px;
    gap: 3px;
  }
  .metric-icon {
    display: none;
  }
  .data-panel-heading {
    gap: 5px;
    padding-bottom: 12px;
  }
  .data-panel-footer {
    font-size: 6px;
    padding-top: 10px;
  }
  .network-accounts,
  .network-platforms {
    gap: 10px;
  }
}
@media (max-width: 420px) {
  .hero-network {
    grid-template-columns: 1fr 1fr;
    gap: 20px 12px;
    padding: 20px 0;
  }
  .hero-data-panel {
    grid-column: 1 / -1;
    grid-row: 1;
    padding: 18px;
  }
  .hero-metric {
    padding: 23px 9px;
  }
  .hero-metric:nth-child(even) {
    padding-left: 22px;
  }
  .hero-metric dd {
    font-size: 33px;
  }
  .hero-metric dt {
    font-size: 10px;
    gap: 6px;
  }
  .metric-icon {
    display: grid;
  }
  .data-brand-mark {
    display: grid;
  }
  .data-brand strong {
    font-size: 13px;
  }
  .data-example-badge {
    font-size: 8px;
    padding: 3px 6px;
  }
  .data-panel-footer {
    font-size: 8px;
  }
  .network-node {
    min-width: 122px;
    padding: 8px 10px;
    font-size: 10px;
    gap: 7px;
  }
  .network-avatar,
  .network-platform-icon {
    width: 25px;
    height: 25px;
    font-size: 15px;
  }
  .network-accounts {
    align-self: start;
  }
  .network-label {
    font-size: 9px;
  }
  .network-accounts .network-node:nth-of-type(n),
  .network-platforms .network-node:nth-of-type(n) {
    transform: none;
  }
  .network-orbits {
    inset: 0 -10px;
  }
  .orbit-track {
    height: 92%;
  }
  .orbit-inner {
    height: 102%;
  }
}
</style>
