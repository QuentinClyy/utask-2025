<template>
  <section
    class="from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
  >
    <div
      class="board rounded-3xl p-4 border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 min-h-screen overflow-x-auto"
    >
      <div v-if="!boardId">NO PROJECT SELECTED</div>
      <div v-else>
        <div class="flex items-start justify-between">
          <div class="flex flex-col min-w-0">
            <h2
              v-if="!isEditing"
              class="px-5 mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
            >
              {{ this.board.name }}
            </h2>
            <input
              v-else
              v-model="editBoardName"
              @keyup.enter="saveChanges"
              @keyup.esc="toggleEditMode"
              type="text"
              class="px-5 mt-3 rounded-sm text-2xl font-bold tracking-tight text-gray-900 dark:text-white bg-gray-500/15 border-b border-blue-500 focus:outline-none dark:border-blue-300"
            />
            <p v-if="!isEditing" class="px-5 mb-3 text-md text-gray-500 dark:text-gray-300">
              {{ this.board.description }}
            </p>
            <textarea
              v-else
              v-model="editBoardDesc"
              @keyup.esc="toggleEditMode"
              class="px-5 mb-2.5 rounded-sm text-md text-gray-500 dark:text-gray-300 bg-gray-500/15 resize-none border-b border-blue-500 focus:outline-none dark:border-blue-300"
              rows="1"
            ></textarea>
          </div>
          <div class="flex flex-shrink-0 items-center gap-2 pr-5 mt-3">
            <EditButton v-if="!isEditing" :size="'md'" @click="toggleEditMode" />
            <SaveButton v-else :size="'md'" @click="saveChanges" />
            <DeleteButton :size="'md'" @click="$emit('delete', this.boardId)" />
          </div>
        </div>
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
