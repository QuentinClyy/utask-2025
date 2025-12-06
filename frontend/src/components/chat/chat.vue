<script>
import chat from './chat.js'
export default chat
</script>

<template>
  <section
    class="from-gray-50 via-white to-gray-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 shadow-sm"
  >
    <div class="rounded-3xl p-4 border-gray-200/60 bg-white/60 dark:border-zinc-700 dark:bg-zinc-800">
      <div class="rounded-xl border border-gray-200/60 bg-white/60 p-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 h-[70vh] overflow-y-auto">
        <div
          class="flex my-2 text-gray-900 dark:text-white"
          v-for="(msg, i) in messages"
          :key="i"
          ref="messageItem"
        >
          <div
            :class="[
              'flex flex-col max-w-[70%] p-2 rounded-xl',
              msg.sender.id === user.id
                ? 'ml-auto text-right'
                : 'mr-auto text-left'
            ]"
          >
            <div
              :class="[
                'inline-flex gap-2',
                msg.sender.id === user.id ? 'flex-row-reverse' : 'flex-row'
              ]"
            >
              <b
                class="text-sm opacity-80"
                :style="getUsernameStyle(msg.sender.id)"
              >
                {{ msg.sender.username }}
              </b>
              <span class="text-xs opacity-80">{{ convertToTimeDateString(msg.createdAt) }}</span>
            </div>
            <span>{{ msg.message }}</span>
          </div>
        </div>
      </div>

      <div class="relative mt-3">
        <input
          v-model="text"
          @keyup.enter="send"
          class="w-full rounded-xl p-4 pr-20 text-gray-900 bg-gray-200 dark:bg-zinc-700 dark:text-white"
          placeholder="Send a message"
        />

        <button
          @click="send"
          class="absolute text-xl font-bold right-3 top-1/2 -translate-y-1/2 px-4 py-2 rounded-full shadow-sm dark:from-white dark:to-zinc-200 dark:text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md text-white"
        >
          ↑
        </button>
      </div>
    </div>
  </section>
</template>
