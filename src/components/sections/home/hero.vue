<script setup lang="ts">
import { onMounted } from 'vue';
import Button from '@/components/ui/Button.vue';
import initHeroAnimation from '@/lib/animation';
import { BRAND } from '@/helpers/constants.js';

const waHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("I'm interested in PureStream supply")}`;

onMounted(() => {
  initHeroAnimation('#hero-lottie');
});
</script>

<template>
  <div class="min-h-screen relative bg-[linear-gradient(to_bottom,rgb(235,240,255)_0%,rgb(252,253,255)_100%)]">
    <div class="absolute h-full w-full flex items-end justify-between pb-[28%] sm:pb-[17%]">
      <div class="w-[48%]">
        <img src="/images/water-flow.webp" alt="water" class="w-full" />
      </div>

      <div class="w-[18%]">
        <img src="/images/half-circle.webp" alt="water" class="w-full" />
      </div>
    </div>

    <div class="app-container relative z-20">
      <div class="py-8 sm:py-12 lg:py-20 space-y-6 md:space-y-8 lg:space-y-10 max-w-[900px] w-full mx-auto text-center">
        <h1 class="font-semibold text-[40px] sm:text-[52px] md:text-[72px] leading-[1.02] text-text-heading">
          <span class="block">PureStream</span>
          <span class="block text-primary-300">Purity You Can Trust</span>
        </h1>

        <p class="text-text-body text-base lg:text-xl mx-auto max-w-[780px]">
          Premium packaged drinking water engineered for gyms, fitness & wellness hubs, yoga studios, offices, events, and homes — delivering lab‑tested purity and hygienic packaging with a minimal environmental footprint.
        </p>

        <div class="flex items-center gap-3 justify-center">
          <Button variant="primary" href="#inquiry" data-animate="cta"> Request a Sample </Button>
          <Button variant="secondary" :href="waHref" target="_blank" rel="noopener"> Inquire via WhatsApp </Button> 
        </div>

        <div id="hero-lottie" class="w-full h-[360px] sm:h-[480px] md:h-[620px] relative overflow-hidden rounded-xl mt-6" aria-hidden="true" data-anim="lottie">
          <img src="/images/hero-water-animation-placeholder.webp" alt="Animated water" class="w-full h-full object-cover" />
        </div>
      </div> 

      <div class="w-full">
        <div id="hero-lottie" class="w-full h-[360px] sm:h-[480px] md:h-[620px] relative overflow-hidden rounded-xl mt-6" aria-hidden="true" data-anim="lottie">
          <img src="/images/hero-water-animation-placeholder.webp" alt="Animated water" class="w-full h-full object-cover" />
        </div>

        <div class="flex items-center flex-wrap gap-2 md:gap-4 py-4 px-[2%]">
          <p class="uppercase text-neutral-400 text-xs md:text-sm">Available for Gyms, Offices, Events</p>
        </div>
      </div> 
    </div>
  </div>
</template>
