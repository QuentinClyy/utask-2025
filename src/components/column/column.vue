<template>
  <div
    v-if="isAddButton"
    class="min-w-60 flex flex-col gap-3 relative rounded-xl shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <addComponent v-if="isCreatingNewColumn" @submit="submitNewColumn" @cancel="cancelNewColumn" />

    <add-button :text="'Add a column'" @click="createNewColumn" />
  </div>
  <div
    v-else
    class="flex flex-col gap-3 relative rounded-xl border border-gray-200/60 bg-white/60 p-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
  >
    <div class="flex items-center justify-between">
      <EditableText
        :edit-text="column.name"
        @saveChanges="saveChanges"
        :class="'text-lg font-bold px-2'"
      />
      <div class="flex flex-shrink-0 items-center gap-2">
        <delete-button @click="deleteColumn" />
      </div>
    </div>
    <card
      v-for="card in cardsOrdered"
      :key="card"
      :card="card"
      :isAddButton="false"
      @delete="deleteCard"
      @edit="editCard"
    />
    <card :isAddButton="true" @submit="submitNewCard" />
  </div>
</template>

<script>
import column from '@/components/column/column'
export default column
</script>
