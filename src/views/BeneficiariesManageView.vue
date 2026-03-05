<template>
  <section class="bm-section">
    <div class="bm-container">
      <header class="bm-header">
        <div>
          <h1 class="bm-title">Προβολή και διαχείριση Δικαιούχων</h1>
          <p class="bm-subtitle">
            Παρακάτω μπορείς να δεις και να διαχειριστείς τη λίστα των δικαιούχων της εταιρείας σου.
          </p>
        </div>
        <Buttons variant="secondary" size="sm" to="/beneficiaries">
          <template #icon-right>
            <RiArrowGoBackLine class="w-4 h-4" />
          </template>
          Επιστροφή
        </Buttons>
      </header>
    </div>

    <div class="bm-panel">
      <div class="bm-kpis">
        <div class="bm-kpi">
          <div class="bm-kpi-row">
            <div class="bm-kpi-left">
              <div class="bm-kpi-avatar bm-kpi-indigo">
                <RiUserLine class="bm-icon-24" />
              </div>
              <span class="bm-kpi-label">Σύνολο δικαιούχων</span>
            </div>
            <div class="bm-kpi-value">{{ rows.length }}</div>
          </div>
        </div>

        <div class="bm-kpi">
          <div class="bm-kpi-row">
            <div class="bm-kpi-left">
              <div class="bm-kpi-avatar bm-kpi-emerald">
                <RiUserSmileLine class="bm-icon-24" />
              </div>
              <span class="bm-kpi-label">Ενεργοί δικαιούχοι</span>
            </div>
            <div class="bm-kpi-value">{{ activeCount }}</div>
          </div>
        </div>

        <div class="bm-kpi">
          <div class="bm-kpi-row">
            <div class="bm-kpi-left">
              <div class="bm-kpi-avatar bm-kpi-rose">
                <RiUserUnfollowLine class="bm-icon-24" />
              </div>
              <span class="bm-kpi-label">Ανενεργοί δικαιούχοι</span>
            </div>
            <div class="bm-kpi-value">{{ inactiveCount }}</div>
          </div>
        </div>

        <div class="bm-kpi">
          <div class="bm-kpi-row">
            <div class="bm-kpi-left">
              <div class="bm-kpi-avatar bm-kpi-sky">
                <RiBankCardLine class="bm-icon-24" />
              </div>
              <span class="bm-kpi-label">Δικαιούχοι χωρίς κάρτα</span>
            </div>
            <div class="bm-kpi-value">{{ withoutCardCount }}</div>
          </div>
        </div>
      </div>

      <div class="bm-search-wrap">
        <Input
            v-model="search"
            type="text"
            placeholder="Αναζήτηση (όνομα, ΑΦΜ, ΑΔΤ, τηλέφωνο)"
            size="md"
        >
          <template #iconLeft>
            <RiSearchLine class="bm-icon-16 bm-search-icon" />
          </template>
        </Input>
      </div>

      <div class="bm-toolbar" v-if="filteredRows.length">
        <div class="bm-tabs">
          <button class="bm-tab" :class="tab === 'all' ? 'bm-tab--active' : ''" @click="tab = 'all'">
            Όλοι οι δικαιούχοι
          </button>
          <button class="bm-tab" :class="tab === 'active' ? 'bm-tab--active' : ''" @click="tab = 'active'">
            Ενεργοί δικαιούχοι
          </button>
          <button class="bm-tab" :class="tab === 'inactive' ? 'bm-tab--active' : ''" @click="tab = 'inactive'">
            Ανενεργοί δικαιούχοι
          </button>
          <button class="bm-tab" :class="tab === 'no-card' ? 'bm-tab--active' : ''" @click="tab = 'no-card'">
            Δικαιούχοι χωρίς κάρτα
          </button>
        </div>

        <div
            class="flex gap-4 lg:flex-row flex-col items-start lg:items-center justify-center"
        >
          <label class="inline-flex items-center gap-2 select-none">
            <input
                type="checkbox"
                v-model="formats.excel"
                class="h-4 w-4 rounded accent-sky-600"
            />
            <span class="text-sm text-gray-700">Excel</span>
          </label>

          <label class="inline-flex items-center gap-2 select-none">
            <input
                type="checkbox"
                v-model="formats.csv"
                class="h-4 w-4 rounded accent-sky-600"
            />
            <span class="text-sm text-gray-700">CSV</span>
          </label>

          <label class="inline-flex items-center gap-2 select-none">
            <input
                type="checkbox"
                v-model="formats.pdf"
                class="h-4 w-4 rounded accent-sky-600"
            />
            <span class="text-sm text-gray-700">PDF</span>
          </label>

          <Buttons
              variant="secondary"
              size="sm"
              class="w-full lg:w-auto"
              :disabled="!anyFormatSelected"
              @click="exportSelected"
          >
            <template #icon-left>
              <RiDownloadLine class="w-4 h-4" />
            </template>
            Εξαγωγή
          </Buttons>

        </div>


      </div>

      <div v-if="filteredRows.length === 0" class="bm-empty">
        <h3 class="bm-empty-text">Δεν βρέθηκαν δικαιούχοι</h3>
      </div>

      <div v-else class="bm-table-card">
        <DataTable
            :columns="beneficiaryColumns"
            :items="filteredRows"
            rowKey="id"
            emptyMessage="Δεν βρέθηκαν δικαιούχοι"
            v-model:page="page"
            :pageSize="10"
        >
          <template #row="{ item }">
            <td class="bm-td bm-td-check">
              <input type="checkbox" v-model="selected" :value="item.id" />
            </td>

            <td class="bm-td">{{ item.afm }}</td>

            <td class="bm-td">{{ item.adt }}</td>

            <td class="bm-td">
              <RouterLink
                  :to="{ name: 'beneficiary-details', params: { id: item.id } }"
                  class="bm-link"
              >
                {{ item.name }} {{ item.surname }}
              </RouterLink>
            </td>

            <td class="bm-td">{{ item.mobile }}</td>

            <td class="bm-td">
              <Badge
                  :variant="item.status === 'active' ? 'success' : 'neutral'"
                  size="sm"
              >
                {{ item.status === 'active' ? 'Ενεργός' : 'Ανενεργός' }}
              </Badge>

              <Badge
                  v-if="!item.hasCard"
                  variant="danger"
                  size="sm"
                  class="ml-3"
              >
                Χωρίς κάρτα
              </Badge>

            </td>

            <td class="bm-td text-right">
              <button
                  class="p-2"
                  :disabled="!item.hasCard || item.status === 'inactive'"
                  title="Διαγραφή">
                <RiDeleteBinLine class="w-4 h-4 text-gray-600"/>
              </button>

                 :disabled="item.hasCard"
                  title="Διαγραφή"
              >
                <RiDeleteBinLine class="bm-icon-16" />
              </button>
            </td>
          </template>
        </DataTable>
      </div>


      <div class="bm-actions">
        <Buttons
            variant="secondary"
            size="md"
            class="w-full sm:w-auto"
            :disabled="selected.length === 0"
            @click="bulkDelete"
        >
          Ορισμός ως Ανενεργός
          <RiFileExcelLine class="w-5 h-5" />
        </Buttons>

        <Buttons
            variant="secondary"
            size="md"
            class="w-full sm:w-auto"
            :disabled="selected.length === 0"
            @click="bulkDelete"
        >
          Διαγραφή επιλεγμένων
          <RiDeleteBinLine class="w-5 h-5" />
        </Buttons>

        <Buttons
            variant="primary"
            size="md"
            class="w-full sm:w-auto"
            :disabled="selected.length === 0"
            @click="orderCards"
        >
          Παραγγελία Κάρτας
          <RiArrowRightLine class="w-5 h-5" />
        </Buttons>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import {
  RiArrowGoBackLine, RiArrowRightLine,
  RiBankCardLine,
  RiDeleteBinLine,
  RiDownloadLine, RiFileExcelLine,
  RiSearchLine,
  RiUserLine,
  RiUserSmileLine,
  RiUserUnfollowLine
} from '@remixicon/vue'
import { computed, reactive, ref, onMounted, watch } from 'vue'
import { RouterLink } from 'vue-router'
import data from '@/data/benefitsData.json'
import '@/css/beneficiariesManage.css'
import Buttons from "@/components/Buttons.vue"
import DataTable from "@/components/DataTable.vue"

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import RobotoRegular from '@/fonts/Roboto-normal'
import Badge from "@/components/Badge.vue";
import Input from '@/components/Input.vue'
import { useBeneficiaryStore } from '@/stores/beneficiary'

const beneficiaryStore = useBeneficiaryStore()


type Row = {
  id: number
  afm: string
  adt: string
  name: string
  surname: string
  mobile: string
  status: 'active' | 'inactive'
  hasCard: boolean
}

const rows = reactive<Row[]>([])

const formats = reactive({
  excel: true,
  csv: false,
  pdf: false,
})

const beneficiaryColumns = [
  { key: 'select', label: '' },
  { key: 'afm', label: 'ΑΦΜ' },
  { key: 'adt', label: 'ΑΔΤ' },
  { key: 'fullName', label: 'Ονοματεπώνυμο' },
  { key: 'mobile', label: 'Κινητό' },
  { key: 'status', label: 'Κατάσταση' },
  { key: 'actions', label: 'Ενέργειες' }
]


const anyFormatSelected = computed(() =>
    formats.excel || formats.csv || formats.pdf
)

function loadBeneficiaries() {
  rows.splice(0, rows.length)
  
  const storeBeneficiaries = beneficiaryStore.beneficiaries
  if (storeBeneficiaries.length > 0) {
    const newRows = storeBeneficiaries.map((b, index) => ({
      id: parseInt(b.id.replace(/\D/g, '')) || (index + 1),
      afm: b.afm,
      adt: b.adt || 'N/A',
      name: b.firstName,
      surname: b.lastName,
      mobile: b.phone || 'N/A',
      status: (b.status === 'active' || b.status === 'inactive') ? b.status : 'active',
      hasCard: !!b.cardNumber,
    }))
    rows.push(...newRows)
  }
  
  const staticRows = (data as Row[]).map(r => ({
    ...r,
    id: r.id + 1000
  }))
  rows.push(...staticRows)
}

onMounted(() => {
  loadBeneficiaries()
})

watch(() => beneficiaryStore.beneficiaries.length, () => {
  loadBeneficiaries()
})

const search = ref('')
const tab = ref<'all' | 'active' | 'inactive' | 'no-card'>('all')
const selected = ref<number[]>([])
const note = ref('')
const page = ref(1)

watch([search, tab], () => {
  page.value = 1
})


const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.filter(r => {
    const matchesTab =
        tab.value === 'all' ||
        (tab.value === 'active' && r.status === 'active') ||
        (tab.value === 'inactive' && r.status === 'inactive') ||
        (tab.value === 'no-card' && !r.hasCard)

    const full = `${r.name} ${r.surname}`.toLowerCase()
    const inText =
        !q ||
        full.includes(q) ||
        r.afm.includes(q) ||
        r.adt.toLowerCase().includes(q) ||
        r.mobile.includes(q)

    return matchesTab && inText
  })
})

const activeCount = computed(() => rows.filter(r => r.status === 'active').length)
const inactiveCount = computed(() => rows.filter(r => r.status === 'inactive').length)
const withoutCardCount = computed(() => rows.filter(r => !r.hasCard).length)

const allSelected = computed(
    () => filteredRows.value.length > 0 && filteredRows.value.every(r => selected.value.includes(r.id))
)

const toggleSelectAll = () => {
  if (allSelected.value) {
    selected.value = selected.value.filter(id => !filteredRows.value.some(r => r.id === id))
  } else {
    const add = filteredRows.value.map(r => r.id)
    selected.value = Array.from(new Set([...selected.value, ...add]))
  }
}

const bulkDelete = () => {
  const toDelete = new Set(selected.value)
  for (let i = rows.length - 1; i >= 0; i--) {
    if (toDelete.has(rows[i].id)) rows.splice(i, 1)
  }
  selected.value = []
}

const orderCards = () => {
  alert(
      `Παραγγελία κάρτας για IDs: ${selected.value.join(', ')}${note.value ? ` (Σημ: ${note.value})` : ''}`
  )
}

function exportSelected() {
  const selectedFormats = Object.entries(formats)
      .filter(([, v]) => v)
      .map(([k]) => k.toLowerCase() as 'excel' | 'csv' | 'pdf')

  if (selectedFormats.length === 0) {
    alert('Επίλεξε τουλάχιστον μία μορφή αρχείου (Excel, CSV ή PDF).')
    return
  }

  selectedFormats.forEach(fmt => exportAs(fmt))
}


function exportAs(kind: 'excel' | 'csv' | 'pdf') {
  const rowsToExport = filteredRows.value.filter(r => selected.value.includes(r.id))


  if (rowsToExport.length === 0) {
    alert('Δεν υπάρχουν επιλεγμένοι δικαιούχοι για εξαγωγή.')
    return
  }

  if (kind === 'pdf') {
    const doc = new jsPDF({ orientation: 'landscape' })

    doc.addFileToVFS('Roboto-Regular.ttf', RobotoRegular)
    doc.addFont('Roboto-Regular.ttf', 'Roboto', 'normal')
    doc.setFont('Roboto')

    autoTable(doc, {
      head: [[
        'ΑΦΜ',
        'ΑΔΤ',
        'Ονοματεπώνυμο',
        'Κινητό',
        'Κατάσταση',
      ]],
      body: rowsToExport.map(r => [
        r.afm,
        r.adt,
        `${r.name} ${r.surname}`,
        r.mobile,
        r.status === 'active' ? 'Ενεργός' : 'Ανενεργός',
      ]),
      styles: {
        font: 'Roboto',
        fontSize: 9,
      },
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: 255,
      },
      margin: { top: 20 },
    })

    doc.save('dikaiouxoi.pdf')
    return
  }

  if (kind === 'excel') {
    alert('Excel export δεν έχει υλοποιηθεί ακόμα.')
    return
  }

  if (kind === 'csv') {
    alert('CSV export δεν έχει υλοποιηθεί ακόμα.')
    return
  }
}

</script>
