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
        <h1 id="expenses-title" class="jiangxi-serif">旅费簿</h1>
        <p>已经花的和临时消费，一眼看清。</p>
      </div>
      <button type="button" class="add-expense-button" @click="openForm()">
        <span aria-hidden="true">＋</span>
        记一笔
      </button>
    </header>

    <section class="ledger-summary porcelain-crackle" aria-labelledby="summary-title">
      <div class="summary-top">
        <div class="summary-total">
          <span>本程累计</span>
          <strong id="summary-title">{{ formatExpenseAmount(totalCents) }}</strong>
        </div>
        <span class="summary-count">{{ records.length }} 笔</span>
      </div>

      <div class="summary-stats">
        <div>
          <span>两人平均</span>
          <strong>{{ formatExpenseAmount(averageCents) }}</strong>
        </div>
        <div>
          <span>记录范围</span>
          <strong>固定账 + 手机新增</strong>
        </div>
      </div>

      <div v-if="categoryRows.length" class="summary-categories" aria-label="消费分类占比">
        <article v-for="category in categoryRows" :key="category.id" class="summary-category">
          <div class="category-line">
            <span class="category-mark" :style="{ color: category.color, backgroundColor: category.softColor }">
              {{ category.mark }}
            </span>
            <strong>{{ category.label }}</strong>
            <span>{{ formatExpenseAmount(category.amountCents) }}</span>
          </div>
          <div class="category-track" aria-hidden="true">
            <i :style="{ width: `${category.percent}%`, backgroundColor: category.color }" />
          </div>
          <p>{{ Math.round(category.percent) }}%</p>
        </article>
      </div>
    </section>

    <section class="records-section" aria-labelledby="records-title">
      <header class="section-heading">
        <div>
          <h2 id="records-title" class="jiangxi-serif">消费明细</h2>
          <p>{{ records.length }} 笔记录</p>
        </div>
        <button
          v-if="differenceRecords.length"
          type="button"
          class="copy-difference-button"
          :class="{ 'is-success': copyState === 'success' }"
          @click="copyDifferenceRecords"
        >
          {{ copyState === 'success' ? '已复制' : '同步新增' }}
          <small>{{ differenceRecords.length }}</small>
        </button>
      </header>

      <details class="sync-help">
        <summary>这些账从哪里来？</summary>
        <p>去程和酒店是项目里的固定账；手机“记一笔”只保存在当前设备。有新增时，复制后发给小助手即可合并。</p>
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
      </details>

      <div v-if="dailyGroups.length === 0" class="empty-records">
        <span class="empty-seal" aria-hidden="true">账</span>
        <div>
          <strong>还没有消费记录</strong>
          <p>点“记一笔”后，新增记录会按日期列在这里。</p>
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
                <h2 id="expense-form-title" class="jiangxi-serif">记一笔</h2>
                <p>记下金额和用途就可以。</p>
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
  gap: 24px;
  padding-bottom: 20px;
}

.expenses-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 2px 0;
}

.expenses-heading > div {
  min-width: 0;
}

.expenses-heading h1 {
  margin: 0;
  font-size: clamp(2.25rem, 11vw, 2.75rem);
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 1.08;
}

.expenses-heading p {
  max-width: 260px;
  margin: 10px 0 0;
  color: var(--ink-muted);
  font-size: 1rem;
  line-height: 1.65;
}

.add-expense-button {
  display: inline-flex;
  min-width: 96px;
  min-height: 48px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 15px;
  border: 1px solid rgba(49, 93, 130, 0.17);
  border-radius: 999px;
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.62);
  box-shadow: 0 8px 20px rgba(49, 93, 130, 0.07);
  font-size: 0.92rem;
  font-weight: 750;
  cursor: pointer;
}

.add-expense-button:active {
  transform: scale(0.97);
}

.add-expense-button span {
  font-size: 1.15rem;
  font-weight: 400;
}

.ledger-summary {
  display: grid;
  gap: 20px;
  overflow: hidden;
  padding: 22px 19px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 28px;
  background:
    radial-gradient(circle at 95% 2%, rgba(49, 93, 130, 0.1), transparent 12rem),
    linear-gradient(145deg, rgba(251, 249, 244, 0.96), rgba(235, 235, 226, 0.92));
  box-shadow:
    inset 0 0 0 6px rgba(255, 255, 255, 0.24),
    0 15px 32px rgba(49, 93, 130, 0.07);
}

.summary-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.summary-total {
  display: grid;
  gap: 3px;
}

.summary-total > span {
  color: var(--ink-muted);
  font-size: 0.9rem;
  font-weight: 700;
}

.summary-total strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: clamp(2.7rem, 14vw, 3.4rem);
  font-weight: 600;
  letter-spacing: -0.07em;
  line-height: 1.05;
}

.summary-count {
  padding: 7px 12px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.52);
  font-size: 0.84rem;
  font-weight: 700;
  white-space: nowrap;
}

.summary-stats {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.summary-stats > div {
  display: grid;
  min-width: 0;
  gap: 4px;
  padding: 13px 14px;
  border: 1px solid rgba(49, 93, 130, 0.08);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.45);
}

.summary-stats span {
  color: var(--ink-faint);
  font-size: 0.82rem;
  font-weight: 650;
}

.summary-stats strong {
  overflow: hidden;
  font-size: 1rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.summary-categories {
  display: grid;
  gap: 15px;
  padding-top: 2px;
}

.summary-category {
  display: grid;
  gap: 7px;
}

.category-line {
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 10px;
  grid-template-columns: 40px minmax(0, 1fr) auto;
}

.category-mark,
.record-mark {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 13px;
  font-family: var(--font-serif);
  font-size: 0.86rem;
  font-weight: 650;
}

.category-line strong {
  overflow: hidden;
  font-size: 1rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-line > span:last-child {
  font-size: 1rem;
  font-weight: 750;
}

.category-track {
  overflow: hidden;
  height: 7px;
  border-radius: 999px;
  background: rgba(49, 93, 130, 0.08);
}

.category-track i {
  display: block;
  min-width: 5px;
  height: 100%;
  border-radius: inherit;
}

.summary-category > p {
  margin: -2px 0 0 50px;
  color: var(--ink-muted);
  font-size: 0.8rem;
  font-weight: 650;
}

.records-section {
  display: grid;
  gap: 13px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  padding: 2px 3px 0;
}

.section-heading h2 {
  margin: 0;
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.2;
}

.section-heading p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.86rem;
}

.copy-difference-button {
  display: inline-flex;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
  gap: 7px;
  padding: 0 13px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.58);
  font-size: 0.86rem;
  font-weight: 750;
  cursor: pointer;
}

.copy-difference-button small {
  display: grid;
  min-width: 20px;
  height: 20px;
  place-items: center;
  border-radius: 50%;
  color: #f8f5ed;
  background: var(--cobalt);
  font-size: 0.8rem;
}

.copy-difference-button.is-success {
  color: #56756e;
  border-color: rgba(126, 157, 150, 0.22);
  background: rgba(126, 157, 150, 0.1);
}

.sync-help {
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 17px;
  background: rgba(251, 249, 244, 0.45);
}

.sync-help summary {
  display: flex;
  min-height: 46px;
  align-items: center;
  padding: 0 14px;
  color: var(--ink-muted);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  list-style: none;
}

.sync-help summary::-webkit-details-marker {
  display: none;
}

.sync-help summary::after {
  content: '＋';
  margin-left: auto;
  color: var(--cobalt);
  font-size: 1.1rem;
  font-weight: 400;
}

.sync-help[open] summary::after {
  content: '−';
}

.sync-help > p {
  margin: 0;
  padding: 0 14px 14px;
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.copy-feedback {
  margin: 0 14px 14px !important;
  padding: 10px 12px;
  border-radius: 12px;
  color: #56756e;
  background: rgba(126, 157, 150, 0.1);
}

.copy-feedback--fallback {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.08);
}

.copy-fallback {
  width: calc(100% - 28px);
  min-width: 0;
  margin: 0 14px 14px;
  padding: 12px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 14px;
  color: var(--ink-muted);
  background: rgba(251, 249, 244, 0.75);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.88rem;
  line-height: 1.55;
  resize: vertical;
}

.empty-records {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 19px 16px;
  border: 1px dashed rgba(49, 93, 130, 0.15);
  border-radius: 21px;
  background: rgba(251, 249, 244, 0.45);
}

.empty-seal {
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(133, 105, 78, 0.19);
  border-radius: 50%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.9rem;
}

.empty-records strong {
  font-size: 1rem;
  font-weight: 750;
}

.empty-records p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.day-groups {
  display: grid;
  gap: 20px;
}

.day-group {
  display: grid;
  gap: 9px;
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
  gap: 8px;
}

.day-heading strong {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 650;
}

.day-heading span {
  color: var(--tea);
  font-size: 0.86rem;
  font-weight: 700;
}

.day-heading small {
  color: var(--ink-faint);
  font-size: 1rem;
  font-weight: 750;
}

.day-records {
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 21px;
  background: rgba(251, 249, 244, 0.58);
}

.expense-record + .expense-record {
  border-top: 1px solid rgba(49, 93, 130, 0.08);
}

.expense-record__main {
  display: grid;
  width: 100%;
  min-width: 0;
  min-height: 82px;
  align-items: center;
  gap: 10px;
  padding: 13px 12px;
  border: 0;
  color: inherit;
  background: transparent;
  text-align: left;
  cursor: pointer;
  grid-template-columns: 40px minmax(0, 1fr) auto 22px;
}

.record-copy {
  display: grid;
  min-width: 0;
  gap: 5px;
}

.record-copy > strong {
  display: -webkit-box;
  overflow: hidden;
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.record-meta {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
  color: var(--ink-faint);
  font-size: 0.82rem;
  line-height: 1.35;
}

.record-source {
  flex: 0 0 auto;
  padding: 2px 6px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.record-source--baseline {
  color: var(--cobalt);
  background: rgba(49, 93, 130, 0.08);
}

.record-source--local {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.09);
}

.record-amount {
  font-size: 1rem;
  font-weight: 800;
  white-space: nowrap;
}

.record-chevron {
  color: var(--ink-faint);
  font-size: 1.2rem;
  font-weight: 400;
  text-align: center;
}

.expense-record.is-expanded {
  background: rgba(255, 255, 255, 0.3);
}

.record-detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px 14px 62px;
}

.record-detail-copy {
  display: grid;
  gap: 3px;
  color: var(--ink-faint);
  font-size: 0.82rem;
  line-height: 1.5;
}

.record-detail-copy small {
  font-size: inherit;
}

.record-detail button {
  min-height: 40px;
  flex: 0 0 auto;
  padding: 0 12px;
  border: 1px solid rgba(166, 91, 67, 0.16);
  border-radius: 12px;
  color: #8e4d3b;
  background: rgba(166, 91, 67, 0.06);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}

.sheet-backdrop {
  position: fixed;
  z-index: 90;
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
  gap: 14px;
}

.sheet-heading h2 {
  margin: 0;
  font-size: 1.85rem;
  font-weight: 600;
  letter-spacing: -0.05em;
}

.sheet-heading p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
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
  gap: 14px;
  margin-top: 17px;
}

.amount-label,
.category-picker legend,
.form-fields label > span {
  color: var(--ink-muted);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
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
  font-size: 1.55rem;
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
  font-size: 2.75rem;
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
  font-size: 0.82rem;
  line-height: 1.5;
}

.category-picker {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.category-picker legend {
  margin-bottom: 9px;
}

.category-grid {
  display: grid;
  gap: 9px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.category-choice {
  display: flex;
  min-width: 0;
  min-height: 52px;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 15px;
  color: var(--ink-muted);
  background: rgba(251, 249, 244, 0.6);
  text-align: left;
  cursor: pointer;
}

.category-choice span {
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 10px;
  color: var(--category-color);
  background: var(--category-soft);
  font-family: var(--font-serif);
  font-size: 0.82rem;
}

.category-choice strong {
  overflow: hidden;
  font-size: 0.9rem;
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
  gap: 12px;
}

.form-fields label {
  display: grid;
  gap: 7px;
}

.form-fields select,
.form-fields input {
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: 0 13px;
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
  padding: 10px 12px;
  border-radius: 12px;
  color: #8e4d3b;
  background: rgba(166, 91, 67, 0.075);
  font-size: 0.88rem;
  line-height: 1.55;
}

.save-expense-button {
  min-height: 54px;
  margin-top: 2px;
  border-radius: 17px;
  color: #f8f5ed;
  background: var(--cobalt-deep);
  box-shadow: 0 10px 24px rgba(36, 71, 98, 0.18);
  font-size: 1rem;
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

@media (max-width: 360px) {
  .expenses-heading {
    display: grid;
  }

  .add-expense-button {
    width: 100%;
  }

  .expense-record__main {
    grid-template-columns: 36px minmax(0, 1fr) auto;
  }

  .record-chevron {
    display: none;
  }

  .record-detail {
    align-items: flex-start;
    padding-left: 14px;
    flex-direction: column;
  }
}
</style>
