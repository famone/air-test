<template>
  <div class="bg-header py-3 sm:py-6">
    <div class="container px-4 md:px-0 mx-auto">
      <!--  -->
      <div class="flex justify-between items-center">
        <div class="flex gap-8 items-center">
          <img
            src="/img/logo.svg"
            alt="Логотип"
            class="h-10"
          >
          <div class="lg:flex gap-4 hidden">
            <nuxt-link
              v-for="(link, index) in subLinks"
              :key="index"
              :to="link.url"
              class="text-white hover:text-white/60 transition-all text-xs font-semibold"
            >
              {{ link.title }}
            </nuxt-link>
          </div>
        </div>
        <div class="flex gap-6 items-center justify-end">
          <icons-search />
          <a
            href="tel:+78552534520"
            class="text-sm font-semibold text-white hover:opacity-60 hidden lg:block"
          >+7 (8552) 53-45-20</a>
          <button class="bg-transparent py-2.5 px-4 text-white font-medium rounded-full text-sm border border-white/20 hover:opacity-60 hidden lg:block">
            Стать резидентом
          </button>
          <nuxt-link
            to="/"
            class="text-sm font-semibold text-white hover:opacity-60 flex gap-2 items-center"
          >
            <icons-arrow-right />
            Личный кабинет
          </nuxt-link>
          <button class="bg-transparent size-10 hidden lg:flex items-center justify-center text-white font-medium rounded-full text-sm border border-white/20 hover:opacity-60">
            RU
          </button>
          <button class="bg-transparent size-10 flex lg:hidden items-center justify-center text-white font-medium rounded-full text-sm border border-white/20 hover:opacity-60">
            <icons-burger class="size-3" />
          </button>
        </div>
      </div>

      <!--  -->
      <div class="hidden lg:flex justify-between items-center gap-6 mt-8">
        <nuxt-link
          v-for="(link, index) in links"
          :key="index"
          :to="link.url"
          class="text-white hover:text-white/60 transition-all text-xs font-semibold grow border-t border-white/20 pt-[14px]"
        >
          {{ link.title }}
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const links = [
  {
    title: 'О компании',
    url: '/',
  },
  {
    title: 'Резиденты',
    url: '/',
  },
  {
    title: 'Экосистема',
    url: '/',
  },
  {
    title: 'Пресс-центр',
    url: '/',
  },
  {
    title: 'Контакты',
    url: '/',
  },
]

const subLinks = [
  {
    title: 'КИП',
    url: '/',
  },
  {
    title: 'ДИП',
    url: '/',
  },
  {
    title: 'СКИП',
    url: '/',
  },
  {
    title: 'ТПТ',
    url: '/',
  },
]
</script>

<style scoped>

</style>
