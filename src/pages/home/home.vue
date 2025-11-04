<script>
import { defineComponent, ref } from 'vue' // Import 'ref' for button state
import Board from '@/components/board/board.vue'

export default defineComponent({
  components: { Board },
  setup() {
    // State to manage the visibility of the mobile filter menu
    const isFilterOpen = ref(false)
    return { isFilterOpen }
  },
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto max-w-none px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <div class="mb-4 lg:hidden">
        <button
          @click="isFilterOpen = !isFilterOpen"
          class="w-full py-3 px-4 bg-white/70 dark:bg-zinc-800/70 border border-gray-200/60 dark:border-zinc-700 rounded-xl font-semibold text-zinc-900 dark:text-white shadow-sm"
        >
          {{ isFilterOpen ? 'Hide Filters' : 'Show Filters' }}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <aside
          :class="[isFilterOpen ? 'block' : 'hidden', 'lg:block']"
          class="lg:col-span-1 p-6 relative rounded-3xl border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800 shadow-sm self-start order-2 lg:order-none"
        >
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">Filters</h2>
          </div>
          <div class="my-2 flex items-center">
            <span class="pr-2 font-semibold text-zinc-800 dark:text-zinc-200"> Open now: </span>
          </div>
          <div class="my-2 flex items-center">
            <span class="pr-2 font-semibold text-zinc-800 dark:text-zinc-200">
              Show favorites:
            </span>
          </div>
          <div class="my-2">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Rating</h3>
          </div>
          <div class="mt-2 mb-6">
            <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Price Range</h3>
            <div class="my-2 flex flex-wrap gap-2"></div>
            <div>
              <h3 class="font-semibold text-zinc-800 dark:text-zinc-200">Genres</h3>
              <div class="mt-2 flex flex-wrap gap-2"></div>
            </div>
          </div>
        </aside>

        <board
          :boardId="'690a3ebc4ce07892404d01eb'"
          class="col-span-1 lg:col-span-4 order-1 lg:order-none"
        ></board>
      </div>
    </div>
  </div>
</template>
