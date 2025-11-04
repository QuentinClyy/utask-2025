import AddButton from '@/components/buttons/add-button.vue'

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
  emits: ['click'],
}
