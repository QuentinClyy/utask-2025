<template>
  <section
    class="from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
  >
    <div
      class="board rounded-3xl p-4 border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 min-h-screen overflow-x-auto"
    >
      <div v-if="!boardId">NO PROJECT SELECTED</div>
      <div v-else>
        <h2 class="px-5 mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {{ this.board.name }}
        </h2>
        <p class="px-5 mb-3 text-md text-gray-500 dark:text-gray-300">
          {{ this.board.description }}
        </p>
        <div class="flex flex-nowrap gap-6">
          <Column
            :isAddButton="false"
            v-for="col in this.columns"
            :key="col"
            :column="col"
            :boardId="boardId"
            @delete="deleteColumn"
          />
          <Column :isAddButton="true" :boardId="boardId" @submit="submitNewColumn" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import board from '@/components/board/board'
export default board
</script>
