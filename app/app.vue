<script setup>
import { computed } from 'vue'
import Header from './components/header.vue'
import Footer from './components/footer.vue'

const { isLight } = useTheme()

useHead({
  htmlAttrs: {
    class: computed(() => (isLight.value ? 'light' : ''))
  },
  meta: [
    {
      key: 'theme-color',
      name: 'theme-color',
      content: computed(() => (isLight.value ? '#faf3ef' : '#050505'))
    }
  ]
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <div class="flex-1">
      <NuxtPage />
    </div>
    <Footer />
  </div>
</template>
