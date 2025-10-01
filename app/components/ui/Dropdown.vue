<template>
  <div
    v-click-outside="handleBlur"
    class="relative"
    :class="{ '!mb-7': errorMessage }"
    @click="handleFocus"
  >
    <span
      class="select-none pointer-events-none transition-all absolute leading-none left-5 text-primary text-sm font-light"
      :class="isFocused || (multiple ? dropdownVal?.length : dropdownVal) ? 'top-3' : 'top-1/2 -translate-y-1/2'"
    >
      {{ label }}
    </span>
    <div
      :class="{ 'border-primary': isFocused }"
      class="dropdown w-full text-primary font-medium text-lg rounded-md px-5 pt-8 pb-2.5 leading-none transition-all outline-none border-[1.6px] border-[#F7F8F8] focus:border-primary h-[67px]"
      tabindex="0"
      @keydown.enter.prevent="handleFocus"
      @keydown.space.prevent="handleFocus"
      @keydown.esc="isFocused = false"
      @blur="handleBlur"
    >
      <template v-if="multiple">
        <div class="gap-2 flex">
          <span
            v-for="(val, idx) in dropdownVal"
            :key="idx"
            class="bg-gray-100 px-2 py-0.5 rounded text-xs"
          >
            {{ val }}
          </span>
        </div>
      </template>
      <template v-else>
        {{ dropdownVal }}
      </template>
      <icons-chevron class="size-5 absolute top-1/2 -translate-y-1/2 right-5" />
    </div>
    <transition name="fade-move">
      <div
        v-if="isFocused"
        class="absolute top-full left-0 bg-white shadow-lg w-full rounded-md z-10 overflow-auto max-h-52"
      >
        <ul>
          <li
            v-for="(i, idx) in items"
            :key="idx"
            class="font-medium cursor-pointer px-5 py-3 hover:bg-gray-50 transition-all select-none flex items-center gap-2"
            :class="{ 'bg-gray-100 text-primary': isSelected(i) }"
            @click.stop="setDropdownValue(i)"
          >
            <template v-if="multiple">
              <input
                type="checkbox"
                class="pointer-events-none"
                :checked="isSelected(i)"
              >
            </template>
            {{ i }}
          </li>
        </ul>
      </div>
    </transition>
    <span
      v-if="errorMessage"
      class="text-red-500 left-3 -bottom-5 text-xs absolute"
    >{{ errorMessage }}</span>
  </div>
</template>

<script setup lang="ts">
type Props = {
  label: string
  items: string[]
  multiple?: boolean
  errorMessage?: string | any
}
const { label, items, multiple = false, errorMessage = '' } = defineProps<Props>()

const dropdownVal = defineModel<string | string[] | null>('dropdownVal', { default: null })

const isFocused = ref(false)

function handleFocus() {
  isFocused.value = !isFocused.value
}
function handleBlur() {
  isFocused.value = false
}

function isSelected(val: string) {
  if (multiple) {
    const arr = Array.isArray(dropdownVal.value) ? dropdownVal.value : []
    return arr.includes(val)
  }
  return dropdownVal.value === val
}

function setDropdownValue(val: string) {
  if (multiple) {
    const arr = Array.isArray(dropdownVal.value) ? dropdownVal.value : []
    if (arr.includes(val)) {
      dropdownVal.value = arr.filter(i => i !== val)
    }
    else {
      dropdownVal.value = [...arr, val]
    }
  }
  else {
    dropdownVal.value = val
    isFocused.value = false
  }
}
</script>

<style scoped>
.error .dropdown{
  border-color: red;
}
</style>
