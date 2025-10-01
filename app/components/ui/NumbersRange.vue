<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 relative">
    <div class="text-sm text-primary col-span-full mb-3 font-light">
      {{ label }}
    </div>
    <div class="relative">
      <input
        v-model="modelValue[0]"
        v-maska="'######'"
        type="text"
        :class="inputClass"
      >
      <span
        :class="placeholder"
      >
        от
      </span>
    </div>
    <div class="relative">
      <span
        :class="placeholder"
      >
        до
      </span>
      <input
        v-model="modelValue[1]"
        v-maska="'#####'"
        type="text"
        :class="inputClass"
      >
    </div>

    <span
      v-if="errorMessage"
      class="text-red-500 left-3 -bottom-5 text-xs absolute"
    >{{ errorMessage }}</span>
  </div>
</template>

<script setup lang="ts">
const { label, errorMessage } = defineProps<{
  label: string
  errorMessage?: string | any
}>()

const inputClass = 'w-full text-end text-primary font-medium text-lg rounded-md px-5 py-[22px] leading-none transition-all outline-none border-[1.6px] border-[#F7F8F8] focus:border-primary'
const placeholder = 'select-none pointer-events-none transition-all absolute leading-none left-5 top-1/2 -translate-y-1/2 text-primary text-sm font-light'
const modelValue = defineModel<[string, string]>({ default: ['', ''] })
</script>

<style scoped>
.error input{
  border-color: red;
}
</style>
