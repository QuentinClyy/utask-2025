<template>
  <div
    v-if="isAddButton"
    class="min-w-60 relative rounded-xl bg-white/60 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <addComponent
      v-if="isCreatingNewCard"
      :withDesc="true"
      :withCardDetails="true"
      @submit="submitNewCard"
      @cancel="cancelNewCard"
    />

    <add-button class="w-full" :text="'Add a card'" @click="createNewCard" />
  </div>
  <div
    v-else
    class="min-w-60 relative rounded-xl border-2 p-3 shadow-sm"
    :class="{
      'border-green-500': card.priority === 1,
      'border-orange-400': card.priority === 2,
      'border-red-500': card.priority === 3,
      'border-gray-200/60': !card.priority,
    }"
  >
    <div class="flex items-center justify-between">
      <h2 class="text-md font-bold text-gray-900 dark:text-white">
        {{ card.title }}
      </h2>
      <delete-button @click="deleteCard" class="flex-shrink-0" />
    </div>
    <p class="mb-3 text-sm text-gray-500 dark:text-gray-300">
      {{ card.description }}
    </p>
    <div class="flex items-center justify-end space-x-2">
      <span class="relative flex justify-center items-center h-4 w-4">
        <span
          class="absolute inline-flex h-full w-full animate-pulse rounded-full"
          :class="{
            'bg-emerald-300/80 dark:bg-emerald-500/50': !isOverdue,
            'bg-rose-300/80 dark:bg-rose-500/50': isOverdue,
          }"
        ></span>
        <span
          class="relative inline-flex h-2 w-2 rounded-full"
          :class="{
            'bg-emerald-500/50 dark:bg-emerald-300/80': !isOverdue,
            'bg-rose-500/50 dark:bg-rose-300/80': isOverdue,
          }"
        ></span>
      </span>
      <p class="text-xs text-gray-500 dark:text-gray-300">
        {{ new Date(this.card.dueDate).toDateString() }}
      </p>
    </div>
  </div>
</template>

<script>
import card from '@/components/cards/card'
export default card
</script>
