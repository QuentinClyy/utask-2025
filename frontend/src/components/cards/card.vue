<template>
  <div
    v-if="isAddButton"
    class="min-w-70 relative rounded-xl bg-white/60 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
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
    class="min-w-70 relative rounded-xl border-2 p-3 bg-white/60 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md hover:bg-gray-50 focus:outline-none dark:hover:bg-zinc-700 cursor-pointer"
    :class="{
      'border-green-500': !isEditing && card.priority === 1,
      'border-orange-400': !isEditing && card.priority === 2,
      'border-red-500': !isEditing && card.priority === 3,
      'border-gray-200/60': isEditing,
    }"
  >
    <div class="flex items-center justify-between space-x-2">
      <EditableText
        :editText="card.title"
        :saving="saving"
        :propEditing="isEditing"
        :class="'font-bold text-md'"
        @cancel="toggleEditMode"
        @saveChanges="collectCardTitle"
      />
      <div class="flex items-center justify-between space-x-2">
        <edit-button v-if="!isEditing" @click.stop="toggleEditMode" />
        <delete-button @click="deleteCard" class="flex-shrink-0" />
      </div>
    </div>
    <EditableText
      :editText="card.description"
      :saving="saving"
      :propEditing="isEditing"
      :class="'text-sm mb-3'"
      @cancel="toggleEditMode"
      @saveChanges="collectCardDescription"
    />
    <div class="flex items-center justify-between space-x-2">
      <span
        v-if="!isEditing"
        class="inline-flex w-4 h-4 rounded-full"
        :class="{
          'border border-emerald-300/80 hover:bg-emerald-300/80': !card.isCompleted,
          'bg-emerald-300/80 hover:bg-transparent hover:border hover:border-emerald-300/80 ':
            card.isCompleted,
        }"
        @click="toggleCompleteCard"
      />
      <div v-if="!isEditing" class="flex items-center justify-end space-x-2">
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
          {{ convertToLocaleDate(cardDueDate) }}
        </p>
      </div>
      <div v-else class="space-x-2">
        <select
          v-model.number="editCardPriority"
          class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 px-1 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
        >
          <option :value="3">High (3)</option>
          <option :value="2">Medium (2)</option>
          <option :value="1">Low (1)</option>
        </select>
        <input
          v-model="editCardDueDate"
          type="date"
          class="rounded-xl border border-gray-300 dark:border-zinc-600 bg-white/60 dark:bg-zinc-700 pl-1 py-2 text-sm text-zinc-900 dark:text-white shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>

    <div v-if="isEditing" class="flex justify-end gap-2 mt-2">
      <button
        @click="toggleEditMode"
        class="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white cursor-pointer"
      >
        Cancel
      </button>
      <button
        @click="saveCard"
        class="bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 hover:shadow-md dark:from-white dark:to-zinc-200 dark:text-gray-900 dark:hover:from-zinc-100 dark:hover:to-zinc-300 cursor-pointer text-white px-3 py-1 text-xs rounded-lg disabled:opacity-50"
      >
        Update
      </button>
    </div>
  </div>
</template>

<script>
import card from '@/components/cards/card'
export default card
</script>
