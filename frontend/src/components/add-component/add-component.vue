<template>
  <div
    class="flex flex-col p-3 gap-2 rounded-xl border border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800"
  >
    <input
      v-model="newComponentName"
      @keyup.enter="handleEnter"
      placeholder="Name"
      class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-3 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
    <input
      v-if="withDesc"
      v-model="newComponentDescription"
      @keyup.enter="handleEnter"
      placeholder="Description"
      class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-3 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
    <div v-if="withCardDetails" class="flex justify-between gap-2">
      <select
        v-model.number="newCardPriority"
        class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-1 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
      >
        <option :value="3">High (3)</option>
        <option :value="2">Medium (2)</option>
        <option :value="1">Low (1)</option>
      </select>
      <input
        v-model="newCardDueDate"
        type="date"
        @keyup.enter="handleEnter"
        class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 pl-1 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div class="flex justify-end gap-2">
      <button
        @click="$emit('cancel')"
        class="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer"
      >
        Cancel
      </button>
      <button
        @click="handleSubmit"
        :disabled="!isValid"
        class="bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer text-white px-3 py-1 text-xs rounded-lg disabled:opacity-50"
      >
        Create
      </button>
    </div>
  </div>
</template>

<script>
import { convertToDateString } from '@/util/date.util'

export default {
  name: 'add-component',
  emits: ['submit', 'cancel'],
  props: {
    withDesc: {
      type: Boolean,
      default: false,
    },
    withCardDetails: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      newComponentName: '',
      newComponentDescription: '',
      newCardDueDate: convertToDateString(new Date()),
      newCardPriority: 1,
    }
  },
  computed: {
    isValid() {
      let valid = !!this.newComponentName

      if (this.withDesc) {
        valid = valid && !!this.newComponentDescription
      }

      if (this.withCardDetails) {
        valid = valid && !!this.newCardDueDate && this.newCardPriority > 0
      }

      return valid
    },
  },
  methods: {
    handleEnter() {
      if (this.isValid) {
        this.handleSubmit()
      }
    },
    handleSubmit() {
      if (!this.isValid) return

      const payload = {
        name: this.newComponentName,
      }

      if (this.withDesc) {
        payload.description = this.newComponentDescription
      }

      if (this.withCardDetails) {
        const currentTime = new Date().toISOString().split('T')[1]
        const dueDateWithTime = new Date(this.newCardDueDate.concat(`T${currentTime}`))

        payload.dueDate = dueDateWithTime.toISOString()
        payload.priority = this.newCardPriority
      }

      this.$emit('submit', payload)
    },
  },
}
</script>
