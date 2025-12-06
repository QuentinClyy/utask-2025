import LoginModal from '@/components/modals/login-modal/login-modal.vue'
import { userEvent } from '@/events/user.event'
import User from '@/assets/icons/user.vue'
import AuthService from '@/services/auth.service'

const authService = new AuthService()

export default {
  name: 'Navigation',
  components: { User, LoginModal },
  data() {
    return {
      authOpen: false,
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
      this.authOpen = true
    },
    closeAuth() {
      this.authOpen = false
    },
    fetchUser() {
      this.user = authService.getCurrentUser()
    },
    async handleLoginSuccess(user) {
      this.user = user
      this.closeAuth()
      userEvent.dispatchEvent(
        new CustomEvent('user-state', { detail: authService.getCurrentUser() }),
      )
    },
    async onLogout() {
      try {
        await authService.logout()
      } catch (e) {
        console.warn('Logout error (ignored): ', e)
      } finally {
        this.user = null
        userEvent.dispatchEvent(new CustomEvent('user-state', { detail: null }))
      }
    },
  },
}
