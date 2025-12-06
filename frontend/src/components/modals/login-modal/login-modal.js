import Close from '@/assets/icons/close.vue'
import AuthService from '@/services/auth.service'

const authService = new AuthService()

export default {
  name: 'LoginModal',
  components: { Close },
  props: {
    isOpen: { type: Boolean, required: true },
  },

  emits: ['close', 'login-success'],

  data() {
    return {
      isLogin: true,
      isSubmitting: false,
      formData: {
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      error: '',
    }
  },

  watch: {
    isOpen(open) {
      if (open) this.resetForm()
    },
  },

  methods: {
    closeModal() {
      if (!this.isSubmitting) {
        this.$emit('close')
        this.resetForm()
      }
    },

    toggleMode() {
      this.isLogin = !this.isLogin
      this.errorMessage = ''
    },

    resetForm() {
      this.formData = {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      }
      this.isLogin = true
      this.error = ''
    },

    async handleSubmit() {
      this.isSubmitting = true
      this.error = ''

      try {
        let user
        if (this.isLogin) {
          user = await authService.login(this.formData.email.trim(), this.formData.password)

          this.$emit('login-success', user)
          this.closeModal()
        } else {
          if (this.formData.password !== this.formData.confirmPassword) {
            this.error = 'Passwords do not match'
            this.isSubmitting = false
            return
          }

          await authService.register(
            this.formData.username.trim(),
            this.formData.email.trim(),
            this.formData.password,
          )

          this.resetForm()
        }
      } catch (error) {
        console.error('Auth error:', error)
        if (!this.error)
          this.error = this.isLogin
            ? 'Email and password combination are invalid.'
            : 'Error while registering, please try again'
      } finally {
        this.isSubmitting = false
      }
    },
  },
}
