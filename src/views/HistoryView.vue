<template>
  <section class="hh-section">
    <header class="hh-header">
      <h1 class="hh-title">Ιστορικό</h1>
      <p class="hh-subtitle">
        Πρόσθεσε, διαχειρίσου ή/και αφαίρεσε τους δικαιούχους / εργαζόμενους της εταιρείας σου.
      </p>
    </header>

    <main class="hh-main">
      <h2 class="hh-welcome">
        Καλησπέρα <span class="hh-strong">George</span>, τι θα ήθελες να κάνεις σήμερα;
      </h2>

      <div class="hh-actions">
        <div class="hh-card hh-card--clickable" role="button" tabindex="0">
          <div class="hh-card-icon">
            <RiInfoCardLine class="hh-icon-64" />
          </div>
          <h3 class="hh-card-title">Ιστορικό Παραγγελιών</h3>
          <p class="hh-card-text">
            Δες όλες τις παραγγελίες καρτών και το status τους
          </p>
        </div>

        <RouterLink to="/history/topups" class="hh-card">
          <div class="hh-card-icon">
            <RiResetRightFill class="hh-icon-64" />
          </div>
          <h3 class="hh-card-title">Ιστορικό Φορτίσεων</h3>
          <p class="hh-card-text">
            Δες όλες τις φορτίσεις καρτών, κατέβασε reports ή επανέλαβε μαζικά φορτίσεις
          </p>
        </RouterLink>
      </div>

      <p class="hh-footer-text">
        Μπορείς να κατεβάσεις
        <a href="#" class="hh-link">εδώ</a>
        το template των αρχείων για να το συμπληρώσεις.
      </p>
    </main>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { RiInfoCardLine, RiResetRightFill } from '@remixicon/vue'
import '@/css/historyView.css'
</script>
