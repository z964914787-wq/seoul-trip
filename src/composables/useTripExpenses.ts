import { computed, ref, watch } from 'vue'
import { expenseCategories, type ExpenseRecord, type NewExpenseInput } from '../data/expenses'

const STORAGE_KEY = 'our-travel-folder:expenses:v1:jiangxi-2027'
const CATEGORY_IDS = new Set(expenseCategories.map((category) => category.id))

function isExpenseRecord(value: unknown): value is ExpenseRecord {
  if (!value || typeof value !== 'object') return false
  const record = value as Partial<ExpenseRecord>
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

function loadExpenses(): ExpenseRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isExpenseRecord) : []
  } catch {
    return []
  }
}

function createRecordId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `expense-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function useTripExpenses() {
  const records = ref<ExpenseRecord[]>(loadExpenses())

  const totalCents = computed(() =>
    records.value.reduce((total, record) => total + record.amountCents, 0),
  )
  const averageCents = computed(() =>
    records.value.length > 0 ? Math.round(totalCents.value / 2) : 0,
  )

  watch(
    records,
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
    records.value = [
      {
        id: createRecordId(),
        tripId: 'jiangxi-2027',
        category: input.category,
        amountCents: input.amountCents,
        title: input.title.trim(),
        tripDate: input.tripDate,
        createdAt: new Date().toISOString(),
      },
      ...records.value,
    ]
  }

  function removeExpense(id: string) {
    records.value = records.value.filter((record) => record.id !== id)
  }

  return {
    records,
    totalCents,
    averageCents,
    addExpense,
    removeExpense,
  }
}
