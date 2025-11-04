<template>
  <section
    class="from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
  >
    <div
      class="board rounded-3xl p-4 border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 min-h-screen overflow-x-auto"
    >
      {{ columns.length }}

      <div class="flex flex-nowrap gap-6">
        <Column :isAddButton="false" v-for="col in this.columns" :key="col" :column="col" />
        <Column :isAddButton="true" />
      </div>
    </div>
  </section>
</template>

<script>
import board from '@/components/board/board'
export default board
</script>
