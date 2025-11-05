<template>
  <header
    class="sticky top-0 z-50 bg-white/70 dark:bg-gray-500/20 dark:bg-zing-900/80 backdrop-blur"
  >
    <nav class="flex w-full justify-between p-4 sm:px-6">
      <div class="items-center gap-2 space-x-2">
        <span class="inline-block h-3 w-3 rounded-full bg-indigo-500"></span>
        <span class="font-semibold tracking-tight select-none text-gray-900 dark:text-zinc-100"
          >UTask</span
        >
      </div>
      <div class="inline-flex items-center space-x-4">
        <div v-if="user" class="inline-flex">
          <user class="w-5 h-5" />
          <span class="text-md text-zinc-900 dark:text-white cursor-default pl-1">
            {{ user.username }}
          </span>
        </div>
        <button
          class="rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer"
          @click="user ? onLogout() : openLogin()"
        >
          {{ user ? 'Logout' : 'Login' }}
        </button>
      </div>
    </nav>

    <teleport to="body">
      <LoginModal
        :isOpen="loginOpen"
        :submitting="isSubmitting"
        @close="closeLogin"
        @submit="onLoginSubmit"
      />
    </teleport>
  </header>
</template>

<script>
import navigation from './navigation.js'
export default navigation
</script>
