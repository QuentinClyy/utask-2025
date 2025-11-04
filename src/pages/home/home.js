import { defineComponent, ref } from 'vue'
import Board from '@/components/board/board.vue'
import { BoardsService } from '@/services/boards.service'
import AddButton from '@/components/buttons/add-button.vue'
import Trash from '@/assets/icons/trash.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'

const boardService = new BoardsService()

export default defineComponent({
  components: { AddComponent, DeleteButton, Trash, AddButton, Board },
  setup() {
    const isBoardListOpen = ref(false)
    return { isBoardListOpen }
  },
  data() {
    return {
      boards: [],
      selectedBoardId: null,
      isCreatingNewBoard: false,
      userId: '690a3eaf4ce07892404d01e8',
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
        data = await boardService.getBoardsByUserId(this.userId)
      } catch (error) {
        console.error(error)
      }
      this.boards = data.data
      this.selectedBoardId = this.boards[0].id
    },
    createNewBoard() {
      this.isCreatingNewBoard = true
    },
    cancelNewBoard() {
      this.isCreatingNewBoard = false
    },
    async submitNewBoard(boardName, boardDescription) {
      if (!boardName) {
        this.isCreatingNewBoard = false
        return
      }

      try {
        const data = await boardService.createBoard(boardName, boardDescription, this.userId)

        this.boards.push(data.data)

        this.selectedBoardId = data.data.id

        this.isCreatingNewBoard = false
      } catch (error) {
        console.error(error)
      }
    },
    async deleteBoard(boardId) {
      if (!confirm('Are you sure you want to delete this board ?')) return

      try {
        await boardService.deleteBoardById(boardId)

        this.boards = this.boards.filter((board) => board.id !== boardId)

        if (this.selectedBoardId === boardId) {
          this.selectedBoardId = this.boards.length > 0 ? this.boards[0].id : null
        }
      } catch (error) {
        console.error(error)
      }
    },
  },
})
