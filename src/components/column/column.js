import Card from '@/components/cards/card.vue'
import AddButton from '@/components/buttons/add-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import { CardsService } from '@/services/cards.service'
import SaveButton from '@/components/buttons/save-button.vue'
import EditButton from '@/components/buttons/edit-button.vue'
import EditableText from '@/components/editable-text/editable-text.vue'
import draggableComponent from 'vuedraggable'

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
    draggableComponent,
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
      dragOptions: {
        animation: 200,
        group: 'cards',
        disabled: false,
        ghostClass: 'ghost',
      },
    }
  },
  watch: {
    column: {
      handler(newColumn) {
        if (newColumn && newColumn.id) {
          this.fetchCards()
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
    async editCard(payload) {
      if (!payload) return

      try {
        await cardsService.updateCardById(payload)

        await this.fetchCards()
      } catch (error) {
        console.error(error)
      }
    },
    async saveChanges(columnName) {
      if (!columnName) return

      const updatedColumn = {
        ...this.column,
        name: columnName,
      }

      this.$emit('edit', updatedColumn)
    },
    async onMoveCallBack(event) {
      if (event.added) {
        const updatedCard = {
          ...event.added.element,
          listId: this.column.id,
        }

        await cardsService.updateCardById(updatedCard)
      }
    },
  },
}
