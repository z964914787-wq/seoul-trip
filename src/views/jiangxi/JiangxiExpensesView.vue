<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import {
  expenseCategories,
  formatExpenseAmount,
  getExpenseCategory,
  jiangxiTripDays,
  type ExpenseCategoryId,
  type JiangxiTripDayId,
} from '../../data/expenses'
import { useTripExpenses } from '../../composables/useTripExpenses'

const { records, differenceRecords, totalCents, averageCents, addExpense, removeExpense } =
  useTripExpenses()

const formOpen = ref(false)
const formError = ref('')
const amountInput = ref<HTMLInputElement | null>(null)
const expandedId = ref<string | null>(null)
const copyState = ref<'idle' | 'success' | 'fallback'>('idle')
const copyFeedback = ref('')
const copyFallbackText = ref('')
let previousBodyOverflow = ''
let copyFeedbackTimer: number | undefined

function currentTripDayId(): JiangxiTripDayId {
  const now = new Date()
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
  return (jiangxiTripDays.find((day) => day.id === today)?.id ?? '2027-01-01') as JiangxiTripDayId
}

const form = reactive({
  amount: '',
  category: 'transport' as ExpenseCategoryId,
  title: '',
  tripDate: currentTripDayId(),
})

const categoryRows = computed(() => {
  return expenseCategories
    .map((category) => {
      const amountCents = records.value
        .filter((record) => record.category === category.id)
        .reduce((total, record) => total + record.amountCents, 0)
      const percent = totalCents.value > 0 ? (amountCents / totalCents.value) * 100 : 0
      return { ...category, amountCents, percent }
    })
    .filter((category) => category.amountCents > 0)
    .sort((a, b) => b.amountCents - a.amountCents)
})

const dailyGroups = computed(() => {
  return jiangxiTripDays
    .map((day) => {
      const dayRecords = records.value
        .filter((record) => record.tripDate === day.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      return {
        ...day,
        records: dayRecords,
        totalCents: dayRecords.reduce((total, record) => total + record.amountCents, 0),
      }
    })
    .filter((day) => day.records.length > 0)
})

const donutStyle = computed(() => {
  if (totalCents.value === 0) {
    return { background: 'conic-gradient(#dfe3df 0 100%)' }
  }

  let cursor = 0
  const segments = categoryRows.value.map((category) => {
    const start = cursor
    const end = start + category.percent
    cursor = end
    return `${category.color} ${start}% ${end}%`
  })

  return { background: `conic-gradient(${segments.join(', ')})` }
})

const chartLabel = computed(() => {
  if (categoryRows.value.length === 0) return '暂无消费分类数据'
  return `消费分类占比：${categoryRows.value
    .map((category) => `${category.label}${Math.round(category.percent)}%`)
    .join('，')}`
})

const selectedCategory = computed(() => getExpenseCategory(form.category))

function openForm(category: ExpenseCategoryId = 'transport') {
  form.amount = ''
  form.category = category
  form.title = ''
  form.tripDate = currentTripDayId()
  formError.value = ''
  formOpen.value = true
  void nextTick(() => amountInput.value?.focus())
}

function closeForm() {
  formOpen.value = false
  formError.value = ''
}

function submitExpense() {
  const normalized = form.amount.trim().replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    formError.value = '请输入有效金额，最多保留两位小数。'
    return
  }

  const yuan = Number(normalized)
  const amountCents = Math.round(yuan * 100)
  if (!Number.isFinite(amountCents) || amountCents <= 0 || amountCents > 99_999_999) {
    formError.value = '金额需大于 0，且不能超过 ¥999,999.99。'
    return
  }

  addExpense({
    category: form.category,
    amountCents,
    title: form.title.trim() || selectedCategory.value.label,
    tripDate: form.tripDate,
  })
  closeForm()
}

function toggleRecord(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}

function deleteRecord(id: string) {
  if (window.confirm('确定删除这条消费记录吗？')) {
    removeExpense(id)
    if (expandedId.value === id) expandedId.value = null
  }
}

function resetCopyFeedback() {
  if (copyFeedbackTimer) window.clearTimeout(copyFeedbackTimer)
  copyFeedbackTimer = window.setTimeout(() => {
    copyFeedback.value = ''
    if (copyState.value === 'success') copyState.value = 'idle'
  }, 3200)
}

function legacyCopy(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  textarea.style.pointerEvents = 'none'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  return copied
}

async function copyDifferenceRecords() {
  if (differenceRecords.value.length === 0) return

  const payload = {
    tripId: 'jiangxi-2027',
    exportedAt: new Date().toISOString(),
    expenses: differenceRecords.value.map((record) => ({
      tripDate: record.tripDate,
      category: record.category,
      amount: Number((record.amountCents / 100).toFixed(2)),
      title: record.title,
    })),
  }
  const text = JSON.stringify(payload, null, 2)
  copyFallbackText.value = ''

  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
    await navigator.clipboard.writeText(text)
  } catch {
    if (!legacyCopy(text)) {
      copyFallbackText.value = text
      copyState.value = 'fallback'
      copyFeedback.value = '自动复制失败，请在下方文本框中长按复制。'
      resetCopyFeedback()
      return
    }
  }

  copyState.value = 'success'
  copyFeedback.value = `已复制 ${differenceRecords.value.length} 笔手机新增记录。`
  resetCopyFeedback()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && formOpen.value) closeForm()
}

watch(formOpen, (open) => {
  if (open) {
    previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = previousBodyOverflow
  }
})

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = previousBodyOverflow
  if (copyFeedbackTimer) window.clearTimeout(copyFeedbackTimer)
})
</script>

<template>
  <section class="expenses-view space-view" aria-labelledby="expenses-title">
    <header class="expenses-heading">
      <div>
        <p class="eyebrow">Travel ledger</p>
        <h1 id="expenses-title" class="jiangxi-serif">旅费簿</h1>
        <p>买过的、吃过的、临时花掉的，记在这里就会自动汇总。</p>
      </div>
      <button type="button" class="add-expense-button" @click="openForm()">
        <span aria-hidden="true">＋</span>
        记一笔
      </button>
    </header>

    <section class="ledger-summary porcelain-crackle" aria-labelledby="summary-title">
      <div class="summary-heading">
        <div>
          <span class="summary-kicker">本程累计</span>
          <strong id="summary-title">{{ formatExpenseAmount(totalCents) }}</strong>
        </div>
        <span class="summary-count">{{ records.length }} 笔</span>
      </div>

      <div class="summary-chart">
        <div class="donut" :style="donutStyle" role="img" :aria-label="chartLabel">
          <div class="donut-center">
            <strong>{{ records.length }}</strong>
            <span>笔记录</span>
          </div>
        </div>

        <ul v-if="categoryRows.length" class="donut-legend" aria-label="消费分类图例">
          <li v-for="category in categoryRows.slice(0, 4)" :key="category.id">
            <i :style="{ backgroundColor: category.color }" aria-hidden="true" />
            <span>{{ category.label }}</span>
            <strong>{{ Math.round(category.percent) }}%</strong>
          </li>
          <li v-if="categoryRows.length > 4" class="legend-more">
            另有 {{ categoryRows.length - 4 }} 类
          </li>
        </ul>
        <div v-else class="legend-empty">
          <strong>分类会在这里展开</strong>
          <p>固定账和手机新增会一起汇总。</p>
        </div>
      </div>

      <div class="summary-stats">
        <div>
          <span>两人平均</span>
          <strong>{{ formatExpenseAmount(averageCents) }}</strong>
        </div>
        <div>
          <span>当前记录</span>
          <strong>固定账 + 本机新增</strong>
        </div>
      </div>
    </section>

    <section v-if="categoryRows.length" class="category-section" aria-labelledby="category-title">
      <header class="section-heading">
        <div>
          <p class="eyebrow">By category</p>
          <h2 id="category-title" class="jiangxi-serif">花在哪里</h2>
        </div>
        <span>实时占比</span>
      </header>

      <div class="category-list">
        <article v-for="category in categoryRows" :key="category.id" class="category-row">
          <div class="category-row__top">
            <span class="category-mark" :style="{ color: category.color, backgroundColor: category.softColor }">
              {{ category.mark }}
            </span>
            <strong>{{ category.label }}</strong>
            <span>{{ formatExpenseAmount(category.amountCents) }}</span>
            <small>{{ Math.round(category.percent) }}%</small>
          </div>
          <div class="category-track" aria-hidden="true">
            <i :style="{ width: `${category.percent}%`, backgroundColor: category.color }" />
          </div>
        </article>
      </div>
    </section>

    <section class="records-section" aria-labelledby="records-title">
      <header class="section-heading">
        <div>
          <p class="eyebrow">Records</p>
          <h2 id="records-title" class="jiangxi-serif">消费明细</h2>
        </div>
        <div class="records-heading-actions">
          <span>{{ records.length }} 笔</span>
          <button
            type="button"
            class="copy-difference-button"
            :class="{ 'is-success': copyState === 'success' }"
            :disabled="differenceRecords.length === 0"
            @click="copyDifferenceRecords"
          >
            {{ copyState === 'success' ? '已复制' : '复制差异数据' }}
            <small v-if="differenceRecords.length">{{ differenceRecords.length }}</small>
          </button>
        </div>
      </header>

      <div class="ledger-sync-note">
        <span class="sync-dot" aria-hidden="true" />
        <p>已出票去程和已订酒店是源码固定账；手机“记一笔”只存当前设备。复制差异后发给小助手，就能合并进下一版。</p>
      </div>

      <p v-if="copyFeedback" class="copy-feedback" :class="`copy-feedback--${copyState}`" role="status">
        {{ copyFeedback }}
      </p>
      <textarea
        v-if="copyFallbackText"
        class="copy-fallback"
        :value="copyFallbackText"
        readonly
        rows="8"
        aria-label="待复制的差异消费数据"
      />

      <div v-if="dailyGroups.length === 0" class="empty-records">
        <span class="empty-seal" aria-hidden="true">账</span>
        <div>
          <strong>还没有消费记录</strong>
          <p>固定账会随源码显示；点“记一笔”新增的手机记录会单独汇总并支持复制。</p>
        </div>
      </div>

      <div v-else class="day-groups">
        <section v-for="day in dailyGroups" :key="day.id" class="day-group">
          <header class="day-heading">
            <div>
              <strong>{{ day.label }}</strong>
              <span>{{ day.caption }}</span>
            </div>
            <small>{{ formatExpenseAmount(day.totalCents) }}</small>
          </header>

          <div class="day-records">
            <article
              v-for="record in day.records"
              :key="record.id"
              class="expense-record"
              :class="{ 'is-expanded': expandedId === record.id }"
            >
              <button
                type="button"
                class="expense-record__main"
                :aria-expanded="expandedId === record.id"
                @click="toggleRecord(record.id)"
              >
                <span
                  class="record-mark"
                  :style="{
                    color: getExpenseCategory(record.category).color,
                    backgroundColor: getExpenseCategory(record.category).softColor,
                  }"
                >
                  {{ getExpenseCategory(record.category).mark }}
                </span>
                <span class="record-copy">
                  <strong>{{ record.title }}</strong>
                  <small class="record-meta">
                    <span>{{ getExpenseCategory(record.category).label }} · {{ day.label }}</span>
                    <span class="record-source" :class="`record-source--${record.source}`">
                      {{ record.source === 'baseline' ? '固定账' : '手机新增' }}
                    </span>
                  </small>
                </span>
                <strong class="record-amount">{{ formatExpenseAmount(record.amountCents) }}</strong>
                <span class="record-chevron" aria-hidden="true">{{ expandedId === record.id ? '−' : '+' }}</span>
              </button>

              <div v-if="expandedId === record.id" class="record-detail">
                <div class="record-detail-copy">
                  <span>记录时间 {{ new Date(record.createdAt).toLocaleString('zh-CN', { hour12: false }) }}</span>
                  <small v-if="record.source === 'baseline'">源码固定账，请在项目更新中修改</small>
                </div>
                <button v-if="record.source === 'local'" type="button" @click="deleteRecord(record.id)">
                  删除这条
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>
    </section>

    <Teleport to="body">
      <Transition name="expense-sheet">
        <div v-if="formOpen" class="sheet-backdrop" @click.self="closeForm">
          <section class="expense-sheet" role="dialog" aria-modal="true" aria-labelledby="expense-form-title">
            <span class="sheet-handle" aria-hidden="true" />
            <header class="sheet-heading">
              <div>
                <p class="eyebrow">New expense</p>
                <h2 id="expense-form-title" class="jiangxi-serif">记一笔</h2>
              </div>
              <button type="button" class="sheet-close" aria-label="关闭记账面板" @click="closeForm">×</button>
            </header>

            <form class="expense-form" @submit.prevent="submitExpense">
              <label class="amount-label" for="expense-amount">金额</label>
              <div class="amount-field">
                <span>¥</span>
                <input
                  id="expense-amount"
                  ref="amountInput"
                  v-model="form.amount"
                  type="text"
                  inputmode="decimal"
                  autocomplete="off"
                  placeholder="0.00"
                  aria-describedby="amount-help"
                />
              </div>
              <p id="amount-help" class="field-help">只保存在当前手机，不会显示在线上页面。</p>

              <fieldset class="category-picker">
                <legend>消费类型</legend>
                <div class="category-grid">
                  <button
                    v-for="category in expenseCategories"
                    :key="category.id"
                    type="button"
                    class="category-choice"
                    :class="{ 'is-selected': form.category === category.id }"
                    :style="{ '--category-color': category.color, '--category-soft': category.softColor }"
                    :aria-pressed="form.category === category.id"
                    @click="form.category = category.id"
                  >
                    <span>{{ category.mark }}</span>
                    <strong>{{ category.label }}</strong>
                  </button>
                </div>
              </fieldset>

              <div class="form-fields">
                <label>
                  <span>记在哪天</span>
                  <select v-model="form.tripDate">
                    <option v-for="day in jiangxiTripDays" :key="day.id" :value="day.id">
                      {{ day.label }} · {{ day.caption }}
                    </option>
                  </select>
                </label>

                <label>
                  <span>名称或备注</span>
                  <input
                    v-model="form.title"
                    type="text"
                    maxlength="40"
                    :placeholder="`例如：${selectedCategory.label}支出`"
                  />
                </label>
              </div>

              <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>

              <button type="submit" class="save-expense-button">保存这笔</button>
            </form>
          </section>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.expenses-view {
  display: grid;
  gap: 17px;
  padding-bottom: 7px;
}

.expenses-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 13px;
  padding: 6px 2px 0;
}

.expenses-heading > div {
  min-width: 0;
}

.expenses-heading h1 {
  margin: 4px 0 7px;
  font-size: 1.95rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.expenses-heading p:last-child {
  max-width: 245px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.61rem;
  line-height: 1.65;
}

.add-expense-button {
  display: inline-flex;
  min-width: 88px;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 0 13px;
  border: 1px solid rgba(49, 93, 130, 0.17);
  border-radius: 999px;
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.55);
  box-shadow: 0 7px 18px rgba(49, 93, 130, 0.06);
  font-size: 0.62rem;
  font-weight: 750;
  cursor: pointer;
}

.add-expense-button:active {
  transform: scale(0.97);
}

.add-expense-button span {
  font-size: 0.95rem;
  font-weight: 400;
}

.ledger-summary {
  overflow: hidden;
  display: grid;
  gap: 18px;
  padding: 18px 17px 14px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 28px;
  background:
    radial-gradient(circle at 95% 2%, rgba(49, 93, 130, 0.11), transparent 11rem),
    linear-gradient(145deg, rgba(251, 249, 244, 0.94), rgba(235, 235, 226, 0.9));
  box-shadow:
    inset 0 0 0 6px rgba(255, 255, 255, 0.28),
    0 15px 32px rgba(49, 93, 130, 0.075);
}

.summary-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.summary-heading > div {
  display: grid;
  gap: 2px;
}

.summary-kicker {
  color: var(--ink-faint);
  font-size: 0.53rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.summary-heading strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: clamp(2.1rem, 10.5vw, 2.8rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 1.1;
}

.summary-count {
  padding: 5px 9px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.45);
  font-size: 0.5rem;
  font-weight: 700;
}

.summary-chart {
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 17px;
  grid-template-columns: 116px minmax(0, 1fr);
}

.donut {
  position: relative;
  width: 116px;
  height: 116px;
  padding: 17px;
  border-radius: 50%;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.36),
    0 9px 22px rgba(49, 93, 130, 0.08);
}

.donut-center {
  display: grid;
  width: 100%;
  height: 100%;
  place-content: center;
  justify-items: center;
  border-radius: 50%;
  background: rgba(249, 247, 241, 0.96);
  box-shadow: inset 0 0 0 1px rgba(49, 93, 130, 0.06);
}

.donut-center strong {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1;
}

.donut-center span {
  margin-top: 4px;
  color: var(--ink-faint);
  font-size: 0.46rem;
  font-weight: 650;
}

.donut-legend {
  display: grid;
  min-width: 0;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.donut-legend li {
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 7px;
  grid-template-columns: 7px minmax(0, 1fr) auto;
}

.donut-legend i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.donut-legend span {
  overflow: hidden;
  color: var(--ink-muted);
  font-size: 0.56rem;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.donut-legend strong {
  color: var(--ink);
  font-size: 0.57rem;
  font-weight: 750;
}

.donut-legend .legend-more {
  display: block;
  color: var(--ink-faint);
  font-size: 0.5rem;
}

.legend-empty {
  min-width: 0;
}

.legend-empty strong {
  font-size: 0.64rem;
  font-weight: 700;
}

.legend-empty p {
  margin: 4px 0 0;
  color: var(--ink-muted);
  font-size: 0.54rem;
  line-height: 1.6;
}

.summary-stats {
  display: grid;
  gap: 1px;
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 16px;
  background: rgba(49, 93, 130, 0.08);
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.summary-stats > div {
  display: grid;
  min-width: 0;
  gap: 2px;
  padding: 10px 12px;
  background: rgba(251, 249, 244, 0.72);
}

.summary-stats span {
  color: var(--ink-faint);
  font-size: 0.49rem;
  font-weight: 650;
}

.summary-stats strong {
  overflow: hidden;
  font-size: 0.62rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-section,
.records-section {
  display: grid;
  gap: 9px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 2px 0;
}

.section-heading h2 {
  margin: 3px 0 0;
  font-size: 1.45rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.section-heading > span {
  flex: 0 0 auto;
  color: var(--ink-faint);
  font-size: 0.51rem;
  font-weight: 650;
}

.records-heading-actions {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
}

.records-heading-actions > span {
  color: var(--ink-faint);
  font-size: 0.51rem;
  font-weight: 650;
}

.copy-difference-button {
  display: inline-flex;
  min-height: 31px;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.5);
  font-size: 0.48rem;
  font-weight: 750;
  cursor: pointer;
}

.copy-difference-button small {
  display: grid;
  min-width: 15px;
  height: 15px;
  place-items: center;
  border-radius: 50%;
  color: #f8f5ed;
  background: var(--cobalt);
  font-size: 0.4rem;
}

.copy-difference-button:disabled {
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.035);
  cursor: default;
  opacity: 0.7;
}

.copy-difference-button.is-success {
  color: #56756e;
  border-color: rgba(126, 157, 150, 0.22);
  background: rgba(126, 157, 150, 0.1);
}

.ledger-sync-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 11px;
  border: 1px dashed rgba(49, 93, 130, 0.12);
  border-radius: 14px;
  background: rgba(251, 249, 244, 0.42);
}

.sync-dot {
  width: 5px;
  height: 5px;
  flex: 0 0 auto;
  margin-top: 0.34rem;
  border-radius: 50%;
  background: var(--celadon);
}

.ledger-sync-note p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.51rem;
  line-height: 1.55;
}

.copy-feedback {
  margin: 0;
  padding: 8px 10px;
  border-radius: 12px;
  color: #56756e;
  background: rgba(126, 157, 150, 0.09);
  font-size: 0.51rem;
  line-height: 1.5;
}

.copy-feedback--fallback {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.075);
}

.copy-fallback {
  width: 100%;
  min-width: 0;
  padding: 11px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 14px;
  color: var(--ink-muted);
  background: rgba(251, 249, 244, 0.7);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.54rem;
  line-height: 1.55;
  resize: vertical;
}

.category-list {
  display: grid;
  gap: 7px;
}

.category-row {
  display: grid;
  gap: 8px;
  padding: 12px 13px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 18px;
  background: rgba(251, 249, 244, 0.57);
}

.category-row__top {
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 8px;
  grid-template-columns: 29px minmax(0, 1fr) auto 34px;
}

.category-mark,
.record-mark {
  display: grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border-radius: 10px;
  font-family: var(--font-serif);
  font-size: 0.57rem;
  font-weight: 600;
}

.category-row__top strong {
  overflow: hidden;
  font-size: 0.62rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-row__top > span:nth-of-type(2) {
  font-size: 0.59rem;
  font-weight: 750;
}

.category-row__top small {
  color: var(--ink-faint);
  font-size: 0.5rem;
  font-weight: 650;
  text-align: right;
}

.category-track {
  overflow: hidden;
  height: 4px;
  border-radius: 999px;
  background: rgba(49, 93, 130, 0.075);
}

.category-track i {
  display: block;
  min-width: 3px;
  height: 100%;
  border-radius: inherit;
}

.empty-records {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 17px 15px;
  border: 1px dashed rgba(49, 93, 130, 0.15);
  border-radius: 21px;
  background: rgba(251, 249, 244, 0.45);
}

.empty-seal {
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(133, 105, 78, 0.19);
  border-radius: 50%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.66rem;
}

.empty-records strong {
  font-size: 0.68rem;
  font-weight: 750;
}

.empty-records p {
  max-width: 280px;
  margin: 4px 0 0;
  color: var(--ink-muted);
  font-size: 0.56rem;
  line-height: 1.65;
}

.day-groups {
  display: grid;
  gap: 14px;
}

.day-group {
  display: grid;
  gap: 7px;
}

.day-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 3px;
}

.day-heading > div {
  display: flex;
  align-items: baseline;
  gap: 7px;
}

.day-heading strong {
  font-family: var(--font-serif);
  font-size: 0.74rem;
  font-weight: 600;
}

.day-heading span {
  color: var(--tea);
  font-size: 0.49rem;
  font-weight: 700;
}

.day-heading small {
  color: var(--ink-faint);
  font-size: 0.52rem;
  font-weight: 700;
}

.day-records {
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 20px;
  background: rgba(251, 249, 244, 0.56);
}

.expense-record + .expense-record {
  border-top: 1px solid rgba(49, 93, 130, 0.07);
}

.expense-record__main {
  display: grid;
  width: 100%;
  min-width: 0;
  min-height: 61px;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  color: inherit;
  background: transparent;
  text-align: left;
  cursor: pointer;
  grid-template-columns: 31px minmax(0, 1fr) auto 15px;
}

.expense-record__main:active {
  background: rgba(49, 93, 130, 0.045);
}

.record-mark {
  width: 31px;
  height: 31px;
}

.record-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.record-copy strong {
  overflow: hidden;
  font-size: 0.62rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-meta {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 5px;
  color: var(--ink-faint);
  font-size: 0.49rem;
  font-weight: 600;
}

.record-meta > span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-source {
  flex: 0 0 auto;
  padding: 2px 5px;
  border-radius: 999px;
  font-size: 0.42rem;
  font-weight: 750;
}

.record-source--baseline {
  color: var(--cobalt);
  background: rgba(49, 93, 130, 0.075);
}

.record-source--local {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.08);
}

.record-amount {
  font-size: 0.64rem;
  font-weight: 750;
  white-space: nowrap;
}

.record-chevron {
  color: var(--ink-faint);
  font-size: 0.75rem;
  text-align: center;
}

.record-detail {
  display: flex;
  min-width: 0;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 0 12px 10px 51px;
}

.record-detail-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.record-detail-copy span {
  overflow: hidden;
  color: var(--ink-faint);
  font-size: 0.48rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-detail-copy small {
  color: var(--ink-faint);
  font-size: 0.44rem;
}

.record-detail button {
  flex: 0 0 auto;
  padding: 5px 0;
  color: #95614f;
  background: transparent;
  font-size: 0.51rem;
  font-weight: 700;
  cursor: pointer;
}

.sheet-backdrop {
  position: fixed;
  z-index: 120;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-top: 24px;
  background: rgba(28, 35, 31, 0.34);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.expense-sheet {
  width: min(100%, 560px);
  max-height: calc(100dvh - 24px);
  overflow-y: auto;
  padding: 9px var(--page-gutter) calc(20px + var(--safe-bottom));
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-bottom: 0;
  border-radius: 29px 29px 0 0;
  background:
    radial-gradient(circle at 92% 4%, rgba(49, 93, 130, 0.08), transparent 12rem),
    var(--porcelain);
  box-shadow: 0 -18px 50px rgba(30, 39, 34, 0.18);
}

.sheet-handle {
  display: block;
  width: 38px;
  height: 4px;
  margin: 0 auto 13px;
  border-radius: 999px;
  background: rgba(32, 38, 34, 0.16);
}

.sheet-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.sheet-heading h2 {
  margin: 3px 0 0;
  font-size: 1.7rem;
  font-weight: 600;
  letter-spacing: -0.05em;
}

.sheet-close {
  display: grid;
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 50%;
  color: var(--ink-muted);
  background: rgba(255, 255, 255, 0.52);
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
}

.expense-form {
  display: grid;
  gap: 13px;
  margin-top: 15px;
}

.amount-label,
.category-picker legend,
.form-fields label > span {
  color: var(--ink-faint);
  font-size: 0.51rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.amount-field {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
  padding: 5px 14px 8px;
  border-bottom: 1px solid rgba(49, 93, 130, 0.17);
}

.amount-field span {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 1.45rem;
}

.amount-field input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  outline: 0;
  color: var(--cobalt-deep);
  background: transparent;
  font-family: var(--font-serif);
  font-size: 2.6rem;
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1.15;
}

.amount-field input::placeholder {
  color: rgba(49, 93, 130, 0.25);
}

.field-help {
  margin: -7px 1px 0;
  color: var(--ink-faint);
  font-size: 0.48rem;
}

.category-picker {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.category-picker legend {
  margin-bottom: 8px;
}

.category-grid {
  display: grid;
  gap: 7px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.category-choice {
  display: flex;
  min-width: 0;
  min-height: 49px;
  align-items: center;
  gap: 7px;
  padding: 7px 9px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 15px;
  color: var(--ink-muted);
  background: rgba(251, 249, 244, 0.6);
  text-align: left;
  cursor: pointer;
}

.category-choice span {
  display: grid;
  width: 27px;
  height: 27px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 9px;
  color: var(--category-color);
  background: var(--category-soft);
  font-family: var(--font-serif);
  font-size: 0.54rem;
}

.category-choice strong {
  overflow: hidden;
  font-size: 0.58rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-choice.is-selected {
  border-color: color-mix(in srgb, var(--category-color) 35%, transparent);
  color: var(--category-color);
  background: color-mix(in srgb, var(--category-soft) 54%, white);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--category-color) 12%, transparent);
}

.form-fields {
  display: grid;
  gap: 10px;
}

.form-fields label {
  display: grid;
  gap: 6px;
}

.form-fields select,
.form-fields input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 13px;
  outline: 0;
  color: var(--ink);
  background: rgba(251, 249, 244, 0.7);
  font-size: 1rem;
}

.form-fields input::placeholder {
  color: var(--ink-faint);
}

.form-error {
  margin: 0;
  padding: 9px 11px;
  border-radius: 11px;
  color: #8e4d3b;
  background: rgba(166, 91, 67, 0.075);
  font-size: 0.55rem;
  line-height: 1.55;
}

.save-expense-button {
  min-height: 52px;
  margin-top: 1px;
  border-radius: 17px;
  color: #f8f5ed;
  background: var(--cobalt-deep);
  box-shadow: 0 10px 24px rgba(36, 71, 98, 0.18);
  font-size: 0.68rem;
  font-weight: 750;
  cursor: pointer;
}

.save-expense-button:active {
  transform: scale(0.985);
}

.expense-sheet-enter-active,
.expense-sheet-leave-active {
  transition: opacity 180ms ease;
}

.expense-sheet-enter-active .expense-sheet,
.expense-sheet-leave-active .expense-sheet {
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.expense-sheet-enter-from,
.expense-sheet-leave-to {
  opacity: 0;
}

.expense-sheet-enter-from .expense-sheet,
.expense-sheet-leave-to .expense-sheet {
  transform: translateY(100%);
}

@media (min-width: 440px) {
  .form-fields {
    grid-template-columns: 0.85fr 1.15fr;
  }
}

@media (max-width: 360px) {
  .expenses-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .add-expense-button {
    min-height: 42px;
  }

  .summary-chart {
    gap: 12px;
    grid-template-columns: 102px minmax(0, 1fr);
  }

  .donut {
    width: 102px;
    height: 102px;
    padding: 15px;
  }

  .category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .record-detail {
    padding-left: 12px;
  }
}
</style>
