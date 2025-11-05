import Close from '@/assets/icons/close.vue'

export default {
  name: 'LoginModal',
  components: { Close },
  props: {
    isOpen: { type: Boolean, required: true },
    isSubmitting: { type: Boolean, default: false },
  },

  emits: ['close', 'submit'],

  data() {
    return {
      formData: {
        username: '',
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

    resetForm() {
      this.formData.username = ''
      this.error = ''
    },

    submitLogin() {
      const username = this.formData.username.trim()

      if (!username) {
        this.error = 'Please enter a username'
        return
      }
      this.$emit('submit', { username })
    },
  },
}
