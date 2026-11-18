<template>
  <main class="bg-black w-full text-white relative overflow-x-hidden min-h-screen">
    <!-- Shared Background (grid + ambient glow) -->
    <PageBackdrop />

    <!-- Main Content Container -->
    <div class="relative z-10 max-w-7xl mx-auto">
      <section class="pb-4 sm:pb-6 md:pb-8" id="home">
        <HeroSection />
      </section>

      <section class="py-6 sm:py-8 md:py-12" id="about">
        <AboutSection />
      </section>

      <section class="py-6 sm:py-8 md:py-12" id="process">
        <ProcessSection />
      </section>

      <section class="py-6 sm:py-8 md:py-12" id="work">
        <WorkSection />
      </section>

      <section class="py-6 sm:py-8 md:py-12" id="journey">
        <JourneySection />
      </section>

      <section class="py-6 sm:py-8 md:py-12" id="contact">
        <ContactSection />
      </section>
    </div>
  </main>
</template>

<script setup>
import PageBackdrop from '~/components/PageBackdrop.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ProcessSection from '~/components/sections/ProcessSection.vue'
import JourneySection from '~/components/sections/JourneySection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'
import WorkSection from '~/components/sections/WorkSection.vue'
</script>