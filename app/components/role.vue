<template>
  <dl class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line-light border border-line-light">
    <div
      v-for="role in roles"
      :key="role.name"
      class="bg-ink px-4 sm:px-5 py-4 sm:py-5 group"
    >
      <dt class="eyebrow text-cream/40 transition-colors duration-300 group-hover:text-accent">
        {{ role.name }}
      </dt>
      <dd class="mt-1.5 text-sm sm:text-base text-cream/90 break-words">
        {{ role.role }}
      </dd>
    </div>
  </dl>
</template>

<script setup>
const roles = [
  { name: 'Role', role: 'Full Stack Developer' },
  { name: 'Based in', role: 'Phnom Penh, Cambodia' },
  { name: 'Focus', role: 'Web & Mobile Development' },
  { name: 'Status', role: 'Open to Work' }
]
</script>
