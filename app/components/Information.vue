<template>
  <dl class="grid grid-cols-2 gap-px bg-line border border-line">
    <div
      v-for="info in quickInfo"
      :key="info.title"
      class="bg-ink px-4 sm:px-5 py-4 group"
    >
      <dt class="eyebrow text-ink-soft transition-colors duration-300 group-hover:text-accent">
        {{ info.title }}
      </dt>
      <dd class="mt-1.5 text-sm text-cream break-words">
        {{ info.value }}
      </dd>
    </div>
  </dl>
</template>

<script setup>
const quickInfo = [
  { title: 'Response time', value: 'Within 12 hours' },
  { title: 'Timezone', value: 'ICT (UTC+7)' },
  { title: 'Languages', value: 'Khmer · English' },
  { title: 'Availability', value: 'Internship · Freelance' }
]
</script>
