<script>
import home from '@/pages/home/home'
export default home
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-zinc-900">
    <div class="mx-auto px-4 sm:px-6 lg:px-16 xl:px-24 2xl:px-32 py-10">
      <div class="mb-4 lg:hidden">
        <button
          @click="isSideListOpen = !isSideListOpen"
          class="w-full py-3 px-4 bg-white/70 dark:bg-zinc-800/70 border border-gray-200/60 dark:border-zinc-700 rounded-xl font-semibold text-zinc-900 dark:text-white shadow-sm"
        >
          {{ isSideListOpen ? 'Hide Side Panel' : 'Show Side Panel' }}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-5 items-stretch">
        <aside
          :class="[
            'p-6 rounded-3xl border-gray-200/60 bg-white/60 dark:border-zinc-700 shadow-sm min-h-full transition-transform duration-300',
            isSideListOpen
              ? 'fixed top-0 left-0 w-64 z-50 translate-x-0 border dark:bg-zinc-800/90'
              : 'fixed top-0 left-0 w-64 z-50 -translate-x-full dark:bg-zinc-800/90',
            'lg:dark:bg-zinc-800 lg:relative lg:translate-x-0 lg:col-span-1 lg:order-none lg:w-auto lg:h-auto lg:top-auto lg:left-auto lg:z-auto',
          ]"
        >
          <div
            v-if="!isChatOpen"
            class="flex flex-col items-center justify-between gap-3"
          >
            <h2 class="mb-3 text-xl font-bold text-zinc-900 dark:text-white">My Boards</h2>
            <button
              class="flex w-full items-center justify-between space-x-2 font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200/60 bg-white/60 px-6 py-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
              v-for="board in boards"
              :key="board"
              @click="selectedBoardId = board.id"
            >
              <span class="truncate block flex-1 min-w-0">{{ board.name }}</span>
              <delete-button @click.stop="deleteBoard(board.id)" />
            </button>

            <addComponent
              v-if="isCreatingNewBoard"
              :withDesc="true"
              @submit="submitNewBoard"
              @cancel="cancelNewBoard"
              :class="'w-full'"
            />

            <add-button
              :class="'w-full'"
              text="Add a board"
              @click="createNewBoard"
              :disabled="!this.user"
            />
          </div>
          <div
            v-else
            class="flex flex-col items-center justify-between gap-3"
          >
            <h2 class="mb-3 text-xl font-bold text-zinc-900 dark:text-white">My Chats</h2>
            <button
              class="flex w-full items-center justify-between space-x-2 font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200/60 bg-white/60 px-6 py-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
              @click="handleChatChange(null)"
            >
              <span class="truncate block flex-1 min-w-0">Global Chat</span>
            </button>
            <button
              class="flex w-full items-center justify-between space-x-2 font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200/60 bg-white/60 px-6 py-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100/50 dark:hover:bg-zinc-700/50 cursor-pointer"
              v-for="privateChat in chats"
              :key="privateChat.chatUser.id"
              @click="handleChatChange(privateChat.chatUser.id)"
            >
              <span class="truncate block flex-1 min-w-0">{{ privateChat.chatUser.username }}</span>
            </button>

            <add-button
              :class="'w-full'"
              text="New chat"
              @click="isCreatingNewChat = true"
              :disabled="!this.user"
            />
          </div>
        </aside>

        <board
          v-if="!isChatOpen"
          :boardId="selectedBoardId"
          class="col-span-1 lg:col-span-4 max-w-none"
          @delete="deleteBoard"
        ></board>
        <chat
          v-if="isChatOpen && this.user"
          class="col-span-1 lg:col-span-4"
          :activePrivateChatUserId="activePrivateChatUserId"
          @updateChats="updateChats()"
        >
        </chat>

        <!-- Section buttons  -->
        <button
          v-if="isChatOpen"
          type="button"
          class="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group cursor-pointer"
          @click="isChatOpen = !isChatOpen"
        >
          <svg
            class="w-5 h-5 stroke-gray-700 dark:stroke-zinc-200 transition-transform group-hover:-translate-x-0.5"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          v-if="!isChatOpen && this.user"
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200/50 transition-all duration-200 hover:bg-white hover:scale-110 hover:shadow-xl focus:outline-none dark:bg-zinc-800/90 dark:ring-zinc-600/50 dark:hover:bg-zinc-700 group cursor-pointer"
          @click="isChatOpen = !isChatOpen"
        >
          <svg
            class="w-5 h-5 stroke-gray-700 dark:stroke-zinc-200 transition-transform group-hover:translate-x-0.5"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
  <UserListModal
    title="Search a user"
    :isOpen="isCreatingNewChat"
    @close="isCreatingNewChat = false"
    @selectUser="handleChatChange"
  />
</template>
