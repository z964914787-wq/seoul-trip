import { computed, ref, watch } from 'vue'
import {
  baselineExpenses,
  expenseCategories,
  jiangxiTripDays,
  type ExpenseRecord,
  type JiangxiTripDayId,
  type NewExpenseInput,
} from '../data/expenses'

const STORAGE_KEY = 'our-travel-folder:expenses:v1:jiangxi-2027'
const CATEGORY_IDS = new Set(expenseCategories.map((category) => category.id))
const TRIP_DAY_IDS: Set<string> = new Set(jiangxiTripDays.map((day) => day.id))
const LEGACY_DAY_MAP: Record<string, JiangxiTripDayId> = {
  '2026-12-31': '2027-01-01',
  '2027-01-04': '2027-01-03',
}

type StoredExpenseRecord = Omit<ExpenseRecord, 'source' | 'tripDate'> & {
  source?: ExpenseRecord['source']
  tripDate: string
}

function isStoredExpenseRecord(value: unknown): value is StoredExpenseRecord {
  if (!value || typeof value !== 'object') return false
  const record = value as Partial<StoredExpenseRecord>
  return (
    typeof record.id === 'string' &&
    record.tripId === 'jiangxi-2027' &&
    typeof record.category === 'string' &&
    CATEGORY_IDS.has(record.category as ExpenseRecord['category']) &&
    typeof record.amountCents === 'number' &&
    Number.isFinite(record.amountCents) &&
    record.amountCents > 0 &&
    typeof record.title === 'string' &&
    typeof record.tripDate === 'string' &&
    typeof record.createdAt === 'string'
  )
}

function normalizeTripDate(value: string): JiangxiTripDayId | null {
  if (TRIP_DAY_IDS.has(value)) return value as JiangxiTripDayId
  return LEGACY_DAY_MAP[value] ?? null
}

function loadLocalExpenses(): ExpenseRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isStoredExpenseRecord).flatMap<ExpenseRecord>((record) => {
      const tripDate = normalizeTripDate(record.tripDate)
      if (!tripDate) return []
      return [{ ...record, tripDate, source: 'local' }]
    })
  } catch {
    return []
  }
}

function createRecordId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return 'expense-' + Date.now() + '-' + Math.random().toString(36).slice(2)
}

function expenseSignature(record: ExpenseRecord) {
  return [record.tripDate, record.category, record.amountCents, record.title.trim()].join('|')
}

function isLegacyD22Record(record: ExpenseRecord) {
  return (
    record.category === 'transport' &&
    record.amountCents === 87400 &&
    /D22/i.test(record.title)
  )
}

export function useTripExpenses() {
  const localRecords = ref<ExpenseRecord[]>(loadLocalExpenses())
  const baselineSignatures = new Set(baselineExpenses.map(expenseSignature))

  const differenceRecords = computed(() =>
    localRecords.value.filter(
      (record) =>
        !baselineSignatures.has(expenseSignature(record)) && !isLegacyD22Record(record),
    ),
  )

  const records = computed(() => [...baselineExpenses, ...differenceRecords.value])

  const totalCents = computed(() =>
    records.value.reduce((total, record) => total + record.amountCents, 0),
  )
  const averageCents = computed(() =>
    records.value.length > 0 ? Math.round(totalCents.value / 2) : 0,
  )

  watch(
    localRecords,
    (value) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // The current session still works if browser storage is unavailable.
      }
    },
    { deep: true },
  )

  function addExpense(input: NewExpenseInput) {
    localRecords.value = [
      {
        id: createRecordId(),
        tripId: 'jiangxi-2027',
        category: input.category,
        amountCents: input.amountCents,
        title: input.title.trim(),
        tripDate: input.tripDate,
        createdAt: new Date().toISOString(),
        source: 'local',
      },
      ...localRecords.value,
    ]
  }

  function removeExpense(id: string) {
    localRecords.value = localRecords.value.filter((record) => record.id !== id)
  }

  return {
    records,
    differenceRecords,
    totalCents,
    averageCents,
    addExpense,
    removeExpense,
  }
}
