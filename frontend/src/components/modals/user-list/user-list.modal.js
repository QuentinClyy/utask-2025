import Close from '@/assets/icons/close.vue'
import User from '@/assets/icons/user.vue'
import UserService from '@/services/users.service'

const userService = new UserService()

export default {
  name: 'UserListModal',
  components: { Close, User },
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      users: [],
      searchTerm: '',
    }
  },
  emits: ['close', 'selectUser'],
  methods: {
    closeModal() {
      this.searchTerm = ''
      this.users = []
      this.$emit('close')
    },
    selectUser(userId) {
      this.$emit('selectUser', userId)
      this.closeModal()
    },
    async search(event) {
      this.searchTerm = event.target.value
      if (this.searchTerm === '') {
        this.users = []
        return
      }

      let userData = []

      try {
        userData = await userService.getUsers(this.searchTerm)
      } catch (error) {
        console.error(error)
      }
      this.users = userData
    },
  },
}
