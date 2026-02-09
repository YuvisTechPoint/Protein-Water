<script setup lang="ts">
import Button from '@/components/ui/Button.vue';
import CardDetails from '@/components/ui/card/CardDetails.vue';
import SectionTitle from '@/components/ui/SectionTitle.vue';
</script>

<template>
  <div class="app-container">
    <div class="max-w-[702px] mx-auto w-full">
      <div class="max-w-[234px] w-full mx-auto">
        <div class="w-full ml-8">
          <img src="/logos/workflow-logo.svg" alt="logo" class="w-full" />
        </div>
      </div>
      <div class="w-full space-y-3">
        <SectionTitle>
          <span class="text-center inline-block w-full"> Quality & <span class="text-primary-400">Certifications</span> </span>
        </SectionTitle>
        <CardDetails>
          <span class="w-full text-center inline-block"> Our water is lab-tested at every stage (RO, UV, Ozone) and carries industry standard certifications to ensure safety, purity, and hygiene. </span>
        </CardDetails> 
      </div>
      <div class="flex flex-col items-center gap-4 pt-6">
        <div class="flex gap-3">
          <Button variant="tertiary" href="#certificates">View Certificates</Button>
          <Button variant="primary" href="#inquiry">Request Lab Report</Button>
        </div>
        <div class="text-neutral-500 text-sm">Lab reports and third-party test results are available on request for our B2B partners.</div>
      </div> 
    </div>
  </div>
</template>
