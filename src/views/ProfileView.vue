<template>
  <div class="up-wrap">
    <div class="up-topbar">
      <Buttons variant="secondary" size="sm" to="/">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4"/>
        </template>
        Επιστροφή
      </Buttons>
    </div>

    <section class="up-card up-card--max">
      <div class="up-header">
        <div>
          <h1 class="up-title">Το προφίλ μου</h1>
        </div>

        <div class="up-user">
          <div class="up-user-text">
            <div class="up-user-name">{{ fullName }}</div>
            <div class="up-user-role">{{ data.user.role }}</div>
          </div>
          <div class="up-avatar">{{ initials }}</div>
        </div>
      </div>

      <p class="up-lead">
        Δες, ενημέρωσε ή/και έλεγξε τα στοιχεία και τις ρυθμίσεις πρόσβασης στο λογαριασμό σου
      </p>
      <div class="bnd-card">
        <div class="up-block-head">
          <h2 class="up-h2">Προσωπικά Στοιχεία</h2>
          <button
              type="button"
              class="bnd-icon-btn"
              @click="onToggleEdit"
              :aria-pressed="isEditing"
          >
            <RiEditLine class="up-icon-18"/>
          </button>
        </div>

        <div class="up-grid">
          <div class="up-field">
            <label class="up-label">Όνομα</label>
            <input
                class="up-input"
                :class="[
                  !isEditing ? 'up-input--ro' : '',
                  validationErrors.firstName ? 'up-input--error' : ''
                ]"
                v-model="data.user.firstName"
                :readonly="!isEditing"
            />
            <span v-if="validationErrors.firstName" class="up-error">
              {{ validationErrors.firstName }}
            </span>
          </div>
          <div class="up-field">
            <label class="up-label">Επίθετο</label>
            <input 
                class="up-input" 
                :class="!isEditing ? 'up-input--ro' : ''"
                v-model="data.user.lastName" 
                :readonly="!isEditing"
            />
          </div>
          <div class="up-field">
            <label class="up-label">ΑΦΜ</label>
            <input 
                class="up-input up-input--ro" 
                v-model="data.user.afm" 
                readonly
            />
          </div>
          <div class="up-field">
            <label class="up-label">ΑΔΤ</label>
            <input 
                class="up-input up-input--ro" 
                v-model="data.user.adt" 
                readonly
            />
          </div>
          <div class="up-field">
            <label class="up-label">Εταιρικό email</label>
            <input 
                class="up-input"
                :class="[
                  !isEditing ? 'up-input--ro' : '',
                  validationErrors.email ? 'up-input--error' : ''
                ]"
                v-model="data.user.email" 
                :readonly="!isEditing"
            />
            <span v-if="validationErrors.email" class="up-error">
              {{ validationErrors.email }}
            </span>
          </div>
          <div class="up-field">
            <label class="up-label">Κινητό επικοινωνίας</label>
            <input 
                class="up-input"
                :class="[
                  !isEditing ? 'up-input--ro' : '',
                  validationErrors.mobile ? 'up-input--error' : ''
                ]"
                v-model="data.user.mobile" 
                :readonly="!isEditing"
            />
            <span v-if="validationErrors.mobile" class="up-error">
              {{ validationErrors.mobile }}
            </span>
          </div>
        </div>

        <div v-if="isEditing" class="up-save-section">
          <div class="up-save-info">
            <span v-if="hasChanges" class="up-changes-indicator">
              ● Υπάρχουν μη αποθηκευμένες αλλαγές
            </span>
          </div>
          <button
              type="button"
              class="up-save-btn"
              :class="{
                'up-save-btn--disabled': !canSave,
                'up-save-btn--loading': isSaving
              }"
              :disabled="!canSave"
              @click="saveProfile"
          >
            <RiLoader4Line v-if="isSaving" class="up-icon-spin w-5 h-5" />
            <RiSaveLine v-else class="w-5 h-5" />
            {{ isSaving ? 'Αποθήκευση...' : 'Αποθήκευση Αλλαγών' }}
          </button>
        </div>
      </div>
      <div class="up-section bnd-card">
        <div class="up-block-head">
          <h2 class="up-h2">Στοιχεία Λογαριασμού</h2>
          <button
              type="button"
              class="bnd-icon-btn"
              @click="onToggleEdit"
              :aria-pressed="isEditing"
          >
            <RiEditLine class="up-icon-18"/>
          </button>
        </div>

        <div class="up-grid up-grid--gap-lg">
          <div class="up-field">
            <label class="up-label">User name</label>
            <input type="text" class="up-input up-input--ro" :value="data.user.username" readonly/>
          </div>

          <div class="up-password">
            <label class="up-label">Password</label>
            <div class="up-input-wrap">
              <input
                  type="password"
                  class="up-input up-input--ro"
                  :value="data.user.passwordMasked"
                  readonly
                  aria-label="Κωδικός (masked)"
              />
              <RiEyeLine class="up-icon-16 up-eye" aria-hidden="true"/>
            </div>
          </div>


          <div class="up-field">
            <label class="up-label">Θέση/Επίπεδο πρόσβασης</label>
            <input type="text" class="up-input up-input--ro" :value="data.user.accessLevel" readonly/>
          </div>
        </div>
      </div>

      <div class="up-section bnd-card">
        <h2 class="up-h2">Πληροφορίες Επιχείρησης</h2>

        <div class="up-grid up-grid--gap-lg">
          <div class="up-field">
            <label class="up-label">Αριθμός υπαλλήλων επιχείρησης</label>
            <input type="text" class="up-input up-input--ro" :value="employeesLabel" readonly/>
          </div>

          <div class="up-field">
            <label class="up-label">Διαθέσιμο υπόλοιπο για φόρτιση καρτών</label>
            <input type="text" class="up-input up-input--ro" :value="balanceLabel" readonly/>
          </div>
        </div>

        <p class="up-note">
          Όροι ορθής λειτουργίας κάρτας
          <a :href="data.company.termsUrl" target="_blank" rel="noopener noreferrer" class="up-link">URL</a>
          – Επικόλλησε το URL στο email του δικαιούχου για την παραλαβή κάρτας του
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref, watch, onMounted } from 'vue'
import { RiArrowGoBackLine, RiEditLine, RiEyeLine, RiSaveLine, RiLoader4Line } from '@remixicon/vue'
import '@/css/profile.css'
import profile from '@/data/profileData.json'
import Buttons from "@/components/Buttons.vue"
import { useUIStore } from '@/stores/ui'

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

const uiStore = useUIStore()
const data = reactive(profile as ProfileData)

const originalData = ref<string>('')
const isEditing = ref(false)
const isSaving = ref(false)
const isLoading = ref(true)
const validationErrors = ref<Record<string, string>>({})

async function loadProfile() {
  isLoading.value = true
  try {
    const response = await fetch('http://localhost:5000/api/profile/current-user-id')
    
    if (!response.ok) {
      throw new Error('Failed to load profile')
    }
    
    const profileData = await response.json()
    
    data.user.firstName = profileData.firstName || data.user.firstName
    data.user.lastName = profileData.lastName || data.user.lastName
    data.user.email = profileData.email || data.user.email
    data.user.mobile = profileData.mobile || data.user.mobile
    data.user.afm = profileData.afm || data.user.afm
    data.user.adt = profileData.adt || data.user.adt
    
    originalData.value = JSON.stringify(data)
    
  } catch (error) {
    console.error('Error loading profile:', error)
    uiStore.showError('Αποτυχία φόρτωσης προφίλ. Χρήση προεπιλεγμένων δεδομένων.')
    originalData.value = JSON.stringify(data)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadProfile()
})

const hasChanges = computed(() => {
  if (!isEditing.value) return false
  return JSON.stringify(data) !== originalData.value
})

const isFormValid = computed(() => {
  return Object.keys(validationErrors.value).length === 0 &&
         data.user.firstName.trim() !== '' &&
         data.user.email.trim() !== '' &&
         data.user.mobile.trim() !== ''
})

const canSave = computed(() => {
  return isEditing.value && hasChanges.value && isFormValid.value && !isSaving.value
})

watch(() => data.user.firstName, (newVal) => {
  if (isEditing.value) {
    if (!newVal || newVal.trim() === '') {
      validationErrors.value.firstName = 'Το όνομα είναι υποχρεωτικό'
    } else if (newVal.length < 2) {
      validationErrors.value.firstName = 'Το όνομα πρέπει να έχει τουλάχιστον 2 χαρακτήρες'
    } else {
      delete validationErrors.value.firstName
    }
  }
})

watch(() => data.user.email, (newVal) => {
  if (isEditing.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!newVal || newVal.trim() === '') {
      validationErrors.value.email = 'Το email είναι υποχρεωτικό'
    } else if (!emailRegex.test(newVal)) {
      validationErrors.value.email = 'Μη έγκυρη διεύθυνση email'
    } else {
      delete validationErrors.value.email
    }
  }
})

watch(() => data.user.mobile, (newVal) => {
  if (isEditing.value) {
    const phoneRegex = /^[0-9]{10}$/
    if (!newVal || newVal.trim() === '') {
      validationErrors.value.mobile = 'Το κινητό είναι υποχρεωτικό'
    } else if (!phoneRegex.test(newVal.replace(/\s/g, ''))) {
      validationErrors.value.mobile = 'Το κινητό πρέπει να έχει 10 ψηφία'
    } else {
      delete validationErrors.value.mobile
    }
  }
})

const onToggleEdit = () => {
  if (isEditing.value && hasChanges.value) {
    const confirmDiscard = confirm('Έχετε μη αποθηκευμένες αλλαγές. Θέλετε να τις απορρίψετε;')
    if (!confirmDiscard) return
    
    loadProfile()
    validationErrors.value = {}
  }
  isEditing.value = !isEditing.value
}

const saveProfile = async () => {
  if (!canSave.value) return

  isSaving.value = true
  
  try {
    if (!isFormValid.value) {
      throw new Error('Παρακαλώ διορθώστε τα σφάλματα στη φόρμα')
    }

    const response = await fetch('http://localhost:5000/api/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: 'current-user-id',
        firstName: data.user.firstName,
        lastName: data.user.lastName,
        email: data.user.email,
        mobile: data.user.mobile,
        afm: data.user.afm,
        adt: data.user.adt
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Αποτυχία αποθήκευσης' }))
      throw new Error(errorData.message || 'Σφάλμα κατά την αποθήκευση του προφίλ')
    }

    await response.json()

    await logProfileUpdateAction()

    originalData.value = JSON.stringify(data)

    uiStore.showSuccess('Το προφίλ σας ενημερώθηκε επιτυχώς!')

    isEditing.value = false
    validationErrors.value = {}

  } catch (error) {
    console.error('Error saving profile:', error)
    uiStore.showError(error instanceof Error ? error.message : 'Σφάλμα κατά την αποθήκευση')
  } finally {
    isSaving.value = false
  }
}

// Log profile update action to Redis
const logProfileUpdateAction = async () => {
  try {
    await fetch('http://localhost:5000/api/useractions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: 'current-user-id', // Replace with actual user ID
        actionType: 3, // Update
        entityType: 1, // User
        entityId: 'current-user-id',
        description: `Ενημέρωση προφίλ: ${data.user.firstName} ${data.user.lastName}`,
        metadata: {
          firstName: data.user.firstName,
          lastName: data.user.lastName,
          email: data.user.email,
          mobile: data.user.mobile,
          timestamp: new Date().toISOString()
        }
      })
    })
  } catch (error) {
    console.error('Failed to log action to Redis:', error)
  }
}

const fullName = computed(() => `${data.user.firstName} ${data.user.lastName}`.trim())
const initials = computed(() => {
  const f = data.user.firstName?.[0] ?? ''
  const l = data.user.lastName?.[0] ?? ''
  return `${f}${l}`.toUpperCase()
})
const employeesLabel = computed(() => `${data.company.employees} άτομα`)
const balanceLabel = computed(() => `${data.company.availableBalance.toLocaleString('el-GR')}€`)
</script>

