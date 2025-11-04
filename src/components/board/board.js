import Column from '@/components/column/column.vue'
import { BoardsService } from '@/services/boards.service'
import { ColumnsService } from '@/services/columns.service'

const boardsService = new BoardsService()
const columnsService = new ColumnsService()

export default {
  name: 'board',
  components: { Column },
  props: {
    boardId: {
      required: true,
    },
  },
  data() {
    return {
      board: {},
      columns: [],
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
  },
}
