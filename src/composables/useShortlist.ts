import { computed, reactive, watch } from 'vue'
import { jiangxiCandidates, type Voter } from '../data/jiangxi'

interface Vote {
  me: boolean
  partner: boolean
}

const storageKey = 'our-travel:jiangxi-shortlist:v1'
const votes = reactive<Record<string, Vote>>({})

for (const candidate of jiangxiCandidates) {
  votes[candidate.id] = { me: false, partner: false }
}

try {
  const saved = window.localStorage.getItem(storageKey)
  if (saved) {
    const parsed = JSON.parse(saved) as Record<string, Partial<Vote>>
    for (const candidate of jiangxiCandidates) {
      const value = parsed[candidate.id]
      if (value) {
        votes[candidate.id] = {
          me: Boolean(value.me),
          partner: Boolean(value.partner),
        }
      }
    }
  }
} catch {
  // Local storage can be unavailable in private browsing; the app still works in memory.
}

watch(
  votes,
  (value) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // Ignore storage failures.
    }
  },
  { deep: true },
)

const jointlyChosen = computed(() =>
  jiangxiCandidates.filter((candidate) => {
    const vote = votes[candidate.id]
    return vote?.me && vote?.partner
  }),
)

const involvedCount = computed(
  () =>
    jiangxiCandidates.filter((candidate) => {
      const vote = votes[candidate.id]
      return vote?.me || vote?.partner
    }).length,
)

function toggleVote(candidateId: string, voter: Voter) {
  const vote = votes[candidateId]
  if (!vote) return
  vote[voter] = !vote[voter]
}

function hasVote(candidateId: string, voter: Voter) {
  return Boolean(votes[candidateId]?.[voter])
}

export function useShortlist() {
  return {
    votes,
    jointlyChosen,
    involvedCount,
    toggleVote,
    hasVote,
  }
}
