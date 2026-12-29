<script setup lang="ts">
import { jiangxiTodos } from '../../data/jiangxi'

const readyItems = [
  {
    title: '去程车票',
    meta: '1/1 · T698',
    detail: '08:35 深圳北 → 12:15 南昌东',
  },
  {
    title: '南昌酒店',
    meta: '2 晚',
    detail: '如家派柏·云酒店，连住不换房',
  },
  {
    title: '1 月 3 日去程',
    meta: '07:08',
    detail: '南昌东 → 景德镇北，二等座已出票',
  },
  {
    title: '1 月 3 日返程',
    meta: '分段票',
    detail: '18:56 至鄱阳，补票续乘深圳北',
  },
  {
    title: '中国陶瓷博物馆',
    meta: '已预约',
    detail: '1 月 3 日上午，预约已经完成',
  },
  {
    title: '行李寄存',
    meta: '已确认',
    detail: '景德镇北南广场 B1 · 快乐出行平价便利店',
  },
]

const focusTodoIds = ['return-train-details', 'return-extension', 'early-transfer', 'jingdezhen-day3']
const focusTodos = focusTodoIds
  .map((id) => jiangxiTodos.find((todo) => todo.id === id))
  .filter((todo) => todo !== undefined)
const otherTodos = jiangxiTodos.filter((todo) => !focusTodoIds.includes(todo.id))
</script>

<template>
  <section class="prep-view space-view" aria-labelledby="prep-title">
    <header class="prep-hero">
      <p>出发前只看重点</p>
      <h1 id="prep-title" class="jiangxi-serif">准备清单</h1>
      <span>已经订好的不用反复看。现在只处理 {{ focusTodos.length }} 件事。</span>
    </header>

    <section class="ready-card" aria-labelledby="ready-title">
      <header class="section-head">
        <h2 id="ready-title" class="jiangxi-serif">已经搞定</h2>
        <span>{{ readyItems.length }} 项</span>
      </header>

      <div class="ready-list">
        <article v-for="item in readyItems" :key="item.title" class="ready-item">
          <span class="check" aria-hidden="true">✓</span>
          <div>
            <strong>{{ item.title }}</strong>
            <p>{{ item.detail }}</p>
          </div>
          <small>{{ item.meta }}</small>
        </article>
      </div>
    </section>

    <section class="focus-section" aria-labelledby="focus-title">
      <header class="section-head">
        <div>
          <p>按优先级</p>
          <h2 id="focus-title" class="jiangxi-serif">现在要处理</h2>
        </div>
        <span>{{ focusTodos.length }} 项</span>
      </header>

      <div class="focus-list">
        <article v-for="todo in focusTodos" :key="todo.id" class="focus-item">
          <span class="priority" :class="`priority--${todo.priority.toLowerCase()}`">{{ todo.priority }}</span>
          <div>
            <h3>{{ todo.title }}</h3>
            <p>{{ todo.detail }}</p>
          </div>
        </article>
      </div>
    </section>

    <details class="more-card">
      <summary>
        <span>
          <strong>其余准备</strong>
          <small>拍照机位、景点、天气与备用方案</small>
        </span>
        <b>{{ otherTodos.length }} 项</b>
      </summary>
      <div class="more-list">
        <div v-for="todo in otherTodos" :key="todo.id" class="more-item">
          <span>{{ todo.priority }}</span>
          <strong>{{ todo.title }}</strong>
        </div>
      </div>
    </details>

    <p class="prep-footnote">暂时不用把所有信息一次看完，确认一项就划掉一项。</p>
  </section>
</template>

<style scoped>
.prep-view {
  display: grid;
  gap: 18px;
}

.prep-hero {
  padding: 10px 3px 2px;
}

.prep-hero > p {
  margin: 0;
  color: var(--cobalt);
  font-size: 0.8rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.prep-hero h1 {
  margin: 6px 0 0;
  font-size: clamp(2.5rem, 12vw, 3.2rem);
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 1.05;
}

.prep-hero > span {
  display: block;
  max-width: 330px;
  margin-top: 12px;
  color: var(--ink-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.ready-card,
.focus-section,
.more-card {
  border: 1px solid rgba(49, 93, 130, 0.11);
  border-radius: 23px;
  background: rgba(251, 249, 244, 0.72);
}

.ready-card {
  padding: 16px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.section-head h2 {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.section-head > span,
.section-head > div > p {
  margin: 0;
  color: var(--ink-faint);
  font-size: 0.8rem;
  font-weight: 650;
}

.section-head > div > p {
  color: var(--cobalt);
  margin-bottom: 2px;
}

.ready-list {
  display: grid;
  margin-top: 12px;
}

.ready-item {
  display: grid;
  align-items: start;
  gap: 11px;
  padding: 13px 0;
  border-top: 1px solid rgba(49, 93, 130, 0.1);
  grid-template-columns: 28px minmax(0, 1fr) auto;
}

.check {
  display: grid;
  width: 25px;
  height: 25px;
  place-items: center;
  border-radius: 50%;
  color: #4e7068;
  background: rgba(126, 157, 150, 0.15);
  font-size: 0.8rem;
  font-weight: 800;
}

.ready-item strong {
  display: block;
  font-size: 0.96rem;
}

.ready-item p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.85rem;
  line-height: 1.55;
}

.ready-item small {
  padding-top: 2px;
  color: var(--cobalt);
  font-size: 0.8rem;
  font-weight: 700;
  white-space: nowrap;
}

.focus-section {
  padding: 16px;
  background:
    radial-gradient(circle at 100% 0, rgba(133, 105, 78, 0.09), transparent 10rem),
    rgba(251, 249, 244, 0.76);
}

.focus-list {
  display: grid;
  gap: 8px;
  margin-top: 13px;
}

.focus-item {
  display: grid;
  align-items: start;
  gap: 11px;
  padding: 13px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.5);
  grid-template-columns: 38px minmax(0, 1fr);
}

.priority {
  display: grid;
  width: 36px;
  height: 27px;
  place-items: center;
  border-radius: 9px;
  color: #765b42;
  background: rgba(133, 105, 78, 0.1);
  font-size: 0.8rem;
  font-weight: 800;
}

.priority--p1 {
  color: #4e7068;
  background: rgba(126, 157, 150, 0.13);
}

.focus-item h3 {
  margin: 1px 0 0;
  font-size: 0.96rem;
  line-height: 1.45;
}

.focus-item p {
  margin: 4px 0 0;
  color: var(--ink-muted);
  font-size: 0.85rem;
  line-height: 1.65;
}

.more-card {
  overflow: hidden;
}

.more-card summary {
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 16px;
  cursor: pointer;
  list-style: none;
}

.more-card summary::-webkit-details-marker {
  display: none;
}

.more-card summary > span {
  display: grid;
  gap: 2px;
}

.more-card summary strong {
  font-size: 0.96rem;
}

.more-card summary small {
  color: var(--ink-muted);
  font-size: 0.8rem;
}

.more-card summary b {
  color: var(--cobalt);
  font-size: 0.8rem;
  white-space: nowrap;
}

.more-list {
  display: grid;
  padding: 0 16px 10px;
}

.more-item {
  display: grid;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-top: 1px solid rgba(49, 93, 130, 0.09);
  grid-template-columns: 34px minmax(0, 1fr);
}

.more-item span {
  color: var(--ink-faint);
  font-size: 0.8rem;
  font-weight: 750;
}

.more-item strong {
  font-size: 0.88rem;
  font-weight: 650;
}

.prep-footnote {
  margin: 0;
  color: var(--ink-faint);
  font-size: 0.8rem;
  text-align: center;
}

@media (min-width: 560px) {
  .prep-view {
    max-width: 680px;
    margin: 0 auto;
  }
}

@media (max-width: 360px) {
  .prep-hero h1 {
    font-size: 2.4rem;
  }

  .ready-item {
    grid-template-columns: 28px minmax(0, 1fr);
  }

  .ready-item small {
    grid-column: 2;
  }
}
</style>
