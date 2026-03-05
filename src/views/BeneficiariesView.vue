<template>
  <section class="bn-section">
    <header class="bn-header">
      <h1 class="bn-title">Δικαιούχοι</h1>
      <p class="bn-subtitle">
        Πρόσθεσε, διαχείρισε ή/και αφαίρεσε τους δικαιούχους / εργαζόμενους της εταιρείας σου.
      </p>
    </header>

    <main class="bn-main">
      <h2 class="bn-welcome">
        Καλησπέρα <span class="bn-strong">{{data.user
        .firstName}}</span>, τι θα ήθελες να κάνεις σήμερα;
      </h2>

      <div class="bn-actions">
        <RouterLink :to="{ name: 'beneficiaries-upload' }" class="bn-card">
          <div class="bn-card-icon">
            <RiUserAddLine class="bn-icon-64" />
          </div>
          <h3 class="bn-card-title">Προσθήκη νέων δικαιούχων</h3>
          <p class="bn-card-text">Πρόσθεσε νέους δικαιούχους</p>
        </RouterLink>

        <RouterLink :to="{ name: 'beneficiaries-manage' }" class="bn-card">
          <div class="bn-card-icon">
            <RiUserSettingsLine class="bn-icon-64" />
          </div>
          <h3 class="bn-card-title">Προβολή & διαχείριση δικαιούχων</h3>
          <p class="bn-card-text">
            Δες τους δικαιούχους & επεξεργάσου τα στοιχεία ή τις παροχές τους
          </p>
        </RouterLink>
      </div>

      <p class="bn-footer-text">
        Μπορείς να κατεβάσεις
        <a href="#" class="bn-link">εδώ</a>
        το template των αρχείων για να το συμπληρώσεις.
      </p>
    </main>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { RiUserAddLine, RiUserSettingsLine } from '@remixicon/vue'
import '@/css/beneficiariesView.css'
import {reactive} from "vue";
import profile from '@/data/profileData.json'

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

const data = reactive(profile as ProfileData)

</script>
