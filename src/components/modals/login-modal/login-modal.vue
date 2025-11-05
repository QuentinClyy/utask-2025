<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-60 grid place-items-center bg-black/10 backdrop-blur-sm"
  >
    <div class="absolute inset-0 bg-black/50" @click="closeLogin"></div>

    <div
      class="relative z-10 w-[92%] max-w-md rounded-2xl border border-gray-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-label="Login"
    >
      <div
        class="flex items-center justify-between border-b border-gray-200/70 dark:border-zinc-800"
      >
        <h2 class="mt-2 font-semibold text-gray-900 dark:text-zinc-100">Login</h2>
        <button
          class="rounded-lg border border-gray-300/80 dark:border-zinc-700 px-1 py-1 text-sm hover:bg-gray-100/50 dark:hover:bg-zinc-800 cursor-pointer"
          @click="closeModal"
          :disabled="isSubmitting"
          aria-label="Close"
        >
          <close />
        </button>
      </div>

      <form class="pt-4 space-y-3" @submit.prevent="submitLogin">
        <label class="block">
          <span class="mb-1 block text-sm text-gray-700 dark:text-zinc-300">Username</span>
          <input
            v-model.trim="formData.username"
            autocomplete="username"
            placeholder="ex: SamuelCutter1995"
            class="w-full rounded-xl border border-gray-300/80 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-zinc-100"
            :disabled="isSubmitting"
          />
        </label>

        <p v-if="error" class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>

        <button
          type="submit"
          class="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 cursor-pointer"
          :disabled="isSubmitting"
        >
          {{ submitting ? 'Signing in_' : 'Sign in' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import loginModal from '@/components/modals/login-modal/login-modal'
export default loginModal
</script>
