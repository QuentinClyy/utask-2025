<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      @click.self="closeModal"
    >
      <div
        class="relative w-full max-w-md max-h-[80vh] rounded-2xl border border-gray-200/70 bg-white shadow-xl dark:border-zinc-700/70 dark:bg-zinc-900"
        role="dialog"
        aria-labelledby="modal-title"
      >
        <!-- Close button -->
        <button
          type="button"
          class="absolute right-4 top-4 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 cursor-pointer"
          @click="closeModal"
        >
          <Close />
        </button>

        <!-- Modal content -->
        <div class="p-6">
          <h2 id="modal-title" class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {{ title }}
          </h2>

          <input
            v-model="searchTerm"
            placeholder="Search..."
            class="w-full mb-2 rounded-2xl bg-gradient-to-r dark:from-gray-700 dark:to-gray-700 px-5 py-2 text-sm font-semibold dark:text-white shadow-sm from-white to-zinc-100 text-gray-900"
            @input="search($event)"
          />

          <div class="space-y-2 overflow-y-auto overflow-x-hidden max-h-[70vh]">
            <div v-if="users.length === 0 && searchTerm !== ''" class="flex justify-center items-center">
              <span class="text-md text-gray-900 dark:text-white my-2"> No User </span>
            </div>
            <div v-else v-for="user in users" :key="user.id">
              <div
                @click="selectUser(user.id)"
                class="flex items-center p-3 gap-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-100/60 hover:shadow-sm transition dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700/60 cursor-pointer"
              >
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ user.username }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
import userModal from '@/components/modals/user-list/user-list.modal.js'
export default userModal
</script>
