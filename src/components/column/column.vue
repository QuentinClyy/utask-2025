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
    class="flex flex-col gap-3 relative rounded-xl border border-gray-200/60 bg-white/60 p-3 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-50 focus:outline-none dark:hover:bg-zinc-700 cursor-pointer"
  >
    <div class="flex items-center justify-between">
      <EditableText
        :edit-text="column.name"
        @saveChanges="saveChanges"
        :class="'text-lg font-bold px-2'"
      />
      <div class="flex flex-shrink-0 items-center gap-2">
        <toggle-button :toggled="ordered" @update:toggled="ordered = !ordered" />
        <deleteButton @click="deleteColumn" />
      </div>
    </div>
    <draggableComponent
      :list="cardsOrdered"
      :group="dragOptions.group"
      :animation="dragOptions.animation"
      item-key="id"
      @change="onMoveCallBack"
      class="space-y-1"
    >
      <template #item="{ element }">
        <card
          :key="element.id"
          :card="element"
          :isAddButton="false"
          @delete="deleteCard"
          @edit="editCard"
        />
      </template>
    </draggableComponent>
    <card :isAddButton="true" @submit="submitNewCard" />
  </div>
</template>

<script>
import column from '@/components/column/column'
export default column
</script>
