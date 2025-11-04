import AddButton from '@/components/buttons/add-button.vue'

const dayFromMs = 1000 * 60 * 60 * 24

export default {
  name: 'card',
  components: { AddButton },
  props: {
    card: {
      type: Object,
      required: false,
    },
    isAddButton: {
      type: Boolean,
      required: true,
    },
  },
  computed: {
    daysDiff() {
      const dueDate = new Date(this.card.dueDate)
      return Math.round((dueDate.getTime() - new Date().getTime()) / dayFromMs)
    },
    isOverdue() {
      return this.daysDiff < 0
    },
  },
  emits: ['click'],
}
