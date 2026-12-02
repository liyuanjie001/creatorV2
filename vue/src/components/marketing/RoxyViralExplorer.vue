<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { Flame, Search, Repeat2, X } from 'lucide-vue-next';

const keyword = ref('');
const category = ref('');
const country = ref('');
const videos = [
  {
    id: 'nail-glue',
    title: '免照灯美甲胶，轻松打造日常美甲',
    category: '美妆个护',
    country: '美国',
    tags: '美甲 指甲 胶水 nail glue',
    views: '570万',
    sales: '1万',
    revenue: '$98,652.00',
    duration: '00:37',
    image: 'viral-cover-1.jpg',
  },
  {
    id: 'home-fitness',
    title: '居家健身好物，开启每日训练',
    category: '运动健身',
    country: '美国',
    tags: '运动 腹部 塑形 fitness workout',
    views: '960万',
    sales: '6,329',
    revenue: '$279,592.58',
    duration: '00:22',
    image: 'viral-cover-2.jpg',
  },
  {
    id: 'drawing-board',
    title: '发光画板，让孩子的创意亮起来',
    category: '母婴玩具',
    country: '巴西',
    tags: '儿童 玩具 绘画 画板 drawing kids',
    views: '900万',
    sales: '5,082',
    revenue: '$36,238.46',
    duration: '00:35',
    image: 'viral-cover-3.jpg',
  },
  {
    id: 'mascara',
    title: '日常眼妆，一支睫毛膏的上妆对比',
    category: '美妆个护',
    country: '美国',
    tags: '美妆 化妆 眼睛 睫毛 mascara makeup',
    views: '230万',
    sales: '4,263',
    revenue: '$46,097.80',
    duration: '00:35',
    image: 'viral-cover-4.jpg',
  },
  {
    id: 'beauty-review',
    title: '美妆好物实测，分享真实使用感受',
    category: '美妆个护',
    country: '巴西',
    tags: '美妆 测评 好物 beauty review',
    views: '300万',
    sales: '4,164',
    revenue: '$22,921.69',
    duration: '00:50',
    image: 'viral-cover-5.jpg',
  },
];
const categories = [...new Set(videos.map((video) => video.category))];
const countries = [...new Set(videos.map((video) => video.country))];
const filteredVideos = computed(() => {
  const words = keyword.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return videos.filter((video) => {
    const text = `${video.title} ${video.category} ${video.country} ${video.tags}`.toLocaleLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (!category.value || video.category === category.value) &&
      (!country.value || video.country === country.value)
    );
  });
});
function resetFilters() {
  keyword.value = '';
  category.value = '';
  country.value = '';
}
</script>

<template>
  <div class="viral-explorer">
    <header class="explorer-heading">
      <div>
        <Flame :size="19" aria-hidden="true" />
        <h3>发现爆款，开启你的下一条视频</h3>
      </div>
      <span>示例内容与数据</span>
    </header>
    <div class="explorer-filters" role="search" aria-label="搜索爆款视频">
      <label class="explorer-search">
        <Search :size="17" aria-hidden="true" />
        <input
          v-model="keyword"
          type="search"
          aria-label="搜索爆款视频"
          placeholder="搜索产品、关键词或内容方向…"
        />
        <button v-if="keyword" type="button" aria-label="清空关键词" @click="keyword = ''">
          <X :size="14" aria-hidden="true" />
        </button>
      </label>
      <label class="explorer-select">
        品类
        <select v-model="category" aria-label="筛选品类">
          <option value="">全部品类</option>
          <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="explorer-select">
        国家/地区
        <select v-model="country" aria-label="筛选国家或地区">
          <option value="">全部地区</option>
          <option v-for="item in countries" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
    </div>
    <p class="explorer-results" role="status" aria-live="polite">
      找到 {{ filteredVideos.length }} 条视频
      <span>选择灵感，登录后开始复刻创作</span>
    </p>
    <div v-if="filteredVideos.length" class="explorer-grid">
      <article v-for="video in filteredVideos" :key="video.id" class="explorer-card">
        <div class="explorer-cover">
          <img
            :src="`/images/roxy-showcase/${video.image}`"
            :alt="video.title"
            width="309"
            height="263"
            loading="lazy"
          />
          <span class="explorer-platform">♪ TikTok</span>
          <span class="explorer-duration">{{ video.duration }}</span>
          <span class="explorer-country">{{ video.country }}</span>
        </div>
        <div class="explorer-card-body">
          <span class="explorer-category">{{ video.category }}</span>
          <h4>{{ video.title }}</h4>
          <dl class="explorer-metrics">
            <div>
              <dt>浏览量</dt>
              <dd>{{ video.views }}</dd>
            </div>
            <div>
              <dt>销量</dt>
              <dd>{{ video.sales }}</dd>
            </div>
            <div class="explorer-revenue">
              <dt>销售额</dt>
              <dd>{{ video.revenue }}</dd>
            </div>
          </dl>
          <RouterLink
            class="explorer-remake"
            to="/auth?mode=login"
            :aria-label="`复刻：${video.title}，前往登录`"
          >
            <Repeat2 :size="15" aria-hidden="true" />
            复刻
          </RouterLink>
        </div>
      </article>
    </div>
    <div v-else class="explorer-empty">
      <Search :size="28" aria-hidden="true" />
      <h4>没有找到匹配的视频</h4>
      <p>试试其他关键词，或调整品类与国家/地区。</p>
      <button type="button" @click="resetFilters">重置筛选</button>
    </div>
  </div>
</template>

<style scoped>
.viral-explorer {
  padding: 26px;
  border-radius: 11px;
  background: #fff;
  color: #25415e;
}
.explorer-heading,
.explorer-heading > div {
  display: flex;
  align-items: center;
  gap: 8px;
}
.explorer-heading {
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}
.explorer-heading svg {
  flex-shrink: 0;
  color: #3296df;
}
.explorer-heading h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 650;
}
.explorer-heading > span {
  flex-shrink: 0;
  color: #8b9aaf;
  font-size: 11px;
}
.explorer-filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.explorer-search,
.explorer-select {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  border: 1px solid #dfe8f3;
  border-radius: 8px;
  background: #fafcff;
  padding: 0 12px;
  color: #8399b3;
}
.explorer-search {
  flex: 1 1 280px;
  min-width: 0;
}
.explorer-search:focus-within,
.explorer-select:focus-within {
  outline: 2px solid #91c9ff;
  outline-offset: 2px;
}
.explorer-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #365777;
  font: inherit;
  font-size: 12px;
}
.explorer-search input::placeholder {
  color: #8d9fb4;
}
.explorer-search button {
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 4px;
  background: transparent;
  padding: 4px;
  color: #718ba5;
  cursor: pointer;
}
.explorer-select {
  flex: 0 1 auto;
  font-size: 11px;
}
.explorer-select select {
  min-width: 86px;
  border: 0;
  outline: 0;
  background: transparent;
  color: #3c5b7c;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.explorer-results {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin: 18px 0 12px;
  color: #607d9c;
  font-size: 11px;
}
.explorer-results span {
  color: #91a2b5;
}
.explorer-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}
.explorer-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #e3ebf4;
  border-radius: 12px;
  box-shadow: 0 4px 14px #17355206;
}
.explorer-cover {
  position: relative;
  background: #edf2f7;
}
.explorer-cover img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 309 / 263;
  object-fit: cover;
}
.explorer-platform,
.explorer-duration,
.explorer-country {
  position: absolute;
  border: 1px solid #ffffff55;
  border-radius: 5px;
  background: #173552a8;
  padding: 3px 5px;
  color: white;
  font-size: 9px;
}
.explorer-platform {
  top: 8px;
  left: 8px;
}
.explorer-duration {
  top: 8px;
  right: 8px;
}
.explorer-country {
  bottom: 8px;
  right: 8px;
}
.explorer-card-body {
  padding: 12px;
}
.explorer-category {
  color: #879cb3;
  font-size: 10px;
}
.explorer-card h4 {
  min-height: 38px;
  margin: 6px 0 12px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
}
.explorer-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 6px;
  margin: 0 0 14px;
}
.explorer-metrics dt {
  color: #899bb0;
  font-size: 10px;
}
.explorer-metrics dd {
  margin: 4px 0 0;
  color: #375b80;
  font-size: 13px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.explorer-revenue {
  grid-column: 1 / -1;
}
.explorer-revenue dd {
  color: #29866f;
}
.explorer-remake {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #d4e8fb;
  border-radius: 7px;
  background: #eaf5ff;
  padding: 9px 6px;
  color: #227dc3;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
}
.explorer-remake:hover {
  background: #d9edff;
  border-color: #a8d1f6;
}
.explorer-remake:focus-visible,
button:focus-visible {
  outline: 3px solid #77a9ea;
  outline-offset: 3px;
}
.explorer-empty {
  display: flex;
  min-height: 310px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: #8da5bd;
  text-align: center;
}
.explorer-empty h4 {
  margin: 12px 0 5px;
  color: #486c8e;
  font-size: 15px;
}
.explorer-empty p {
  margin: 0 0 16px;
  font-size: 12px;
}
.explorer-empty button {
  border: 1px solid #d5e7f8;
  border-radius: 7px;
  background: #eef7ff;
  padding: 8px 16px;
  color: #297fc1;
  font-size: 12px;
  cursor: pointer;
}
@media (max-width: 1000px) {
  .explorer-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .viral-explorer {
    padding: 16px 12px;
  }
  .explorer-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
  }
  .explorer-heading h3 {
    font-size: 14px;
  }
  .explorer-heading > span {
    font-size: 10px;
  }
  .explorer-search {
    flex-basis: 100%;
  }
  .explorer-select {
    flex: 1;
    min-width: 0;
    padding: 0 8px;
    gap: 5px;
  }
  .explorer-select select {
    min-width: 0;
    flex: 1;
    font-size: 11px;
  }
  .explorer-results {
    flex-direction: column;
    gap: 5px;
  }
  .explorer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
  }
  .explorer-card-body {
    padding: 10px;
  }
  .explorer-card h4 {
    min-height: 54px;
  }
  .explorer-platform,
  .explorer-duration,
  .explorer-country {
    font-size: 8px;
  }
}
</style>
