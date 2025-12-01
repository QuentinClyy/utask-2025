<template>
  <section
    class="from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
  >
    <div
      class="board rounded-3xl p-4 border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 min-h-screen overflow-x-auto"
    >
      <div
        v-if="!boardId"
        class="flex flex-col items-center mt-5 lg:-mt-10 lg:justify-center min-h-screen h-full"
      >
        <h2 class="text-3xl font-bold text-zinc-900/50 dark:text-white/50">No Project</h2>
        <span class="text-xl font-semibold text-zinc-900/50 dark:text-white/50">
          Please login to view your boards
        </span>
      </div>
      <div v-else>
        <div class="flex items-start justify-between">
          <div class="flex flex-col min-w-0 px-1 py-3 space-y-1">
            <EditableText
              :editText="this.board.name"
              :class="'text-4xl font-bold px-2 '"
              @saveChanges="saveName"
            />
            <EditableText
              :editText="this.board.description"
              :class="'text-md px-2 '"
              @saveChanges="saveDesc"
            />
          </div>
          <div class="flex flex-shrink-0 items-center gap-2 pr-5 mt-3">
            <DeleteButton :size="'md'" @click="$emit('delete', this.boardId)" />
          </div>
        </div>
        <div class="flex flex-nowrap gap-6">
          <draggableComponent
            :list="columns"
            :group="dragOptions.group"
            :animation="dragOptions.animation"
            item-key="id"
            @change="onMoveCallBack"
            class="flex flex-nowrap gap-6"
          >
            <template #item="{ element }">
              <Column
                :isAddButton="false"
                :key="element.id"
                :column="element"
                :boardId="boardId"
                @delete="deleteColumn"
                @edit="updateColumn"
              />
            </template>
          </draggableComponent>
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
