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
      type: String,
      required: true,
    },
  },
  data() {
    return {
      board: null,
      columns: [],
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.fetchBoard()
      this.fetchColumns()
    },
    async fetchBoard() {
      let data

      try {
        data = await boardsService.getBoardById(this.boardId)
      } catch (error) {
        console.error(error)
      }
      this.board = data.data
    },
    async fetchColumns() {
      let data

      try {
        data = await columnsService.getColumnsByBoardId(this.boardId)
      } catch (error) {
        console.error(error)
      }
      this.columns = data.data
    },
  },
}
