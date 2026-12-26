<script setup lang="ts">
import { RouterLink } from 'vue-router'
import FoodImageGallery from '../../components/food/FoodImageGallery.vue'
import { jiangxiItineraryDays, type FoodPlace } from '../../data/jiangxi'

function foodImageCount(foodSpots: FoodPlace[] = []) {
  return foodSpots.reduce((total, food) => total + (food.images?.length ?? 0), 0)
}
</script>

<template>
  <section class="itinerary-view space-view" aria-labelledby="itinerary-title">
    <header class="trip-heading">
      <p class="eyebrow">2027 · 元旦旅行</p>
      <h1 id="itinerary-title" class="jiangxi-serif">南昌，慢慢走。</h1>
      <p class="trip-intro">
        从深圳出发，南昌住两晚；第三天去景德镇玩一天，晚上直接回深圳。
      </p>

      <div class="route-strip" aria-label="旅行路线">
        <span>深圳</span>
        <span class="route-arrow" aria-hidden="true">→</span>
        <span>南昌<small>2 晚</small></span>
        <span class="route-arrow" aria-hidden="true">→</span>
        <span>景德镇<small>1 天</small></span>
        <span class="route-arrow" aria-hidden="true">→</span>
        <span>深圳</span>
      </div>

      <RouterLink class="prep-link" to="/jiangxi/prep">
        <span>
          <strong>行前准备</strong>
          <small>车票、酒店与出发清单</small>
        </span>
        <b aria-hidden="true">→</b>
      </RouterLink>
    </header>

    <div class="day-list">
      <article
        v-for="(day, dayIndex) in jiangxiItineraryDays"
        :key="day.date"
        class="day-block"
      >
        <header class="day-heading">
          <div class="day-date">
            <span>DAY {{ dayIndex + 1 }}</span>
            <strong>{{ day.date }}</strong>
            <small>{{ day.weekday }}</small>
          </div>
          <div class="day-copy">
            <p>{{ day.kicker }}</p>
            <h2 class="jiangxi-serif">{{ day.title }}</h2>
            <p class="day-note">{{ day.note }}</p>
          </div>
        </header>

        <ol v-if="day.stops?.length" class="timeline" :aria-label="`${day.date} 行程`">
          <li v-for="stop in day.stops" :key="`${stop.time}-${stop.name}`" class="stop">
            <div class="stop-time">
              <time>{{ stop.time }}</time>
              <span>{{ stop.duration }}</span>
            </div>

            <div class="stop-content">
              <h3 class="jiangxi-serif">{{ stop.name }}</h3>
              <p v-if="stop.transport" class="stop-transport">{{ stop.transport }}</p>
              <p v-if="stop.note" class="stop-note">{{ stop.note }}</p>

              <details v-if="stop.photoSpots.length" class="photo-details">
                <summary>
                  <span>拍照提示</span>
                  <small>{{ stop.photoSpots.length }} 个机位</small>
                </summary>
                <div class="photo-list">
                  <div v-for="spot in stop.photoSpots" :key="spot.name" class="photo-row">
                    <strong>{{ spot.name }}</strong>
                    <p>
                      {{ spot.shot }}
                      <span>{{ spot.lens }}</span>
                    </p>
                  </div>
                </div>
              </details>

              <details v-if="stop.foodSpots?.length" class="food-details">
                <summary>
                  <span>美食与菜单</span>
                  <small>
                    {{ stop.foodSpots.length }} 家
                    <template v-if="foodImageCount(stop.foodSpots)">
                      · {{ foodImageCount(stop.foodSpots) }} 张图
                    </template>
                  </small>
                </summary>
                <div class="food-list">
                  <article v-for="food in stop.foodSpots" :key="food.name" class="food-row">
                    <div class="food-card-head">
                      <strong>{{ food.name }}</strong>
                      <span>{{ food.kind }}</span>
                    </div>
                    <p class="food-meta">{{ food.area }}</p>
                    <p class="food-note">{{ food.note }}</p>

                    <FoodImageGallery
                      v-if="food.images?.length"
                      :images="food.images"
                      :place-name="food.name"
                    />
                    <p v-else class="food-image-empty">现场图片待补</p>
                  </article>
                </div>
              </details>
            </div>
          </li>
        </ol>
      </article>
    </div>
  </section>
</template>

<style scoped>
.itinerary-view {
  display: grid;
  gap: 28px;
}

.trip-heading {
  padding: 8px 2px 2px;
}

.trip-heading h1 {
  margin: 7px 0 0;
  font-size: clamp(2.35rem, 11vw, 3rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 1.02;
}

.trip-intro {
  max-width: 430px;
  margin: 15px 0 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.75;
}

.route-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin-top: 21px;
  padding: 14px 15px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 19px;
  background:
    radial-gradient(circle at 92% 10%, rgba(49, 93, 130, 0.07), transparent 7rem),
    rgba(251, 249, 244, 0.7);
}

.route-strip > span:not(.route-arrow) {
  color: var(--cobalt-deep);
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.25;
}

.route-strip small {
  display: block;
  margin-top: 2px;
  color: var(--ink-faint);
  font-size: 0.73rem;
  font-weight: 600;
}

.route-arrow {
  color: var(--cobalt-soft);
  font-family: var(--font-serif);
  font-size: 0.95rem;
}

.prep-link {
  display: flex;
  min-height: 52px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 10px;
  padding: 0 15px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.42);
}

.prep-link > span {
  display: grid;
  gap: 1px;
}

.prep-link strong {
  font-size: 0.88rem;
  font-weight: 700;
}

.prep-link small {
  color: var(--ink-faint);
  font-size: 0.76rem;
}

.prep-link b {
  color: var(--cobalt);
  font-size: 1.05rem;
  font-weight: 500;
}

.day-list {
  display: grid;
  gap: 30px;
}

.day-block {
  min-width: 0;
  padding-top: 24px;
  border-top: 1px solid rgba(49, 93, 130, 0.14);
}

.day-heading {
  display: grid;
  align-items: start;
  gap: 15px;
  grid-template-columns: 66px minmax(0, 1fr);
}

.day-date {
  display: grid;
  align-content: start;
  gap: 1px;
  padding-top: 2px;
}

.day-date > span {
  color: var(--cobalt);
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.08em;
}

.day-date strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 1.16rem;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.day-date small {
  color: var(--ink-faint);
  font-size: 0.77rem;
  font-weight: 600;
}

.day-copy {
  min-width: 0;
}

.day-copy > p:first-child {
  margin: 0;
  color: var(--cobalt);
  font-size: 0.77rem;
  font-weight: 700;
}

.day-copy h2 {
  margin: 4px 0 0;
  font-size: 1.42rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.25;
}

.day-note {
  margin: 8px 0 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.7;
}

.timeline {
  display: grid;
  gap: 0;
  margin: 19px 0 0;
  padding: 0;
  list-style: none;
}

.stop {
  display: grid;
  min-width: 0;
  gap: 17px;
  padding: 15px 0;
  border-top: 1px dashed rgba(49, 93, 130, 0.12);
  grid-template-columns: 62px minmax(0, 1fr);
}

.stop-time {
  display: grid;
  align-content: start;
  gap: 3px;
  padding-top: 2px;
  padding-right: 13px;
  border-right: 1px solid rgba(49, 93, 130, 0.13);
  text-align: right;
}

.stop-time time {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.15;
}

.stop-time span {
  color: var(--ink-faint);
  font-size: 0.73rem;
  line-height: 1.35;
}

.stop-content {
  min-width: 0;
}

.stop-content h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.4;
}

.stop-transport,
.stop-note {
  margin: 6px 0 0;
  font-size: 0.87rem;
  line-height: 1.65;
}

.stop-transport {
  color: var(--cobalt);
  font-weight: 650;
}

.stop-note {
  color: var(--ink-muted);
}

.photo-details,
.food-details {
  margin-top: 11px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.4);
}

.photo-details summary,
.food-details summary {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 13px;
  color: var(--cobalt);
  cursor: pointer;
  font-size: 0.83rem;
  font-weight: 700;
  list-style: none;
}

.photo-details summary::-webkit-details-marker,
.food-details summary::-webkit-details-marker {
  display: none;
}

.photo-details summary::after,
.food-details summary::after {
  margin-left: 2px;
  color: var(--ink-faint);
  content: "+";
  font-size: 1.05rem;
  font-weight: 500;
}

.photo-details[open] summary::after,
.food-details[open] summary::after {
  content: "−";
}

.photo-details summary > span,
.food-details summary > span {
  margin-right: auto;
}

.photo-details summary small,
.food-details summary small {
  color: var(--ink-faint);
  font-size: 0.75rem;
  font-weight: 600;
}

.photo-list {
  padding: 0 13px 3px;
}

.food-list {
  display: grid;
  gap: 9px;
  padding: 2px 10px 12px;
}

.food-row {
  min-width: 0;
  padding: 13px 12px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 14px;
  background:
    radial-gradient(circle at 100% 0, rgba(126, 157, 150, 0.08), transparent 7rem),
    rgba(251, 249, 244, 0.72);
}

.food-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 9px;
}

.food-card-head strong {
  min-width: 0;
  color: var(--ink);
  font-size: 0.93rem;
  font-weight: 700;
  line-height: 1.45;
}

.food-card-head > span {
  flex: 0 0 auto;
  max-width: 42%;
  padding: 3px 7px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  color: var(--cobalt);
  font-size: 0.66rem;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.food-meta {
  margin: 4px 0 0;
  color: var(--ink-faint);
  font-size: 0.75rem;
  line-height: 1.5;
}

.food-note {
  margin: 7px 0 0;
  color: var(--ink-muted);
  font-size: 0.82rem;
  line-height: 1.6;
}

.food-image-empty {
  margin: 10px 0 0;
  padding: 9px 10px;
  border: 1px dashed rgba(49, 93, 130, 0.14);
  border-radius: 10px;
  color: var(--ink-faint);
  font-size: 0.72rem;
  text-align: center;
}

.photo-row {
  padding: 12px 0;
  border-top: 1px solid rgba(49, 93, 130, 0.09);
}

.photo-row > strong {
  display: block;
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.45;
}

.photo-row > p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.85rem;
  line-height: 1.65;
}

.photo-row > p span {
  display: inline-block;
  margin-left: 3px;
  color: var(--cobalt);
  font-size: 0.76rem;
  font-weight: 700;
  white-space: nowrap;
}

@media (max-width: 360px) {
  .day-heading {
    gap: 12px;
    grid-template-columns: 59px minmax(0, 1fr);
  }

  .stop {
    gap: 13px;
    grid-template-columns: 56px minmax(0, 1fr);
  }

  .stop-time {
    padding-right: 10px;
  }
}
</style>
