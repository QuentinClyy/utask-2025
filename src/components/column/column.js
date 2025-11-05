import Card from '@/components/cards/card.vue'
import AddButton from '@/components/buttons/add-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import { CardsService } from '@/services/cards.service'
import SaveButton from '@/components/buttons/save-button.vue'
import EditButton from '@/components/buttons/edit-button.vue'
import EditableText from '@/components/editable-text/editable-text.vue'

const cardsService = new CardsService()

export default {
  name: 'column',
  components: {
    EditableText,
    EditButton,
    SaveButton,
    DeleteButton,
    AddComponent,
    AddButton,
    Card,
  },
  emits: ['submit', 'edit', 'delete'],
  props: {
    column: {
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
      cards: [],
      isCreatingNewColumn: false,
      isEditing: false,
      editColumnName: '',
    }
  },
  watch: {
    column: {
      handler(newColumn) {
        if (newColumn && newColumn.id) {
          this.fetchCards()
          this.editColumnName = newColumn.name
        }
      },
      immediate: true,
      deep: true,
    },
  },
  computed: {
    cardsOrdered() {
      return this.cards.sort((a, b) => {
        const priorityDiff = b.priority - a.priority

        if (priorityDiff !== 0) {
          return priorityDiff
        }

        const dateA = new Date(a.dueDate).getTime()
        const dateB = new Date(b.dueDate).getTime()

        return dateA - dateB
      })
    },
  },
  methods: {
    init() {},
    async fetchCards() {
      let data
      try {
        data = await cardsService.getCardsByColumnId(this.column.id)
      } catch (error) {
        console.error(error)
      }
      this.cards = data.data
    },
    createNewColumn() {
      this.isCreatingNewColumn = true
    },
    cancelNewColumn() {
      this.isCreatingNewColumn = false
    },
    submitNewColumn(payload) {
      this.$emit('submit', payload)
      this.isCreatingNewColumn = false
    },
    deleteColumn() {
      this.$emit('delete', this.column.id)
    },
    async submitNewCard(payload) {
      if (!payload) return

      try {
        const data = await cardsService.createCard(payload, this.column.id)

        this.cards.push(data.data)
      } catch (error) {
        console.error(error)
      }
    },
    async deleteCard(cardId) {
      if (!confirm('Are you sure you want to delete this card ?')) return

      try {
        await cardsService.deleteCardById(cardId)

        this.cards = this.cards.filter((card) => card.id !== cardId)
      } catch (error) {
        console.error(error)
      }
    },
    toggleEditMode() {
      if (this.isEditing) {
        this.editColumnName = this.column.name
      }
      this.isEditing = !this.isEditing
    },
    async saveChanges(columnName) {
      if (!columnName) return

      const updatedColumn = {
        ...this.column,
        name: columnName,
      }

      this.$emit('edit', updatedColumn)
    },
  },
}
