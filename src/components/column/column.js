import Card from '@/components/cards/card.vue'
import AddButton from '@/components/buttons/add-button.vue'
import { CardsService } from '@/services/cards.service'

const cardsService = new CardsService()

export default {
  name: 'column',
  components: { AddButton, Card },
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
        data = await cardsService.getCardsByListId(this.column.id)
      } catch (error) {
        console.error(error)
      }
      this.cards = data.data
    },
  },
  emits: ['click'],
}
