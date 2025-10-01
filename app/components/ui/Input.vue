<template>
  <div
    class="relative select-none"
    :class="{ '!mb-7': errorMessage }"
  >
    <span
      class="select-none pointer-events-none transition-all absolute leading-none left-5 text-primary text-sm font-light"
      :class="isFocused || inputVal ? 'top-3' : 'top-1/2 -translate-y-1/2'"
    >
      {{ label }}
    </span>
    <input
      v-model="inputVal"
      :type="type"
      class="w-full text-primary font-medium text-lg rounded-md px-5 pt-8 pb-2.5 leading-none transition-all outline-none border-[1.6px] border-[#F7F8F8] focus:border-primary"
      :class="{ 'text-black/60': disabled }"
      :disabled="disabled"
      @focus="handleFocus"
      @blur="handleBlur"
    >
    <span
      v-if="errorMessage"
      class="text-red-500 left-3 -bottom-5 text-xs absolute"
    >{{ errorMessage }}</span>
  </div>
</template>

<script setup lang="ts">
type Props = {
  label: string
  type?: string
  disabled?: boolean
  errorMessage?: string | any
}
const { label, type = 'text', errorMessage = '', disabled = false } = defineProps<Props>()
const inputVal = defineModel<string>('inputVal')

const isFocused = ref(false)

function handleFocus() {
  isFocused.value = true
}
function handleBlur() {
  isFocused.value = false
}
</script>

<style scoped>
.error input{
  border-color: red;
}
</style>
