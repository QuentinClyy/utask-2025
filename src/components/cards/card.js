import AddButton from '@/components/buttons/add-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'

const dayFromMs = 1000 * 60 * 60 * 24

export default {
  name: 'card',
  components: { DeleteButton, AddComponent, AddButton },
  emits: ['submit', 'delete'],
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
  data() {
    return {
      isCreatingNewCard: false,
    }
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
  methods: {
    createNewCard() {
      this.isCreatingNewCard = true
    },
    cancelNewCard() {
      this.isCreatingNewCard = false
    },
    submitNewCard(payload) {
      this.$emit('submit', payload)
      this.isCreatingNewCard = false
    },
    deleteCard() {
      this.$emit('delete', this.card.id)
    },
  },
}
