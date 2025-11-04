<script>
import Plus from '@/assets/icons/plus.vue'

export default {
  name: 'add-button',
  components: { Plus },
  props: {
    text: {
      type: String,
      required: true,
    },
  },
  emits: ['click'],
}
</script>

<template>
  <button
    type="button"
    @click="$emit('click')"
    class="flex items-center justify-center mt-3 rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer"
  >
    <plus />
    {{ text }}
  </button>
</template>

<style scoped></style>
