<template>
  <section class="contact-page cp-section">
    <h1 class="cp-title">Επικοινωνία</h1>

    <div class="cp-card">
      <p class="cp-lead">
        Χρειάζεσαι βοήθεια ή έχεις ερωτήσεις; Επικοινώνησε μαζί μας με τον τρόπο που σε βολεύει.
      </p>

      <div class="cp-grid">
        <div class="cp-item">
          <span class="cp-item-label">Email υποστήριξης:</span>
          <a href="mailto:support@xxxxxx.gr" class="cp-link-primary">support@xxxxxx.gr</a>
        </div>
        <div class="cp-item">
          <span class="cp-item-label">Γραμμή εξυπηρέτησης:</span>
          <a href="tel:2100000000" class="cp-link-default">210 000 0000</a>
        </div>
        <div class="cp-item">
          <span class="cp-item-label">Ώρες λειτουργίας:</span>
          <span class="cp-item-value">Δευτέρα - Παρασκευή 10:00–18:00</span>
        </div>
      </div>

      <p class="cp-lead">
        Συμπλήρωσε την παρακάτω φόρμα και θα επικοινωνήσουμε μαζί σου.
      </p>

      <form @submit.prevent="submit" class="cp-form">
        <div class="cp-form-grid">
          <div class="cp-field">
            <label class="cp-label">Όνομα</label>
            <input
                v-model.trim="form.firstName"
                type="text"
                class="cp-input"
                placeholder="Γράψε το ονομά σου"
            />
          </div>
          <div class="cp-field">
            <label class="cp-label">Επώνυμο</label>
            <input
                v-model.trim="form.lastName"
                type="text"
                class="cp-input"
                placeholder="Γράψε το επώνυμο σου"
            />
          </div>
          <div class="cp-field">
            <label class="cp-label">Εταιρικό e-mail</label>
            <input
                v-model.trim="form.email"
                type="email"
                class="cp-input"
                placeholder="name@company.com"
            />
          </div>
          <div class="cp-field">
            <label class="cp-label">Εταιρεία</label>
            <input
                v-model.trim="form.company"
                type="text"
                class="cp-input"
                placeholder="Entersoft - Softone"
            />
          </div>
        </div>

        <div class="cp-field">
          <label class="cp-label">Γράψε το μήνυμά σου</label>
          <textarea
              v-model.trim="form.message"
              rows="6"
              class="cp-textarea"
              placeholder="Γράψε ένα μήνυμα"
          ></textarea>
        </div>

        <div v-if="errors.length" class="cp-errors">
          <ul class="cp-error-list">
            <li v-for="(e, i) in errors" :key="i">{{ e }}</li>
          </ul>
        </div>

        <div class="cp-actions">
          <Buttons variant="secondary" size="sm" :disabled="submitting" @click="clearForm">
            <template #icon-right>
            </template>
            Καθαρισμός
          </Buttons>
          <Buttons variant="primary" size="sm" :disabled="submitting">
            <template #icon-right>
              <RiArrowRightLine class="w-4 h-4" />
            </template>
            Αποστολή
          </Buttons>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import {reactive, ref} from 'vue'
import '@/css/contact.css'
import {RiArrowRightLine} from "@remixicon/vue";
import Buttons from "@/components/Buttons.vue";

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  message: ''
})

const errors = ref([])
const submitting = ref(false)

function validate() {
  const errs = []
  if (!form.firstName) errs.push('Το όνομα είναι υποχρεωτικό.')
  if (!form.lastName) errs.push('Το επώνυμο είναι υποχρεωτικό.')
  if (!form.email) errs.push('Το email είναι υποχρεωτικό.')
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.push('Το email δεν είναι έγκυρο.')
  if (!form.message) errs.push('Το μήνυμα είναι υποχρεωτικό.')
  errors.value = errs
  return errs.length === 0
}

function clearForm() {
  form.firstName = ''
  form.lastName = ''
  form.email = ''
  form.company = ''
  form.message = ''
  errors.value = []
}

async function submit() {
  if (!validate()) return
  submitting.value = true
  setTimeout(() => {
    alert('Το μήνυμα στάλθηκε με επιτυχία!')
    submitting.value = false
    clearForm()
  }, 600)
}
</script>
