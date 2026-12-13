<script setup lang="ts">
import { useRouter } from 'vue-router'
import CoupleMark from '../components/brand/CoupleMark.vue'
import { travelers } from '../data/travelers'

const router = useRouter()

const sharedPreferences = ['慢一点的节奏', '自然与人文各一半', '愿意为瓷器与茶停下来', '重要决定一起做']
</script>

<template>
  <div class="us-page">
    <header class="us-header">
      <button type="button" class="header-button" aria-label="返回旅行首页" @click="router.push('/')">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m12.5 4.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <span class="us-brand">我们的旅行夹</span>
      <span class="header-spacer" />
    </header>

    <main class="us-content">
      <section class="us-hero">
        <CoupleMark />
        <p class="eyebrow">Just the two of us</p>
        <h1>这页只属于<br /><span>我们。</span></h1>
        <p>不是账号中心，也不做复杂设置。这里以后放我们共同的旅行偏好、分工和纪念。</p>
      </section>

      <section class="traveler-grid" aria-label="两位旅行者">
        <article
          v-for="traveler in travelers"
          :key="traveler.id"
          class="traveler-card"
          :class="`traveler-card--${traveler.id}`"
        >
          <span class="traveler-avatar"><img :src="traveler.avatarUrl" :alt="`${traveler.shortName}，${traveler.speciesLabel}头像`" /></span>
          <div>
            <strong>{{ traveler.shortName }}</strong>
            <small>{{ traveler.speciesLabel }} · {{ traveler.roleLabel }}</small>
          </div>
          <span class="traveler-tag">{{ traveler.id === 'me' ? '发起人' : '同行人' }}</span>
        </article>
      </section>

      <section class="preference-section" aria-labelledby="preference-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Our rhythm</p>
            <h2 id="preference-title">我们的旅行偏好</h2>
          </div>
          <span class="draft-label">初稿</span>
        </div>

        <div class="preference-cloud">
          <span v-for="preference in sharedPreferences" :key="preference">
            {{ preference }}
          </span>
        </div>
      </section>

      <section class="coming-section">
        <p class="eyebrow">Later</p>
        <h2>以后慢慢加</h2>
        <div class="coming-list">
          <div><span>01</span><strong>共同想去清单</strong><small>把收藏和选择放在一起</small></div>
          <div><span>02</span><strong>旅行分工</strong><small>订房、交通、拍照各管一部分</small></div>
          <div><span>03</span><strong>照片与纪念</strong><small>旅程结束后再回来看看</small></div>
        </div>
      </section>

      <p class="us-note">先把两个人放在第一位，地方只是我们一起经历的下一个章节。</p>
    </main>
  </div>
</template>

<style scoped>
.us-page {
  min-height: calc(100dvh - var(--dock-height));
  background:
    radial-gradient(circle at 90% 7%, rgba(183, 123, 99, 0.13), transparent 17rem),
    radial-gradient(circle at 7% 40%, rgba(126, 157, 150, 0.15), transparent 20rem),
    var(--porcelain);
}

.us-header {
  display: grid;
  align-items: center;
  padding: calc(var(--safe-top) + 14px) var(--page-gutter) 8px;
  grid-template-columns: 44px 1fr 44px;
}

.header-button {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--hairline-neutral);
  border-radius: 50%;
  color: var(--ink-muted);
  background: rgba(255, 255, 255, 0.46);
  cursor: pointer;
}

.header-button svg {
  width: 20px;
  height: 20px;
}

.us-brand {
  justify-self: center;
  font-family: var(--font-serif);
  font-size: 0.93rem;
  font-weight: 600;
}

.us-content {
  padding: 24px var(--page-gutter) 10px;
}

.us-hero {
  padding: 20px 0 34px;
}

.us-hero .couple-mark {
  margin-bottom: 25px;
}

.us-hero h1 {
  margin: 8px 0 17px;
  font-family: var(--font-serif);
  font-size: clamp(3.05rem, 14vw, 4.3rem);
  font-weight: 600;
  letter-spacing: -0.075em;
  line-height: 0.98;
}

.us-hero h1 span {
  color: #8c5e4c;
}

.us-hero > p:last-child {
  max-width: 320px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.73rem;
  line-height: 1.75;
}

.traveler-grid {
  display: grid;
  gap: 9px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.traveler-card {
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 5px 10px;
  padding: 15px;
  border: 1px solid rgba(32, 38, 34, 0.08);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.54);
  grid-template-columns: 46px minmax(0, 1fr);
}

.traveler-avatar {
  display: grid;
  width: 46px;
  height: 46px;
  overflow: hidden;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.82);
  border-radius: 50%;
  background: #d9a25f;
  box-shadow: 0 5px 14px rgba(32, 38, 34, 0.1);
  grid-row: 1 / span 2;
}

.traveler-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.traveler-card--partner .traveler-avatar {
  background: #8e9293;
}

.traveler-card > div {
  display: grid;
  gap: 1px;
  grid-column: 2;
}

.traveler-card strong {
  font-family: var(--font-serif);
  font-size: 0.98rem;
  font-weight: 600;
}

.traveler-card small {
  color: var(--ink-faint);
  font-size: 0.56rem;
}

.traveler-tag {
  grid-column: 2;
  width: max-content;
  padding: 3px 7px;
  border-radius: 999px;
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.045);
  font-size: 0.5rem;
  font-weight: 650;
}

.preference-section,
.coming-section {
  margin-top: 42px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.section-head h2,
.coming-section h2 {
  margin: 4px 0 0;
  font-family: var(--font-serif);
  font-size: 1.48rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.draft-label {
  padding: 4px 8px;
  border: 1px solid var(--hairline-neutral);
  border-radius: 999px;
  color: var(--ink-faint);
  font-size: 0.52rem;
}

.preference-cloud {
  display: flex;
  gap: 7px;
  margin-top: 14px;
  flex-wrap: wrap;
}

.preference-cloud span {
  padding: 8px 11px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 999px;
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.5);
  font-size: 0.62rem;
  font-weight: 650;
}

.coming-section h2 {
  margin-bottom: 14px;
}

.coming-list {
  display: grid;
  gap: 8px;
}

.coming-list > div {
  display: grid;
  align-items: center;
  gap: 10px;
  padding: 13px 14px;
  border-top: 1px solid var(--hairline-neutral);
  grid-template-columns: 26px minmax(0, 1fr) auto;
}

.coming-list span {
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.62rem;
  font-style: italic;
}

.coming-list strong {
  font-size: 0.68rem;
  font-weight: 700;
}

.coming-list small {
  color: var(--ink-faint);
  font-size: 0.55rem;
  text-align: right;
}

.us-note {
  margin: 38px 4px 8px;
  padding-top: 15px;
  border-top: 1px solid var(--hairline-neutral);
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.7rem;
  line-height: 1.75;
}

@media (max-width: 360px) {
  .coming-list > div {
    grid-template-columns: 24px 1fr;
  }

  .coming-list small {
    display: none;
  }
}
</style>
