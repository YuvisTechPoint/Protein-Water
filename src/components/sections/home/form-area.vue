<script setup lang="ts">
import { ref } from 'vue';
import Button from '@/components/ui/Button.vue';

const name = ref('');
const company = ref('');
const businessType = ref('');
const email = ref('');
const phone = ref('');
const message = ref('');

import { BRAND } from '@/helpers/constants.js';

const submit = () => {
  const subject = encodeURIComponent('PureStream - Inquiry');
  const body = encodeURIComponent(`Name: ${name.value}\nCompany: ${company.value}\nType: ${businessType.value}\nEmail: ${email.value}\nPhone: ${phone.value}\nMessage: ${message.value}`);
  window.open(`mailto:${BRAND.email}?subject=${subject}&body=${body}`, '_blank');
};

const sendWhatsApp = () => {
  const text = encodeURIComponent(`Hello, I'm interested in PureStream. Name: ${name.value || '—'}. Company: ${company.value || '—'}. Message: ${message.value || '—'}`);
  window.open(`https://wa.me/${BRAND.whatsapp}?text=${text}`, '_blank');
};
</script>

<template>
  <div id="inquiry" class="w-full bg-neutral-900">
    <div class="app-container py-15 md:py-20 lg:py-[105px] space-y-6 lg:space-y-10">
      <div class="w-full space-y-5">
        <h3 class="text-white font-semibold text-[25px] md:text-[35px] lg:text-[48px] leading-[1.2] text-center">
          Request a Sample or Connect with our B2B team
        </h3>
        <div class="text-lg sm:text-xl md:text-2xl text-center text-white max-w-[760px] mx-auto">
          Fill the quick form below and we'll reach out within 24–48 hours. Prefer WhatsApp? Use the button to start a chat.
        </div>
      </div>

      <div class="max-w-[720px] w-full mx-auto space-y-6">
        <form @submit.prevent="submit" class="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <input v-model="name" aria-label="Name" placeholder="Full name" class="rounded-md p-3" />
          <input v-model="company" aria-label="Company or Gym name" placeholder="Company / Gym / Studio" class="rounded-md p-3" />
          <input v-model="email" type="email" aria-label="Email" placeholder="Email address" class="rounded-md p-3" />
          <input v-model="phone" aria-label="Phone or WhatsApp" placeholder="Phone / WhatsApp" class="rounded-md p-3" />
          <select v-model="businessType" class="rounded-md p-3">
            <option value="">Business type</option>
            <option>Gym / Fitness</option>
            <option>Yoga / Wellness</option>
            <option>Office / Corporate</option>
            <option>Events / Retail</option>
            <option>Household</option>
          </select>
          <div></div>
          <textarea v-model="message" rows="4" placeholder="Tell us about your needs (optional)" class="col-span-1 md:col-span-2 rounded-md p-3"></textarea>

          <div class="col-span-1 md:col-span-2 flex items-center gap-3">
            <Button variant="primary" type="submit">Send Inquiry</Button>
            <Button variant="secondary" @click.prevent="sendWhatsApp">Start WhatsApp Chat</Button>
            <div class="text-sm text-neutral-400">By submitting you agree to our <a href="#" class="text-secondary-400 hover:underline">Privacy Policy</a>.</div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template> 
