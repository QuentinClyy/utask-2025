<template>
  <header class="sticky top-0 z-50 bg-white/80 dark:bg-zing-900/80 backdrop-blur">
    <nav class="w-full px-4 sm:px-6">
      <div class="flex h-14 items-center justifiy-end">
        <button
          class="inline-flex items-center gap-2 rounded-xl border border-gray-300/80 dark:border-zinc-700 px-3 py-1.5 text-sm font-medium hover:bg-gray-100/50 dark:hover:bg-zinc-800 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 text-gray-900 dark:text-zinc-100 cursor-pointer"
          @click="user ? onLogout() : openLogin()"
        >
          {{ user ? 'Logout' : 'Login' }}
        </button>
      </div>
    </nav>

    <LoginModal
      :isOpen="loginOpen"
      :submitting="isSubmitting"
      @close="closeLogin"
      @submit="onLoginSubmit"
    />
  </header>
</template>

<script>
import navigation from './navigation.js'
export default navigation
</script>
