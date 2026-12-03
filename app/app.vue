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
      content: computed(() => (isLight.value ? '#f7ddd3' : '#0a0709'))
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
