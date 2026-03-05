<template>
  <section class="mc-section">
    <div class="mc-notice">
      <div class="mc-notice-text">
        <RiErrorWarningLine class="mc-icon-20 mc-icon-amber" />
        <span class="mc-notice-strong">Προσοχή! Δεν είσαι συνδεδεμένος</span>
      </div>

      <Buttons
          variant="secondary"
          size="sm"
          class="mc-btn-outline-primary"
          @click="onClick"
      >
        Συνδέσου με κωδικούς EUROBANK
        <template #icon-right>
          <RiArrowRightLine class="mc-icon-16" />
        </template>
      </Buttons>

    </div>

    <div class="mc-heading-row">
      <h1 class="mc-title">
        Καλημέρα {{ data.user.firstName }}, καλώς ήρθες<br />
        στο Meal Card app
      </h1>

      <Buttons
          variant="primary"
          size="md"
          to="/beneficiaries/upload"
          class="mc-cta-desktop"
      >
        <template #icon-left>
          <RiAddLine class="mc-icon-16" />
        </template>
        Ξεκίνα προσθέτοντας Δικαιούχους
      </Buttons>

    </div>

    <div class="mc-panel">
      <div class="mc-panel-toolbar">
        <div class="mc-select-wrap">
          <select v-model="period" class="mc-select">
            <option value="" disabled>Επίλεξε Χρονική Περίοδο</option>
            <option value="month">Τρέχων μήνας</option>
            <option value="quarter">Τρέχον τρίμηνο</option>
            <option value="year">Τρέχον έτος</option>
            <option value="last-month">Προηγούμενος μήνας</option>
          </select>
          <RiArrowDownSLine class="mc-select-icon" />
        </div>
      </div>

      <div class="mc-kpi-grid">
        <div class="mc-kpi">
          <div class="mc-kpi-label">
            <RiBankCard2Line class="mc-icon-16" />
            Πλήθος καρτών / περίοδο
          </div>
          <div class="mc-kpi-value">{{ kpis.cardsCount }}</div>
          <div class="mc-kpi-sub">Στατιστικά αριθμού καρτών %</div>
        </div>

        <div class="mc-kpi">
          <div class="mc-kpi-label">
            <RiHandCoinLine class="mc-icon-16" />
            Αξία φορτίσεων / περίοδο
          </div>
          <div class="mc-kpi-value">{{ kpis.topupsValue }}€</div>
          <div class="mc-kpi-sub">Στατιστικά αξίας φορτίσεων καρτών %</div>
        </div>

        <div class="mc-kpi">
          <div class="mc-kpi-label">
            <RiBankCardLine class="mc-icon-16" />
            Νέες κάρτες που εκδόθηκαν / περίοδο
          </div>
          <div class="mc-kpi-value">{{ kpis.newCards }}</div>
          <div class="mc-kpi-sub">Στατιστικά νέων καρτών για την περίοδο %</div>
        </div>
      </div>
    </div>

    <RouterLink to="/beneficiaries/upload" class="mc-cta-mobile">
      <RiAddLine class="mc-icon-16" />
      Ξεκίνα προσθέτοντας Δικαιούχους
    </RouterLink>

    <transition name="fade">
      <div
          v-if="showBankModal"
          class="mc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          @click.self="closeBank"
          @keydown.esc="closeBank"
      >
        <div class="mc-modal">
          <header class="mc-modal-header">
            <h2 class="mc-modal-title">Σύνδεση Eurobank</h2>
            <button class="mc-icon-btn" @click="closeBank" aria-label="Κλείσιμο">
              <RiCloseLine class="mc-icon-20" />
            </button>
          </header>

          <div class="mc-modal-body">
            <div v-if="iframeBlocked" class="mc-fallback">
              <p>Η σελίδα δεν επιτρέπει εμφάνιση σε iframe.</p>
              <a :href="bankUrl" target="_blank" rel="noopener" class="mc-btn mc-btn-primary">
                Άνοιγμα σε νέα καρτέλα
              </a>
            </div>

            <iframe
                v-else
                class="mc-iframe"
                :src="bankUrl"
                ref="bankFrame"
                @load="onIframeLoad"
            ></iframe>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  RiErrorWarningLine,
  RiArrowRightLine,
  RiAddLine,
  RiArrowDownSLine,
  RiBankCard2Line,
  RiHandCoinLine,
  RiBankCardLine,
  RiCloseLine
} from '@remixicon/vue'
import '@/css/homeView.css'
import profile from '@/data/profileData.json'
import Buttons from "@/components/Buttons.vue";

type ProfileData = {
  user: {
    firstName: string
    lastName: string
    role: string
    username: string
    email: string
    mobile: string
    afm: string
    adt: string
    accessLevel: string
    passwordMasked: string
  }
  company: {
    employees: number
    availableBalance: number
    termsUrl: string
  }
}

const period = ref<string>('')
const data = reactive(profile as ProfileData)

const kpis = reactive({
  cardsCount: '0000',
  topupsValue: '0.000.000',
  newCards: '0000'
})

const bankUrl = 'https://ebanking.eurobank.gr/#/login'
const showBankModal = ref(false)
const iframeBlocked = ref(false)
const bankFrame = ref<HTMLIFrameElement | null>(null)
let iframeLoadedOnce = false

const onClick = () => {
  iframeBlocked.value = false
  iframeLoadedOnce = false
  showBankModal.value = true

  setTimeout(() => {
    if (!iframeLoadedOnce) iframeBlocked.value = true
  }, 1200)
}

const closeBank = () => {
  showBankModal.value = false
}

const onIframeLoad = () => {
  iframeLoadedOnce = true
}
</script>
