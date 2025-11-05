import Column from '@/components/column/column.vue'
import { BoardsService } from '@/services/boards.service'
import { ColumnsService } from '@/services/columns.service'
import EditButton from '@/components/buttons/edit-button.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import SaveButton from '@/components/buttons/save-button.vue'

const boardsService = new BoardsService()
const columnsService = new ColumnsService()

export default {
  name: 'board',
  components: { SaveButton, DeleteButton, EditButton, Column },
  emits: ['delete'],
  props: {
    boardId: {
      required: true,
    },
  },
  data() {
    return {
      board: {},
      columns: [],
      isEditing: false,
      editBoardName: '',
      editBoardDesc: '',
    }
  },
  watch: {
    boardId: {
      handler(newBoardId) {
        if (newBoardId) {
          this.init()
        }
      },
      immediate: true,
    },
    board: {
      handler(newBoard) {
        if (newBoard && newBoard.name) {
          this.editBoardName = newBoard.name
          this.editBoardDesc = newBoard.description
        }
      },
      deep: true,
    },
  },
  methods: {
    init() {
      this.fetchBoard()
      this.fetchColumns()
    },
    async fetchBoard() {
      if (!this.boardId) return
      let data

      try {
        data = await boardsService.getBoardById(this.boardId)
      } catch (error) {
        console.error(error)
      }
      this.board = data.data
    },
    async fetchColumns() {
      if (!this.boardId) return
      let data

      try {
        data = await columnsService.getColumnsByBoardId(this.boardId)
      } catch (error) {
        console.error(error)
      }
      this.columns = data.data.reverse()
    },
    async submitNewColumn(payload) {
      if (!payload) return

      try {
        const data = await columnsService.createColumn(payload, this.boardId)

        this.columns.push(data.data)
      } catch (error) {
        console.error(error)
      }
    },
    async deleteColumn(columnId) {
      if (!confirm('Are you sure you want to delete this column ?')) return

      try {
        await columnsService.deleteColumnById(columnId)

        this.columns = this.columns.filter((column) => column.id !== columnId)
      } catch (error) {
        console.error(error)
      }
    },
    toggleEditMode() {
      if (this.isEditing) {
        this.editBoardName = this.board.name
        this.editBoardDesc = this.board.description
      }
      this.isEditing = !this.isEditing
    },
    async saveChanges() {
      if (!this.editBoardName || !this.editBoardDesc) return

      const updatedBoard = {
        ...this.board,
        name: this.editBoardName,
        description: this.editBoardDesc,
      }

      try {
        await boardsService.updateBoardById(this.boardId, updatedBoard)

        this.board = updatedBoard
        this.toggleEditMode()
      } catch (error) {
        console.error(error)
      }
    },
  },
}
