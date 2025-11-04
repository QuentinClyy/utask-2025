<template>
  <div
    class="flex flex-col w-full p-3 gap-2 rounded-xl border border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800"
  >
    <input
      v-model="newComponentName"
      @keyup.enter="$emit('submit', newComponentName)"
      placeholder="Name"
      class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-3 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
    <input
      v-if="withDesc"
      v-model="newComponentDescription"
      @keyup.enter="$emit('submit', newComponentDescription)"
      placeholder="Description"
      class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-3 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
    <div class="flex justify-end gap-2">
      <button
        @click="$emit('cancel')"
        class="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white"
      >
        Cancel
      </button>
      <button
        @click="$emit('submit', newComponentName, newComponentDescription)"
        :disabled="!newComponentName || !withDesc || !newComponentDescription"
        class="bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer text-white px-3 py-1 text-xs rounded-lg disabled:opacity-50"
      >
        Create
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'add-component',
  emits: ['submit', 'cancel'],
  props: {
    withDesc: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      newComponentName: '',
      newComponentDescription: '',
    }
  },
}
</script>
