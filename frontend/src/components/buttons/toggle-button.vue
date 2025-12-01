<template>
  <label class="relative inline-block cursor-pointer">
    <input type="checkbox" :checked="toggled" @change="toggle" class="sr-only" />
    <div
      class="rounded-full transition-all duration-300 shadow-inner"
      :class="[size, toggled ? ' bg-blue-500 ' : 'bg-gray-300 dark:bg-gray-600']"
    >
      <div
        class="absolute top-0.5 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center"
        :class="[dotSize, toggled ? leftPosition : 'left-0.5']"
      >
        <slot v-if="toggled" name="active-icon" />
        <slot v-else name="inactive-icon" />
      </div>
    </div>
  </label>
</template>

<script>
export default {
  name: 'ToggleButton',
  props: {
    toggled: {
      type: Boolean,
      required: true,
    },
    size: {
      type: String,
      default: ' w-8 h-4 ',
    },
    dotSize: {
      type: String,
      default: ' w-3 h-3 ',
    },
    leftPosition: {
      type: String,
      default: ' left-4 ',
    },
  },
  methods: {
    toggle() {
      this.$emit('update:toggled', !this.toggled)
    },
  },
}
</script>
