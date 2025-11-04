<template>
  <div
    v-if="isAddButton"
    class="flex flex-col gap-3 relative rounded-xl shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <add-button :class="'w-60'" :text="'Add a column'" />
  </div>
  <div
    v-else
    class="flex flex-col gap-3 relative rounded-xl border border-gray-200/60 bg-white/60 p-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <h2 class="flex items-center justify-center text-lg font-bold text-gray-900 dark:text-white">
      {{ column.name }}
    </h2>
    <card v-for="card in cardsOrdered" :key="card" :card="card" :isAddButton="false" />
    <card :isAddButton="true" />
  </div>
</template>

<script>
import column from '@/components/column/column'
export default column
</script>
