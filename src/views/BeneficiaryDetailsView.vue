<template>
  <section class="bnd-section">
    <header class="bnd-header">
      <div>
        <h1 class="bnd-title">Αναλυτικά Στοιχεία Δικαιούχου</h1>
        <p class="bnd-subtitle">
          Παρακάτω μπορείς να δεις αναλυτικά και να διαχειριστείς τα στοιχεία του δικαιούχου.
        </p>
      </div>
      <Buttons variant="secondary" size="sm" to="/beneficiaries/manage">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>
    </header>

    <div v-if="beneficiary" class="bnd-stack">
      <div class="bnd-card">
        <div class="bnd-card-head">
          <h2 class="bnd-card-title">Προσωπικά Στοιχεία</h2>
          <button class="bnd-icon-btn" @click="onToggleEdit" :aria-pressed="isEditing">
            <RiEditLine class="bnd-icon-18" />
          </button>
        </div>

        <div class="bnd-status-row">
          <span class="bnd-label">Κατάσταση :</span>
          <Badge
              :variant="statusVariant"
              size="sm"
          >
            {{ statusLabel }}
          </Badge>
        </div>


        <div class="bnd-grid">
          <div class="bnd-field">
            <label class="bnd-label">Όνομα</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.name"
                :readonly="!isEditing"
            />
          </div>
          <div class="bnd-field">
            <label class="bnd-label">Επίθετο</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.surname"
                :readonly="!isEditing"
            />
          </div>
          <div class="bnd-field">
            <label class="bnd-label">ΑΦΜ</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.afm"
                :readonly="!isEditing"
            />
          </div>
          <div class="bnd-field">
            <label class="bnd-label">ΑΔΤ</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.adt"
                :readonly="!isEditing"
            />
          </div>
          <div class="bnd-field">
            <label class="bnd-label">Εταιρικό email</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.email"
                :readonly="!isEditing"
            />
          </div>
          <div class="bnd-field">
            <label class="bnd-label">Κινητό επικοινωνίας</label>
            <input
                class="bnd-input"
                :class="!isEditing ? 'bnd-input--ro' : ''"
                v-model="editable.mobile"
                :readonly="!isEditing"
            />
          </div>
        </div>

        <div class="bnd-actions-end">
          <Buttons
              variant="secondary"
              size="sm"
              :disabled="disableDeactivate"
          >
            Ορισμός ως Ανενεργός
            <RiFileExcelLine class="w-5 h-5" />
          </Buttons>

          <Buttons
              variant="secondary"
              size="sm"
              :disabled="disableDelete"
          >
            Διαγραφή δικαιούχου
            <RiDeleteBinLine class="w-5 h-5" />
          </Buttons>
        </div>

      </div>

      <div class="bnd-card">
        <h2 class="bnd-card-title bnd-mb-8">Στοιχεία Κάρτας</h2>

        <div class="bnd-inline-info">
          <div class="bnd-inline-item">
            <span class="bnd-inline-muted">Status:</span>
            <span v-if="hasCard" class="bnd-inline-strong bnd-inline-emerald">
          <span class="bnd-dot bnd-dot--emerald"></span> Active
        </span>
            <span v-else class="bnd-inline-strong bnd-inline-gray">
          <span class="bnd-dot bnd-dot--gray"></span> Χωρίς κάρτα
        </span>
            <span class="bnd-inline-muted">Ημερ/νία έκδοσης:</span>
            <span class="bnd-inline-strong">{{ beneficiary.cardIssuedDate || '-' }}</span>
            <span class="bnd-inline-muted">Αριθμός Κάρτας:</span>
            <span class="bnd-inline-strong">{{ beneficiary.cardNumber || '-' }}</span>
          </div>
        </div>

        <div class="bnd-select-row">
          <select class="bnd-select">
            <option selected>Ιστορικό Κινήσεων</option>
          </select>
        </div>

        <div class="bnd-actions-end">
          <Buttons
              variant="secondary"
              size="sm"
              :disabled="disableCharge"
              @click="goToTopup"
          >
            Φόρτιση Κάρτας
            <RiHandCoinLine class="w-5 h-5" />
          </Buttons>

          <Buttons
              variant="secondary"
              size="sm"
              :disabled="disableOrder"
          >
            Παραγγελία νέας Κάρτας
            <RiArrowRightLine class="w-5 h-5" />
          </Buttons>
        </div>

      </div>

        <h2 class="bnd-card-title">Σχόλια</h2>
        <textarea
            class="bnd-textarea"
            rows="3"
            placeholder="Εισάγαγε τις παρατηρήσεις σου"
            v-model="comments"
            :readonly="!isEditing"
        ></textarea>
      <div class="bnd-actions-end bnd-mt-12">
        <Buttons
            variant="secondary"
            size="sm"
            :disabled="!isEditing"
            @click="comments = ''"
        >
          Καθαρισμός
        </Buttons>

        <Buttons
            variant="primary"
            size="sm"
            :disabled="!isEditing"
            @click="onSaveComments"
        >
          Αποθήκευση αλλαγών
          <RiSaveLine class="w-5 h-5" />
        </Buttons>
      </div>

    </div>
    <div v-else class="bnd-empty-card">Δεν βρέθηκε δικαιούχος.</div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { onMounted, reactive, computed, ref, watch } from 'vue'
import data from '@/data/benefitsData.json'
import {
  RiArrowGoBackLine,
  RiArrowRightLine,
  RiDeleteBinLine,
  RiEditLine,
  RiFileExcelLine,
  RiHandCoinLine,
  RiSaveLine
} from '@remixicon/vue'
import '@/css/beneficiaryDetailsView.css'
import Buttons from "@/components/Buttons.vue";
import Badge from '@/components/Badge.vue'
import { useBeneficiaryStore } from '@/stores/beneficiary'
import { useTopupStore } from '@/stores/topup'

type Row = {
  id: number | string
  afm: string
  adt: string
  name: string
  surname: string
  mobile: string
  email: string
  status: 'active' | 'inactive'
  hasCard: boolean
  cardIssuedDate?: string
  cardNumber?: string
}

const route = useRoute()
const router = useRouter()
const beneficiaryStore = useBeneficiaryStore()
const topupStore = useTopupStore()

const rows = reactive<Row[]>([])

function loadBeneficiaries() {
  rows.splice(0, rows.length)
  
  const storeBeneficiaries = beneficiaryStore.beneficiaries
  if (storeBeneficiaries.length > 0) {
    const storeRows = storeBeneficiaries.map(b => ({
      id: parseInt(b.id.replace(/\D/g, '')) || b.id,
      afm: b.afm,
      adt: b.adt || '',
      name: b.firstName,
      surname: b.lastName,
      mobile: b.phone || b.mobile || '',
      email: b.email || '',
      status: (b.status === 'active' || b.status === 'inactive') ? b.status : 'active',
      hasCard: !!b.cardNumber,
      cardIssuedDate: b.createdAt ? new Date(b.createdAt).toLocaleDateString('el-GR') : undefined,
      cardNumber: b.cardNumber
    }))
    rows.push(...storeRows)
  }
  
  const staticRows = (data as any[]).map(r => ({
    ...r,
    id: r.id + 1000
  }))
  rows.push(...staticRows)
}

watch(() => beneficiaryStore.beneficiaries.length, () => {
  loadBeneficiaries()
})

onMounted(() => {
  loadBeneficiaries()
})

const id = computed(() => {
  const paramId = route.params.id
  return typeof paramId === 'string' ? paramId : Number(paramId)
})

const beneficiary = computed(() => {
  return rows.find(r => String(r.id) === String(id.value)) as Row | undefined
})

const isActive = computed(() => beneficiary.value?.status === 'active')
const statusLabel = computed(() => (isActive.value ? 'Ενεργός' : 'Ανενεργός'))
const statusVariant = computed(() => (isActive.value ? 'success' : 'danger'))

const cardStatusLabel = computed(() => (hasCard.value ? 'Active' : 'Χωρίς κάρτα'))
const cardStatusVariant = computed(() => (hasCard.value ? 'success' : 'neutral'))

const hasCard = computed(() => !!beneficiary.value?.hasCard)

const disableDelete = computed(() => isActive.value)
const disableOrder = computed(() => isActive.value)
const disableDeactivate = computed(() => !hasCard.value)
const disableCharge = computed(() => !hasCard.value)

const comments = ref('')


const isEditing = ref(false)


const editable = reactive<Row>({
  id: 0,
  afm: '',
  adt: '',
  name: '',
  surname: '',
  mobile: '',
  email: '',
  status: 'inactive',
  hasCard: false,
  cardIssuedDate: undefined,
  cardNumber: undefined
})

watch(beneficiary, (b) => {
  if (!b) return
  Object.assign(editable, JSON.parse(JSON.stringify(b)))
})

const onToggleEdit = () => {
  if (!beneficiary.value) return
  // Αν μπαίνουμε σε edit, πάρε καθαρό snapshot
  if (!isEditing.value) {
    Object.assign(editable, JSON.parse(JSON.stringify(beneficiary.value)))
  }
  isEditing.value = !isEditing.value
}

const onCancelEdit = () => {
  if (!beneficiary.value) return
  Object.assign(editable, JSON.parse(JSON.stringify(beneficiary.value)))
  isEditing.value = false
}


const onSaveComments = () => {
  console.log('Saved comments for', beneficiary.value?.id, comments.value)
}

const onSaveEdit = () => {
  const idx = rows.findIndex(r => r.id === editable.id)
  if (idx !== -1) {
    rows[idx] = { ...rows[idx], ...editable }
  }
  isEditing.value = false
}

function goToTopup() {
  router.push('/cards/topups')
}
</script>

