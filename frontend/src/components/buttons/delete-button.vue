<template>
  <button
    type="button"
    class="cursor-pointer inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
    :class="buttonClass"
  >
    <trash />
  </button>
</template>

<script>
import Trash from '@/assets/icons/trash.vue'
import { defineComponent } from 'vue'

export default defineComponent({
  components: { Trash },
  props: {
    size: {
      type: String,
      default: 'sm',
    },
  },
  computed: {
    buttonClass() {
      if (this.size === 'md') return 'w-10 h-10'
      return 'w-7 h-7'
    },
  },
})
</script>
