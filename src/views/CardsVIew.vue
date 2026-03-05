<template>
  <section class="ch-section">
    <header class="ch-header">
      <h1 class="ch-title">Ιστορικό</h1>
      <p class="ch-subtitle">
        Πρόσθεσε, διαχειρίσου ή/και αφαίρεσε τους δικαιούχους / εργαζόμενους της εταιρείας σου.
      </p>
    </header>

    <main class="ch-main">
      <h2 class="ch-welcome">
        Καλησπέρα <span class="ch-strong">George</span>, τι θα ήθελες να κάνεις σήμερα;
      </h2>

      <div class="ch-actions">
        <RouterLink
            :to="{ name: 'cards-upload' }"
            class="ch-card"
        >
          <div class="ch-card-icon">
            <RiBankCard2Line class="ch-icon-64" />
          </div>
          <h3 class="ch-card-title">Παραγγελία νέας κάρτας</h3>
          <p class="ch-card-text">
            Επίλεξε δικαιούχους από τη λίστα για την παραγγελία νέων καρτών.
          </p>
        </RouterLink>

        <RouterLink
            :to="{ name: 'cards-topups' }"
            class="ch-card"
        >
          <div class="ch-card-icon">
            <RiBankCard2Line class="ch-icon-64" />
          </div>
          <h3 class="ch-card-title">Φόρτιση καρτών</h3>
          <p class="ch-card-text">
            Φόρτισε τις ήδη υπάρχουσες κάρτες
          </p>
        </RouterLink>

        <RouterLink
            :to="{ name: 'cards-status' }"
            class="ch-card"
        >
          <div class="ch-card-icon">
            <RiInfoCardLine class="ch-icon-64" />
          </div>
          <h3 class="ch-card-title">Επισκόπηση καρτών</h3>
          <p class="ch-card-text">
            Δες τη συνολική εικόνα όλων των καρτών και της τρέχουσας κατάστασής τους
          </p>
        </RouterLink>
      </div>

      <p class="ch-footer-text">
        Μπορείς να κατεβάσεις
        <a href="#" class="ch-link">εδώ</a>
        το template των αρχείων για να το συμπληρώσεις.
      </p>
    </main>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { RiBankCard2Line, RiInfoCardLine } from '@remixicon/vue'
import '@/css/cardsView.css'
</script>
