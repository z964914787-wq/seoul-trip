import { readonly, ref } from 'vue'

const isDestinationSheetOpen = ref(false)

export function useDestinationSheet() {
  function openDestinations() {
    isDestinationSheetOpen.value = true
  }

  function closeDestinations() {
    isDestinationSheetOpen.value = false
  }

  return {
    isDestinationSheetOpen: readonly(isDestinationSheetOpen),
    openDestinations,
    closeDestinations,
  }
}
