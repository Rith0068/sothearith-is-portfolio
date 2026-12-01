<template>
  <main class="relative w-full overflow-x-hidden">
    <PageBackdrop />
    <div class="relative z-10">
      <HeroSection />
      <AboutSection />
      <ProcessSection />
      <WorkSection />
      <JourneySection />
      <ContactSection />
    </div>
  </main>
</template>

<script setup>
import PageBackdrop from '~/components/PageBackdrop.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ProcessSection from '~/components/sections/ProcessSection.vue'
import WorkSection from '~/components/sections/WorkSection.vue'
import JourneySection from '~/components/sections/JourneySection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'
</script>
