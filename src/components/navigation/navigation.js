import LoginModal from '@/components/modals/login-modal/login-modal.vue'
import UserService from '@/services/users.service'

const userService = new UserService()

export default {
  name: 'Navigation',
  components: { LoginModal },
  data() {
    return {
      loginOpen: false,
      isSubmitting: false,
      user: null,
    }
  },

  async mounted() {
    this.user = userService.getCurrentUser()
  },

  methods: {
    openLogin() {
      this.loginOpen = true
    },
    closeLogin() {
      this.loginOpen = false
    },

    async onLoginSubmit({ username }) {
      this.isSubmitting = true
      try {
        const me = await userService.login(username)
        this.user = me
        this.loginOpen = false
      } catch (e) {
        console.error('Login failed: ', e)
      } finally {
        this.isSubmitting = false
      }
    },

    async onLogout() {
      try {
        userService.logout()
      } catch (e) {
        console.warn('Logout error (ignored): ', e)
      } finally {
        this.user = null
      }
    },
  },
}
