<template>
  <div class="py-24 text-center">
    <UiButton
      title="Стать резидентом"
      @click="showModal = !showModal"
    />
    <transition name="fade-move">
      <teleport to="body">
        <RequestModal
          v-if="showModal"
          @close="showModal = false"
        />
      </teleport>
    </transition>
  </div>
</template>

<script setup lang="ts">
const showModal = ref(false)

onMounted(() => {
  document.addEventListener('keyup', function (e) {
    if (e.key === 'Escape' && showModal.value === true) {
      showModal.value = false
    }
  })
})
</script>

<style scoped>

</style>
