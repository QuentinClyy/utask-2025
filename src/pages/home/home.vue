<script>
import home from '@/pages/home/home'
export default home
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <div class="mb-4 lg:hidden">
        <button
          @click="isBoardListOpen = !isBoardListOpen"
          class="w-full py-3 px-4 bg-white/70 dark:bg-zinc-800/70 border border-gray-200/60 dark:border-zinc-700 rounded-xl font-semibold text-zinc-900 dark:text-white shadow-sm"
        >
          {{ isBoardListOpen ? 'Hide Boards' : 'Show Boards' }}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5 items-stretch">
        <aside
          :class="[
            'p-6 rounded-3xl border-gray-200/60 bg-white/60 dark:border-zinc-700  shadow-sm min-h-full transition-transform duration-300',
            isBoardListOpen
              ? 'fixed top-0 left-0 w-64 z-50 translate-x-0 border dark:bg-zinc-800/90'
              : 'fixed top-0 left-0 w-64 z-50 -translate-x-full dark:bg-zinc-800/90',
            'lg:dark:bg-zinc-800 lg:relative lg:translate-x-0 lg:col-span-1 lg:order-none lg:w-auto lg:h-auto lg:top-auto lg:left-auto lg:z-auto',
          ]"
        >
          <div class="flex flex-col items-center justify-between gap-3">
            <h2 class="mb-3 text-xl font-bold text-zinc-900 dark:text-white">My Boards</h2>
            <button
              class="flex w-full items-center justify-between space-x-2 font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200/60 bg-white/60 px-6 py-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
              v-for="board in boards"
              :key="board"
              @click="selectedBoardId = board.id"
            >
              <span class="truncate block flex-1 min-w-0">{{ board.name }}</span>
              <delete-button @click.stop="deleteBoard(board.id)" />
            </button>

            <addComponent
              v-if="isCreatingNewBoard"
              :withDesc="true"
              @submit="submitNewBoard"
              @cancel="cancelNewBoard"
              :class="'w-full'"
            />

            <add-button
              :class="'w-full'"
              text="Add a board"
              @click="createNewBoard"
              :disabled="!this.user"
            />
          </div>
        </aside>

        <board
          :boardId="selectedBoardId"
          class="col-span-1 lg:col-span-4"
          @delete="deleteBoard"
        ></board>
      </div>
    </div>
  </div>
</template>
