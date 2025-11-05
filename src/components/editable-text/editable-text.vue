<template>
  <div class="inline-block relative">
    <span
      v-if="!editing"
      @click="startEditing"
      class="px-2 rounded-sm text-gray-900 dark:text-white cursor-pointer"
    >
      {{ text }}
    </span>

    <input
      v-else
      v-model="text"
      @keyup.enter="save"
      @keyup.esc="cancel"
      ref="inputRef"
      :style="{ width: inputWidth + 'px', transition: 'width 0.1s ease' }"
      type="text"
      class="px-2 rounded-sm text-gray-900 dark:text-white bg-transparent border-b border-blue-500 focus:outline-none"
    />

    <span ref="mirrorSpan" class="absolute invisible whitespace-pre px-2">{{ text || ' ' }}</span>
  </div>
</template>

<script>
export default {
  name: 'EditableText',
  props: {
    editText: { type: String, required: true },
  },
  emits: ['saveChanges'],
  data() {
    return {
      editing: false,
      text: this.editText,
      previousText: this.editText,
      inputWidth: 0,
      buffer: 12,
    }
  },
  watch: {
    editText(newVal) {
      this.text = newVal
      this.previousText = newVal
      this.updateInputWidth()
    },
    text() {
      this.scheduleWidthUpdate()
    },
  },
  mounted() {
    this.updateInputWidth()
  },
  methods: {
    startEditing() {
      this.editing = true
      this.$nextTick(() => {
        this.updateInputWidth()
        this.$refs.inputRef.focus()
      })
    },
    save() {
      console.log('emitting save')
      this.editing = false
      this.previousText = this.text
      this.$emit('saveChanges', this.text)
    },
    cancel() {
      this.editing = false
      this.text = this.previousText
      this.updateInputWidth()
    },
    scheduleWidthUpdate() {
      if (this.rafId) cancelAnimationFrame(this.rafId)
      this.rafId = requestAnimationFrame(() => this.updateInputWidth())
    },
    updateInputWidth() {
      if (this.$refs.mirrorSpan) {
        const rect = this.$refs.mirrorSpan.getBoundingClientRect()
        const width = rect.width + this.buffer
        if (Math.abs(this.inputWidth - width) > 0.5) {
          this.inputWidth = width
        }
      }
    },
  },
}
</script>
