import AddButton from '@/components/buttons/add-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import EditButton from '@/components/buttons/edit-button.vue'
import EditableText from '@/components/editable-text/editable-text.vue'
import SaveButton from '@/components/buttons/save-button.vue'
import { convertToDateString } from '@/util/date.util'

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
    cardDueDate() {
      return new Date(this.card.dueDate)
    },
    daysDiff() {
      return Math.round(this.cardDueDate.getTime() - new Date().getTime())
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
      const titleDiff = this.card.title !== this.editCardTitle
      const descriptionDiff = this.card.description !== this.editCardDescription
      const priorityDiff = this.card.priority !== this.editCardPriority
      const dueDateDiff = convertToDateString(this.cardDueDate) !== this.editCardDueDate

      return titleDiff || descriptionDiff || priorityDiff || dueDateDiff
    },
  },
  methods: {
    convertToLocaleDate: convertToDateString,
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
      this.editCardDueDate = convertToDateString(this.cardDueDate)
      this.editCardPriority = this.card.priority
    },
    toggleCompleteCard() {
      this.card.isCompleted = !this.card.isCompleted

      this.$emit('edit', this.card)
    },
    async saveCard() {
      this.saving = true
      await this.$nextTick()

      if (!this.canSave) return

      if (this.shouldUpdate) {
        const currentTime = this.cardDueDate.toISOString().split('T')[1]
        const dueDateWithTime = new Date(`${this.editCardDueDate}T${currentTime}`)

        const card = {
          ...this.card,
          title: this.editCardTitle,
          description: this.editCardDescription,
          priority: this.editCardPriority,
          dueDate: dueDateWithTime.toISOString(),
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
