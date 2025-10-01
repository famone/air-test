<template>
  <button class="bg-primary py-4 px-10 text-white font-medium rounded-full text-sm hover:bg-primary/80">
    <UiLoader
      v-if="loading"
      class="inline-flex"
    />
    {{ title }}
  </button>
</template>

<script setup lang="ts">
const { title, loading = false } = defineProps<{
  title: string
  loading?: boolean
}>()
</script>

<style scoped>

</style>
