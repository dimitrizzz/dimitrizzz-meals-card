<template>
  <section class="nc-section">
    <header class="nc-header">
      <div>
        <h1 class="nc-title">Παραγγελία νέας κάρτας</h1>
        <p class="nc-subtitle">Επίλεξε δικαιούχους και προχώρησε σε παραγγελία νέας κάρτας.</p>
      </div>

      <Buttons variant="secondary" size="sm" @click="handleBack">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>
    </header>

    <div class="nc-card">

      <div v-if="mode === 'list'" class="nc-list-wrap">
        <div class="nc-search">
          <Input
              v-model="search"
              type="text"
              placeholder="Αναζήτηση (όνομα, ΑΦΜ...)"
              size="md"
          >
            <template #iconLeft>
              <RiSearchLine class="nc-icon-16 nc-search-icon" />
            </template>
          </Input>
        </div>


        <div v-if="visibleRows.length === 0" class="nc-empty">
          <h3 class="nc-empty-text">Δεν βρέθηκαν δικαιούχοι</h3>
        </div>

        <div v-else class="nc-table-card">
          <div class="nc-table-scroll">
            <table class="nc-table">
              <thead>
              <tr>
                <th class="nc-th nc-th-check">
                  <input
                      type="checkbox"
                      class="nc-checkbox"
                      :checked="allVisibleChecked"
                      @change="toggleCheckAll(($event.target as HTMLInputElement).checked)"
                  />
                </th>
                <th class="nc-th">ΑΦΜ</th>
                <th class="nc-th">ΑΔΤ</th>
                <th class="nc-th">Ονοματεπώνυμο</th>
                <th class="nc-th">Κινητό τηλέφωνο</th>
                <th class="nc-th">Ημερ/νία γέννησης</th>
              </tr>
              </thead>

              <tbody>
              <tr
                  v-for="r in visibleRows"
                  :key="r.id"
                  :class="r.selected ? 'nc-tr-selected' : 'nc-tr'"
              >
                <td class="nc-td nc-td-check">
                  <input type="checkbox" v-model="r.selected" class="nc-checkbox" />
                </td>

                <td class="nc-td nc-mono">{{ r.afm || '—' }}</td>
                <td class="nc-td">{{ r.idCard || '—' }}</td>
                <td class="nc-td">{{ r.name }}</td>
                <td class="nc-td">{{ r.phone || '—' }}</td>
                <td class="nc-td">{{ r.birthDate ? formatDate(r.birthDate) : '—' }}</td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="visibleRows.length > 0" class="nc-actions">
          <button
              class="nc-btn nc-btn-ghost"
              :class="selectedCount === 0 ? 'nc-btn--disabled' : ''"
              :disabled="selectedCount === 0"
              @click="clearAll"
          >
            Καθαρισμός
          </button>

          <button
              class="nc-btn nc-btn-primary"
              :class="selectedCount === 0 ? 'nc-btn--disabled' : ''"
              :disabled="selectedCount === 0"
              @click="submitOrder"
          >
            Παραγγελία νέας κάρτας <RiArrowRightLine/>
          </button>
        </div>
      </div>

      <div v-else class="nc-file-mode">
        Η λειτουργία μεταφόρτωσης αρχείου δεν είναι ακόμα διαθέσιμη στην προεπισκόπηση.
      </div>
    </div>
    <transition name="nc-fade">
      <div
          v-if="showSuccess"
          class="nc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          @click.self="closeSuccess"
          @keydown.esc="closeSuccess"
      >
        <div class="nc-modal">
          <button class="nc-modal-x" @click="closeSuccess" aria-label="Κλείσιμο">
            <RiCloseLine class="nc-icon-16" />
          </button>

          <div class="nc-modal-body">
            <div class="th-modal-hero">
              <img src="/public/Warning%202.png" alt="Warning" class="th-modal-img" />
            </div>
            <h3 class="nc-modal-title">
              {{ submittedCount }} αιτήματα για κάρτες <br/> στάλθηκαν με επιτυχία
            </h3>
            <p class="nc-modal-sub">Πώς θα ήθελες να συνεχίσεις;</p>

            <div class="nc-modal-actions">
              <button class="nc-btn nc-btn-ghost" @click="goHome">Επιστροφή στην Αρχική</button>
            </div>
          </div>
        </div>
      </div>
    </transition>

  </section>
</template>


<script setup lang="ts">
import { ref, computed, reactive, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  RiArrowGoBackLine,
  RiArrowRightLine,
  RiSearchLine,
  RiCloseLine} from '@remixicon/vue'
import beneficiariesData from '@/data/newCardData.json'
import '@/css/newCardOrderPage.css'
import Buttons from "@/components/Buttons.vue";
import Input from '@/components/Input.vue'
import { useBeneficiaryStore } from '@/stores/beneficiary'
import benefitsData from '@/data/benefitsData.json'


type Beneficiary = {
  id: string
  afm: string
  name: string
  phone?: string
  birthDate?: string
  idCard?: string
}

type Row = {
  id: string
  afm: string
  name: string
  selected: boolean
  phone?: string
  birthDate?: string
  idCard?: string
}

const router = useRouter()
const beneficiaryStore = useBeneficiaryStore()

const mode = ref<'list' | 'file'>('list')
const search = ref('')

const showSuccess = ref(false)
const submittedCount = ref(0)

const rows = reactive<Row[]>([])

function loadBeneficiaries() {
  rows.splice(0, rows.length)
  
  const storeBeneficiaries = beneficiaryStore.beneficiaries
  if (storeBeneficiaries.length > 0) {
    const storeRows = storeBeneficiaries.map(b => ({
      id: b.id,
      afm: b.afm,
      name: `${b.firstName} ${b.lastName}`,
      phone: b.phone || b.mobile,
      birthDate: b.dateOfBirth,
      idCard: b.adt,
      selected: false
    }))
    rows.push(...storeRows)
  }
  
  const benefitsRows = (benefitsData as any[]).map(b => ({
    id: String(b.id || Math.random()),
    afm: b.afm || '',
    name: `${b.name} ${b.surname}`,
    phone: b.mobile,
    birthDate: undefined,
    idCard: b.adt,
    selected: false
  }))
  rows.push(...benefitsRows)
  
  const newCardRows = (beneficiariesData as { rows: Beneficiary[] }).rows.map(b => ({
    id: b.id,
    afm: b.afm,
    name: b.name,
    phone: b.phone,
    birthDate: b.birthDate,
    idCard: b.idCard,
    selected: false
  }))
  rows.push(...newCardRows)
}

watch(() => beneficiaryStore.beneficiaries.length, () => {
  loadBeneficiaries()
})

onMounted(() => {
  loadBeneficiaries()
})

const dirty = ref(false)
watch(rows, () => { dirty.value = true }, { deep: true })

const visibleRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.filter(
      r => !q || r.name.toLowerCase().includes(q) || r.afm.includes(q)
  )
})

const allVisibleChecked = computed(
    () => visibleRows.value.length > 0 && visibleRows.value.every(r => r.selected)
)

const selectedCount = computed(() => rows.filter(r => r.selected).length)

function toggleCheckAll(checked: boolean) {
  visibleRows.value.forEach(r => (r.selected = checked))
}

function clearAll() {
  rows.forEach(r => { r.selected = false })
}

function handleBack() {
  router.back()
}

function formatDate(iso: string | undefined) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('el-GR')
}

function submitOrder() {
  const payload = rows
      .filter(r => r.selected)
      .map(r => ({ name: r.name, afm: r.afm, phone: r.phone }))

  submittedCount.value = payload.length
  if (submittedCount.value === 0) return

  showSuccess.value = true
  dirty.value = false
}

function closeSuccess() {
  showSuccess.value = false
}

function goHome() {
  showSuccess.value = false
  router.push('/')
}
</script>
