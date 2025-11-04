<template>
  <div
    v-if="isAddButton"
    class="w-50 relative rounded-xl bg-white/60 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <add-button :text="'Add a card'" />
  </div>
  <div
    v-else
    class="w-50 relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 animate-pulse"
  >
    <div class="aspect-[3/2] lg:aspect-[2/1] bg-gray-200 dark:bg-zinc-700 rounded-2xl"></div>
  </div>
</template>

<script>
import card from '@/components/cards/card'
export default card
</script>
