import Column from '@/components/column/column.vue'
import { BoardsService } from '@/services/boards.service'
import { ColumnsService } from '@/services/columns.service'
import EditButton from '@/components/buttons/edit-button.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import SaveButton from '@/components/buttons/save-button.vue'
import EditableText from '@/components/editable-text/editable-text.vue'
import draggableComponent from 'vuedraggable'

const boardsService = new BoardsService()
const columnsService = new ColumnsService()

export default {
  name: 'board',
  components: { draggableComponent, EditableText, SaveButton, DeleteButton, EditButton, Column },
  emits: ['delete'],
  props: {
    boardId: {
      required: true,
    },
  },
  data() {
    return {
      board: {
        name: '',
        description: '',
      },
      columns: [],
      dragOptions: {
        animation: 200,
        group: 'columns',
        disabled: false,
        ghostClass: 'ghost',
      },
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
      this.columns = data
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
    async saveName(boardName) {
      const updatedBoard = {
        ...this.board,
        name: boardName,
      }

      await this.saveChanges(updatedBoard)
    },
    async saveDesc(boardDesc) {
      const updatedBoard = {
        ...this.board,
        description: boardDesc,
      }

      await this.saveChanges(updatedBoard)
    },
    async saveChanges(payload) {
      if (!payload) return

      try {
        await boardsService.updateBoardById(this.boardId, payload)

        this.board = payload
      } catch (error) {
        console.error(error)
      }
    },
    async updateColumn(payload) {
      if (!payload) return

      try {
        await columnsService.updateColumnById(payload)

        await this.fetchColumns()
      } catch (error) {
        console.error(error)
      }
    },
    async onMoveCallBack(event) {
      if (event.moved) {
        columnsService.cacheData(this.boardId, this.columns)
      }
    },
  },
}
