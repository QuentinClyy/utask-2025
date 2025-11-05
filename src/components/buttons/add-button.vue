<template>
  <button
    type="button"
    @click="$emit('click')"
    class="flex items-center justify-center mt-3 rounded-xl px-4 py-2 text-xs font-semibold"
    :disabled="disabled"
    :class="{
      'shadow-sm dark:from-white dark:to-zinc-200 dark:text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md text-white':
        !disabled,
      'bg-gray-700/30 dark:bg-transparent dark:border dark:border-zinc-700 cursor-not-allowed dark:text-white text-zinc-900':
        disabled,
    }"
  >
    <plus
      :class="{
        'dark:fill-gray-600 fill-zinc-400': !disabled,
        'fill-gray-600 dark:fill-zinc-400': disabled,
      }"
    />
    {{ text }}
  </button>
</template>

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
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ['click'],
}
</script>
