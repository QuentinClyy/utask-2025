import { io } from 'socket.io-client'
import AuthService from '@/services/auth.service'
import { userEvent } from '@/events/user.event'
import { convertToTimeDateString } from '@/util/date.util'
import { MessageService } from '@/services/message.service'
import { nextTick } from 'vue'
import { simpleHash } from '@/util/hash.util'

const authService = new AuthService();
const messageService = new MessageService();

export default {
  data() {
    return {
      messages: [],
      text: "",
      socket: null,
      user: null,
    };
  },

  props: {
    activePrivateChatUserId: {
      type: String,
      required: false
    }
  },

  emits: ['update-chats'],

  async created() {
    this.socket = io('http://localhost:3000')

    this.messages = await messageService.getGlobalMessages();

    this.socket.on("message", (data) => {
      if (data.sender.id === this.user.id) return

      if (!this.activePrivateChatUserId && !data.receiver) this.messages.push(data);
      else if (data.receiver.id === this.user.id) {
        if (data.sender.id === this.activePrivateChatUserId) {
          this.messages.push(data);
        } else {
          this.$emit('update-chats', data.sender.id)
        }
      }
    });
  },

  mounted() {
    this.init()
  },

  methods: {
    convertToTimeDateString,
    init() {
      this.user = authService.getCurrentUser();
      this.setupEventListener();
    },

    send() {
      if (!this.text) return;

      const message = {
        message: this.text,
        receiver: this.activePrivateChatUserId,
        sender: {
          username: this.user.username,
          email: this.user.email,
          id: this.user.id,
        },
      }

      this.socket.emit("message", message);
      this.$emit('update-chats', null)
      this.messages.push({
        ...message,
        createdAt: Date.now()
      });

      this.text = "";
    },

    setupEventListener() {
      userEvent.addEventListener('user-state', (event) => {
        this.user = event.detail
      })
    },

    getUsernameStyle(userId){
      const hsl = Math.abs(simpleHash(userId)) % 360
      return `color: hsl(${hsl}, 70%, 60%);`
    },

    async fetchMessages() {
      if (!this.user) {
        return
      }
      let data
      try {
        data = this.activePrivateChatUserId
          ? await messageService.getPrivateMessages(this.activePrivateChatUserId)
          : await messageService.getGlobalMessages()
      } catch (error) {
        console.error(error)
      }
      this.messages = data
    },
  },

  watch: {
    messages: {
      handler() {
        nextTick(() => {
          const items = this.$refs.messageItem;
          if (items && items.length) {
            const last = items[items.length - 1];
            last.scrollIntoView({ behavior: 'smooth' });
          }
        });
      },
      deep: true,
      immediate: true,
    },
    activePrivateChatUserId: {
      async handler() {
        await this.fetchMessages()
      },
      deep: true,
      immediate: true,
    }
  },

  beforeUnmount() {
    if (this.socket) {
      this.socket.disconnect();
    }
  },
};
