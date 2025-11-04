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
      return this.cards.sort((a, b) => b.priority - a.priority)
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
