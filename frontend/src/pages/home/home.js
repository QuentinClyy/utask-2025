import { defineComponent, ref } from 'vue'
import Board from '@/components/board/board.vue'
import { BoardsService } from '@/services/boards.service'
import AddButton from '@/components/buttons/add-button.vue'
import Trash from '@/assets/icons/trash.vue'
import DeleteButton from '@/components/buttons/delete-button.vue'
import AddComponent from '@/components/add-component/add-component.vue'
import { userEvent } from '@/events/user.event'
import AuthService from '@/services/auth.service'
import Chat from '@/components/chat/chat.vue'
import { MessageService } from '@/services/message.service'
import UserListModal from '@/components/modals/user-list/user-list.modal.vue'

const authService = new AuthService()
const boardService = new BoardsService()
const messageService = new MessageService()

export default defineComponent({
  components: { UserListModal, Chat, AddComponent, DeleteButton, Trash, AddButton, Board },
  setup() {
    const isSideListOpen = ref(false)
    return { isSideListOpen }
  },
  data() {
    return {
      boards: [],
      chats: [],
      selectedBoardId: null,
      activePrivateChatUserId: null,
      isCreatingNewChat: false,
      userSearchResults: [],
      isCreatingNewBoard: false,
      isChatOpen: false,
      user: null,
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.fetchUser()
      this.fetchUserBoards()
      this.setupEventListener()
      this.fetchUserChats()
    },
    setupEventListener() {
      userEvent.addEventListener('user-state', (event) => {
        this.isChatOpen = false
        this.user = event.detail
        this.fetchUserBoards()
        this.fetchUserChats()
      })
    },
    fetchUser() {
      this.user = authService.getCurrentUser()
    },
    async fetchUserBoards() {
      if (!this.user) {
        this.boards = []
        this.selectedBoardId = null
        return
      }
      let data

      try {
        data = await boardService.getBoardsByUserId(this.user.id)
      } catch (error) {
        console.error(error)
      }
      this.boards = data.data
      if (this.boards.length > 0) this.selectedBoardId = this.boards[0].id
    },
    async fetchUserChats() {
      if (!this.user) {
        this.chats = []
        this.activePrivateChatUserId = null
        return
      }

      let data
      try {
        data = await messageService.getPrivateChats()
      } catch (error) {
        console.error(error)
      }
      this.chats = data
    },
    createNewBoard() {
      this.isCreatingNewBoard = true
    },
    cancelNewBoard() {
      this.isCreatingNewBoard = false
    },
    async submitNewBoard(payload) {
      if (!payload || !this.user) {
        this.isCreatingNewBoard = false
        return
      }

      try {
        const data = await boardService.createBoard(payload, this.user.id)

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
    async handleChatChange(userId) {
      if (userId === this.user.id) {
          alert('You cannot chat with yourself.')
          return
      }
      this.activePrivateChatUserId = userId
      this.createTempChat(userId)
    },
    createTempChat(userId) {
      if (
        !userId ||
        this.chats.some(chat => chat.chatUser.id === userId)
      ) return

      this.chats.push({
        chatUser: {
          id: userId,
          username: 'New Chat',
        }
      })

    },
    async updateChats(senderId){
      if (this.chats.some(chat => chat.chatUser.id === senderId)) return
      await this.fetchUserChats()
    }
  },
})
