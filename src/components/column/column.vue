<template>
  <div
    v-if="isAddButton"
    class="flex flex-col gap-3 relative rounded-xl shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <add-button :text="'Add a column'" />
  </div>
  <div
    v-else
    class="flex flex-col gap-3 relative rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <card v-for="card in cards" :key="card" :card="card" :isAddButton="false" />
    <card :isAddButton="true" />
  </div>
</template>

<script>
import column from '@/components/column/column'
export default column
</script>
