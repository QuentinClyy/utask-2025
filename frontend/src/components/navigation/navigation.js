import LoginModal from '@/components/modals/login-modal/login-modal.vue'
import UserService from '@/services/users.service'
import { userEvent } from '@/events/user.event'
import User from '@/assets/icons/user.vue'

const userService = new UserService()

export default {
  name: 'Navigation',
  components: { User, LoginModal },
  data() {
    return {
      loginOpen: false,
      isSubmitting: false,
      user: null,
    }
  },
  watch: {
    isSubmitting(val) {
      if (val) this.fetchUser()
    },
  },
  mounted() {
    this.fetchUser()
  },
  methods: {
    openLogin() {
      this.loginOpen = true
    },
    closeLogin() {
      this.loginOpen = false
    },
    fetchUser() {
      this.user = userService.getCurrentUser()
    },
    async onLoginSubmit({ username }) {
      this.isSubmitting = true
      try {
        this.user = await userService.login(username)
        this.loginOpen = false
      } catch (e) {
        console.error('Login failed: ', e)
      } finally {
        this.isSubmitting = false

        console.log('trigger user-state')
        userEvent.dispatchEvent(
          new CustomEvent('user-state', { detail: userService.getCurrentUser() }),
        )
      }
    },
    async onLogout() {
      try {
        userService.logout()
      } catch (e) {
        console.warn('Logout error (ignored): ', e)
      } finally {
        this.user = null
        userEvent.dispatchEvent(new CustomEvent('user-state', { detail: null }))
      }
    },
  },
}
