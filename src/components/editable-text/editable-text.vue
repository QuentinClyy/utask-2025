<template>
  <div class="inline-block relative">
    <!-- Display mode -->
    <span
      v-if="!editing"
      @click="handleClick"
      class="rounded-sm text-gray-900 dark:text-white cursor-pointer"
    >
      {{ text }}
    </span>

    <!-- Edit mode -->
    <input
      v-else
      v-model="text"
      @keyup.enter="save"
      @keyup.esc="cancel"
      ref="inputRef"
      :style="{ width: inputWidth + 'px', transition: 'width 0.1s ease' }"
      type="text"
      class="rounded-sm text-gray-900 dark:text-white bg-transparent border-b border-blue-500 focus:outline-none"
    />

    <!-- Hidden mirror span -->
    <span ref="mirrorSpan" class="absolute invisible whitespace-pre">{{ text || ' ' }}</span>
  </div>
</template>

<script>
export default {
  name: 'EditableText',
  props: {
    editText: { type: String, required: true },
    propEditing: { default: undefined },
    saving: { type: Boolean, required: false },
  },
  emits: ['saveChanges', 'cancel'],
  data() {
    return {
      internalEditing: false,
      text: this.editText,
      previousText: this.editText,
      inputWidth: 0,
      buffer: 12,
      rafId: null,
    }
  },
  computed: {
    editing() {
      return this.propEditing !== undefined ? this.propEditing : this.internalEditing
    },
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
    propEditing(newVal) {
      if (newVal && this.$refs.inputRef) {
        this.$nextTick(() => this.$refs.inputRef.focus())
      }
    },
    saving(newVal) {
      if (newVal) this.save()
    },
  },
  mounted() {
    this.updateInputWidth()
  },
  methods: {
    handleClick() {
      if (this.propEditing === undefined) {
        this.internalEditing = true
        this.$nextTick(() => this.$refs.inputRef.focus())
      }
    },
    save() {
      this.previousText = this.text
      this.$emit('saveChanges', this.text)
      if (this.propEditing === undefined) this.internalEditing = false
    },
    cancel() {
      this.text = this.previousText
      this.updateInputWidth()
      if (this.propEditing === undefined) this.internalEditing = false
      this.$emit('cancel')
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
