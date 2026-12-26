<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { jiangxiTodos } from '../../data/jiangxi'

const prepItems = [
  {
    index: '01',
    title: '去程已出票',
    kicker: '08:35 深圳北 → 南昌东',
    copy: '当前二等座 ¥440 / 人，两人共 ¥880；另有 06:55 / ¥390 的改签候补，成功后再更新费用。',
    state: '已出票',
  },
  {
    index: '02',
    title: '南昌酒店已订',
    kicker: '2 晚 · ¥362',
    copy: '如家派柏·云酒店（南昌青山湖万达李巷地铁站店），青山湖区解放东路 1888 号；1 月 1 日、2 日连住。',
    state: '已确认',
  },
  {
    index: '03',
    title: '江西省博物馆已预约',
    kicker: '1 月 1 日下午场',
    copy: '按预约时段入馆并带好身份证；八一起义纪念馆、省美术馆按当前路线只拍外观，不安排进馆。',
    state: '已预约',
  },
  {
    index: '04',
    title: '南昌 → 景德镇 → 深圳',
    kicker: '1 月 3 日 · 待购票',
    copy: '07:08 南昌东 → 07:50 景德镇北；18:39 景德镇北 → 22:54 深圳北。两段票 12 月 20 日开售。',
    state: '12.20 开售',
  },
  {
    index: '05',
    title: '行李寄存与早班车',
    kicker: '出发前确认',
    copy: '确认景德镇寄存点营业时间，并提前预约南昌酒店到南昌东的清晨用车。',
    state: '待确认',
  },
]

const priorityLabels = {
  P0: '先处理',
  P1: '随后',
  P2: '出发前',
}
</script>

<template>
  <section class="prep-view space-view" aria-labelledby="prep-title">
    <header class="prep-heading">
      <div>
        <p class="eyebrow">Before we go</p>
        <h1 id="prep-title" class="jiangxi-serif">行前，按路线准备</h1>
      </div>
      <span class="prep-seal">备</span>
    </header>

    <p class="prep-intro">去程、南昌酒店和省博预约已经确认；继续处理改签、景德镇车票与行李寄存，不把未购票的支出提前算掉。</p>

    <PorcelainPanel class="prep-lead" tone="tinted">
      <span class="lead-mark" aria-hidden="true">茶</span>
      <div>
        <strong>已锁定：去程车票 + 南昌 2 晚酒店 + 省博预约</strong>
        <p>当前已确认支出 ¥1,242；省博已约 1 月 1 日下午场。接下来盯改签结果，并在 12 月 20 日开售后购买景德镇两段票。</p>
      </div>
    </PorcelainPanel>

    <div class="prep-grid">
      <article v-for="item in prepItems" :key="item.index" class="prep-card">
        <div class="prep-card-top">
          <span class="prep-index">{{ item.index }}</span>
          <span class="prep-state">{{ item.state }}</span>
        </div>
        <div class="prep-copy">
          <span>{{ item.kicker }}</span>
          <h2 class="jiangxi-serif">{{ item.title }}</h2>
          <p>{{ item.copy }}</p>
        </div>
      </article>
    </div>

    <section class="todo-section" aria-labelledby="todo-title">
      <header class="todo-heading">
        <div>
          <p class="eyebrow">Todo</p>
          <h2 id="todo-title" class="jiangxi-serif">待确认清单</h2>
        </div>
        <span>按优先级</span>
      </header>
      <p class="todo-intro">先处理 P0，其他项目后面再逐项看，不急着一次填满。</p>

      <div class="todo-list">
        <article
          v-for="todo in jiangxiTodos"
          :key="todo.id"
          class="todo-item"
          :class="`todo-item--${todo.priority.toLowerCase()}`"
        >
          <span class="todo-priority">{{ todo.priority }}</span>
          <div class="todo-copy">
            <h3>{{ todo.title }}</h3>
            <p>{{ todo.detail }}</p>
          </div>
          <span class="todo-status">{{ priorityLabels[todo.priority] }}</span>
        </article>
      </div>
    </section>

    <PorcelainPanel class="prep-next">
      <div>
        <span>路线基准</span>
        <strong>1.1 南昌抵达 · 1.2 南昌市区 · 1.3 景德镇返深</strong>
      </div>
      <RouterLink to="/jiangxi/route">回到路线页 <span aria-hidden="true">→</span></RouterLink>
    </PorcelainPanel>
  </section>
</template>
<style scoped>
.prep-view {
  display: grid;
  gap: 14px;
}

.prep-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 6px 2px 0;
}

.prep-heading h1 {
  margin: 4px 0 0;
  font-size: 1.9rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.prep-seal {
  display: grid;
  width: 46px;
  height: 46px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(133, 105, 78, 0.2);
  border-radius: 47% 53% 48% 52%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.86rem;
  transform: rotate(4deg);
}

.prep-intro {
  max-width: 340px;
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.65rem;
  line-height: 1.7;
}

.prep-lead {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  background:
    radial-gradient(circle at 92% 10%, rgba(126, 157, 150, 0.13), transparent 9rem),
    linear-gradient(145deg, rgba(126, 157, 150, 0.11), rgba(251, 249, 244, 0.74));
}

.lead-mark {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(126, 157, 150, 0.25);
  border-radius: 50%;
  color: #56756e;
  font-family: var(--font-serif);
  font-size: 0.72rem;
}

.prep-lead strong {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
}

.prep-lead p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.65;
}

.prep-grid {
  display: grid;
  gap: 9px;
}

.prep-card {
  position: relative;
  overflow: hidden;
  display: grid;
  min-height: 150px;
  padding: 15px 16px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 23px;
  background:
    radial-gradient(circle at 93% 12%, rgba(49, 93, 130, 0.055), transparent 7rem),
    rgba(251, 249, 244, 0.66);
}

.prep-card::after {
  position: absolute;
  right: -27px;
  bottom: -37px;
  width: 104px;
  height: 104px;
  border: 1px solid rgba(49, 93, 130, 0.07);
  border-radius: 50%;
  content: "";
}

.prep-card:nth-child(even)::after {
  border-color: rgba(133, 105, 78, 0.08);
  border-style: dashed;
}

.prep-card-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.prep-index {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.64rem;
  font-style: italic;
}

.prep-state {
  padding: 4px 8px;
  border-radius: 999px;
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.045);
  font-size: 0.5rem;
  font-weight: 700;
}

.prep-copy {
  position: relative;
  z-index: 1;
  align-self: end;
  margin-top: 23px;
}

.prep-copy > span {
  color: var(--tea);
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.045em;
}

.prep-copy h2 {
  margin: 3px 0 5px;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.prep-copy p {
  max-width: 290px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.58rem;
  line-height: 1.65;
}

.todo-section {
  display: grid;
  gap: 10px;
}

.todo-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  padding: 4px 2px 0;
}

.todo-heading h2 {
  margin: 3px 0 0;
  font-size: 1.45rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.todo-heading > span {
  flex: 0 0 auto;
  padding: 5px 9px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.45);
  font-size: 0.49rem;
  font-weight: 700;
}

.todo-intro {
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.6;
}

.todo-list {
  display: grid;
  gap: 8px;
}

.todo-item {
  display: grid;
  min-width: 0;
  align-items: start;
  gap: 10px;
  padding: 13px 13px 13px 12px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 19px;
  background: rgba(251, 249, 244, 0.68);
  grid-template-columns: 36px minmax(0, 1fr) auto;
}

.todo-priority {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 11px;
  color: var(--cobalt);
  background: rgba(49, 93, 130, 0.08);
  font-size: 0.49rem;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.todo-copy {
  min-width: 0;
}

.todo-copy h3 {
  margin: 0;
  font-size: 0.66rem;
  font-weight: 750;
}

.todo-copy p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.55rem;
  line-height: 1.6;
}

.todo-status {
  flex: 0 0 auto;
  padding: 4px 7px;
  border-radius: 999px;
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.045);
  font-size: 0.47rem;
  font-weight: 700;
  white-space: nowrap;
}

.todo-item--p0 .todo-priority {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.09);
}

.todo-item--p1 .todo-priority {
  color: #56756e;
  background: rgba(126, 157, 150, 0.11);
}

.todo-item--p2 {
  background: rgba(251, 249, 244, 0.54);
}

.prep-next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 2px;
  padding: 15px 16px;
}

.prep-next > div {
  display: grid;
  gap: 2px;
}

.prep-next > div span {
  color: var(--ink-faint);
  font-size: 0.52rem;
  font-weight: 650;
}

.prep-next strong {
  font-size: 0.66rem;
  font-weight: 700;
}

.prep-next a {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 5px;
  color: var(--cobalt);
  font-size: 0.58rem;
  font-weight: 700;
}

@media (min-width: 440px) {
  .prep-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 360px) {
  .prep-heading h1 {
    font-size: 1.68rem;
  }

  .todo-item {
    grid-template-columns: 34px minmax(0, 1fr);
  }

  .todo-status {
    display: none;
  }

  .prep-next {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
  }
}
</style>
