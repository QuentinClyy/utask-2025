import AddButton from '@/components/buttons/add-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import EditButton from '@/components/buttons/edit-button.vue'
import EditableText from '@/components/editable-text/editable-text.vue'
import SaveButton from '@/components/buttons/save-button.vue'

const dayFromMs = 1000 * 60 * 60 * 24

export default {
  name: 'card',
  components: { SaveButton, EditableText, EditButton, DeleteButton, AddComponent, AddButton },
  emits: ['submit', 'edit', 'delete'],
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
      isEditing: false,
      saving: false,
      editCardTitle: null,
      editCardDescription: null,
      editCardDueDate: null,
      editCardPriority: null,
    }
  },
  computed: {
    todayDate() {
      return new Date().toISOString().split('T')[0]
    },
    cardDueDate() {
      return new Date(this.card.dueDate)
    },
    daysDiff() {
      return Math.round((this.cardDueDate.getTime() - new Date().getTime()) / dayFromMs)
    },
    isOverdue() {
      return this.daysDiff < 0
    },
    canSave() {
      return (
        !!this.editCardTitle &&
        !!this.editCardDescription &&
        !!this.editCardDueDate &&
        !!this.editCardPriority
      )
    },
    shouldUpdate() {
      const dueDate = this.cardDueDate.toISOString().split('T')[0]

      const titleDiff = this.card.title !== this.editCardTitle
      const descriptionDiff = this.card.description !== this.editCardDescription
      const priorityDiff = this.card.priority !== this.editCardPriority
      const dueDateDiff = dueDate !== this.editCardDueDate

      return titleDiff || descriptionDiff || priorityDiff || dueDateDiff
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
    toggleEditMode() {
      this.isEditing = !this.isEditing
      this.editCardDueDate = this.cardDueDate.toISOString().split('T')[0]
      this.editCardPriority = this.card.priority
    },
    async saveCard() {
      this.saving = true
      await this.$nextTick()

      if (!this.canSave) return

      if (this.shouldUpdate) {
        const card = {
          ...this.card,
          title: this.editCardTitle,
          description: this.editCardDescription,
          priority: this.editCardPriority,
          dueDate: new Date(this.editCardDueDate).toISOString(),
        }

        this.$emit('edit', card)
      }

      this.isEditing = false
      this.saving = false
      this.editCardTitle = null
      this.editCardDescription = null
      this.editCardDueDate = null
    },
    collectCardTitle(cardTitle) {
      this.editCardTitle = cardTitle
    },
    collectCardDescription(cardDesc) {
      this.editCardDescription = cardDesc
    },
  },
}
