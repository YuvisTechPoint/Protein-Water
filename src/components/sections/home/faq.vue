<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Button from '@/components/ui/Button.vue';
import CardDetails from '@/components/ui/card/CardDetails.vue';
import SectionTitle from '@/components/ui/SectionTitle.vue';
import WhiteButtonBg from '@/components/ui/white-button-bg.vue';

const defaultValue = 'item-1';

const accordionItems = [
  {
    value: 'item-1',
    title: 'What purification steps does PureStream use?',
    content: 'Our pipeline follows: Source → Reverse Osmosis (RO) → Ultraviolet (UV) disinfection → Ozone treatment → Hygienic packaging. Each step is monitored and validated with third-party lab testing.',
  },
  {
    value: 'item-2',
    title: 'Are your products certified?',
    content: 'Yes. We follow industry standards and work with accredited labs for regular testing. Certificates and lab reports are available upon request for our B2B partners.',
  },
  {
    value: 'item-3',
    title: 'Can I request a sample?',
    content: 'Absolutely. Use the "Request a Sample" button in the hero or the inquiry form to request one. We prioritize sample requests for gyms, studios, and retail partners.',
  },
  {
    value: 'item-4',
    title: 'Do you supply businesses and events?',
    content: 'Yes. We supply gyms, fitness centres, offices, event organisers and retail. Fill the B2B inquiry form and our supply team will follow up with MOQs, delivery timelines and hygiene guarantees.',
  },
  {
    value: 'item-5',
    title: 'Do you offer subscriptions?',
    content: 'This demo is built for future readiness; subscription and automated delivery capabilities are part of our roadmap. Contact us to discuss pilot subscription programs.',
  },
  {
    value: 'item-6',
    title: 'How is water packaged and delivered?',
    content: 'We use tamper-evident, hygienic packaging with careful handling procedures. For bulk supply (20L jars) we offer safe dispensing solutions and logistics support for offices and gyms.',
  },
  {
    value: 'item-7',
    title: 'How can I place an urgent order?',
    content: 'Use the WhatsApp enquiry button in the form or reach out via the B2B contact form — mention "urgent" and your location for fastest response.',
  },
];
</script>

<template>
  <div class="app-container">
    <div class="max-w-[665px] w-full mx-auto space-y-6 md:space-y-8 lg:space-y-14">
      <div class="w-full">
        <div class="text-center pb-2 md:pb-4">
          <WhiteButtonBg>
            <Button variant="quaternary" class="!px-8 !py-2"> FAQ </Button>
          </WhiteButtonBg>
        </div>

        <div class="w-full space-y-4">
          <SectionTitle>
            <span class="text-center inline-block w-full">
              Got Questions? <br />
              We’ve Got <span class="text-primary-300">Answers</span>
            </span>
          </SectionTitle>
          <CardDetails>
            <span class="text-center inline-block w-full"> Learn how Protein Water turns your productivity into clean water, what features you get, and how to do even more. </span>
          </CardDetails>
        </div>
      </div>

      <div class="w-full">
        <Accordion type="single" class="w-full" collapsible :default-value="defaultValue">
          <AccordionItem class="bg-white px-4 mb-2 rounded-[8px] overflow-hidden" v-for="item in accordionItems" :key="item.value" :value="item.value">
            <AccordionTrigger>{{ item.title }}</AccordionTrigger>
            <AccordionContent>
              <div v-html="item.content"></div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  </div>
</template>
