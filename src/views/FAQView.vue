<template>
  <section class="faq-section">
    <header class="faq-header">
      <h1 class="faq-title">Συχνές ερωτήσεις</h1>
      <p class="faq-subtitle">
        Έχεις απορίες; Δες τις πιο συχνές ερωτήσεις για να βρεις εύκολα και γρήγορα αυτό που χρειάζεσαι.
      </p>
    </header>

    <div class="bg-white rounded-lg">
      <div class="faq-search-wrapper p-4">
        <label class="faq-sr-only" for="faq-search">Αναζήτηση</label>
        <div class=" w-full">
          <Input
              v-model="q"
              type="search"
              placeholder="Αναζήτηση"
              size="md"
          >
            <template #iconLeft>
              <svg class="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                <path
                    d="M21 21l-4.3-4.3m1.3-5.2a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                />
              </svg>
            </template>
          </Input>
        </div>


      </div>

      <div class="faq-box m-4">
        <div v-for="(item, idx) in filteredFaqs" :key="item.id" class="faq-item">
          <button
              class="faq-question"
              @click="toggle(idx)"
              :aria-expanded="isOpen(idx)"
          >
            <span class="faq-question-text">{{ idx + 1 }}. {{ item.question }}</span>

            <RiArrowDownSLine
                class="faq-arrow"
                :class="isOpen(idx) ? 'faq-rotate' : ''"
            />
          </button>

          <transition name="faq">
            <div v-show="isOpen(idx)" class="faq-answer">
              <p v-for="(p, i) in ensureArray(item.answer)" :key="i" class="faq-answer-text">
                {{ p }}
              </p>
            </div>
          </transition>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import '@/css/faq.css'
import {ref, computed} from 'vue'
import {RiArrowDownSLine} from '@remixicon/vue'
import faqs from '@/data/faq.json'
import Input from '@/components/Input.vue'

const q = ref('')
const filteredFaqs = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) return faqs
  return faqs.filter(f =>
      (f.question + ' ' + (Array.isArray(f.answer) ? f.answer.join(' ') : f.answer))
          .toLowerCase()
          .includes(term)
  )
})

const openSet = ref(new Set())
const toggle = (idx) => {
  const s = new Set(openSet.value)
  s.has(idx) ? s.delete(idx) : s.add(idx)
  openSet.value = s
}
const isOpen = (idx) => openSet.value.has(idx)
const ensureArray = (val) => Array.isArray(val) ? val : [val]
</script>
