import { defineComponent, ref } from 'vue'
import Board from '@/components/board/board.vue'
import { BoardsService } from '@/services/boards.service'
import AddButton from '@/components/buttons/add-button.vue'

const boardService = new BoardsService()

export default defineComponent({
  components: { AddButton, Board },
  setup() {
    const isBoardListOpen = ref(false)
    return { isBoardListOpen }
  },
  data() {
    return {
      boards: [],
      selectedBoardId: null,
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.fetchUserBoards()
    },
    async fetchUserBoards() {
      let data

      try {
        data = await boardService.getBoardsByUserId('690a3eaf4ce07892404d01e8')
      } catch (error) {
        console.error(error)
      }
      this.boards = data.data
      this.selectedBoardId = this.boards[0].id
    },
  },
})
