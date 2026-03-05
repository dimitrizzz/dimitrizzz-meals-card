<template>
  <section class="th-section">
    <header class="th-header th-header--split">
      <div class="th-head-info">
        <h1 class="th-title">Ιστορικό Φορτίσεων</h1>
        <p class="th-subtitle">
          Δες τις φορτίσεις που έγιναν, κατέβασε τα reports που χρειάζεσαι και επανάλαβε μαζικά φορτίσεις.
        </p>
      </div>


      <Buttons variant="secondary" size="sm" to="/history">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4"/>
        </template>
        Επιστροφή
      </Buttons>
    </header>


    <div class="th-kpis">
      <div class="th-kpi">
        <div class="th-kpi-row">
          <div class="th-kpi-left">
            <RiCalendarLine class="th-kpi-icon"/>
            <span class="th-kpi-label">Συνολικές<br/>Φορτίσεις</span>
          </div>
          <div class="th-kpi-value">{{ kpis.totalCount }}</div>
        </div>
      </div>

      <div class="th-kpi">
        <div class="th-kpi-row">
          <div class="th-kpi-left">
            <RiCheckboxCircleLine class="th-kpi-icon"/>
            <span class="th-kpi-label">Επιτυχείς<br/>Φορτίσεις</span>
          </div>
          <div class="th-kpi-value">{{ kpis.successCount }}</div>
        </div>
      </div>

      <div class="th-kpi">
        <div class="th-kpi-row">
          <div class="th-kpi-left">
            <RiCloseCircleLine class="th-kpi-icon"/>
            <span class="th-kpi-label">Αποτυχημένες<br/>Φορτίσεις</span>
          </div>
          <div class="th-kpi-value">{{ kpis.failedCount }}</div>
        </div>
      </div>

      <div class="th-kpi">
        <div class="th-kpi-row">
          <div class="th-kpi-left">
            <RiMoneyEuroCircleLine class="th-kpi-icon"/>
            <span class="th-kpi-label">Συνολικό ποσό<br/>φορτίσεων</span>
          </div>
          <div class="th-kpi-value">
            {{ formatCurrency(kpis.totalAmount).replace(' €', '€') }}
          </div>
        </div>
      </div>
    </div>


    <div class="th-card">
      <div class="th-toolbar">
        <div class="th-search-row">
          <div class="th-search">
            <Input
                v-model="search"
                type="text"
                placeholder="Αναζήτησε φόρτιση…"
                size="md"
            >
              <template #iconLeft>
                <RiSearchLine class="th-icon-16 text-gray-400" />
              </template>
            </Input>
          </div>
          <div class="th-filters">
            <div class="th-datepair">
              <input v-model="dateFrom" type="date" class="th-input th-input-date"/>
              <input v-model="dateTo" type="date" class="th-input th-input-date"/>
            </div>

            <div class="th-period">
              <button
                  class="th-pill"
                  :class="period === '15d' ? 'th-pill--active' : ''"
                  @click="period = '15d'"
                  :aria-pressed="period === '15d'"
              >
                15ήμερο
              </button>
              <button
                  class="th-pill"
                  :class="period === 'month' ? 'th-pill--active' : ''"
                  @click="period = 'month'"
                  :aria-pressed="period === 'month'"
              >
                Μήνας
              </button>
            </div>
          </div>
        </div>

        <div class="th-tabs-row" v-if="grouped.length !== 0">
          <div class="th-tabs">
            <button class="th-tab" :class="tab === 'all' ? 'th-tab--active' : ''" @click="tab = 'all'">Όλες οι
              φορτίσεις
            </button>
            <button class="th-tab" :class="tab === 'success' ? 'th-tab--active' : ''" @click="tab = 'success'">Επιτυχείς
              φορτίσεις
            </button>
            <button class="th-tab" :class="tab === 'failed' ? 'th-tab--active' : ''" @click="tab = 'failed'">
              Αποτυχημένες φορτίσεις
            </button>
          </div>

          <div class="th-export">
            <label class="th-chk">
              <input type="checkbox" v-model="formats.excel"/>
              <span class="th-chk-box"></span>
              <span class="th-chk-label">Excel</span>
            </label>

            <label class="th-chk">
              <input type="checkbox" v-model="formats.csv"/>
              <span class="th-chk-box"></span>
              <span class="th-chk-label">CSV</span>
            </label>

            <label class="th-chk">
              <input type="checkbox" v-model="formats.pdf"/>
              <span class="th-chk-box"></span>
              <span class="th-chk-label">PDF</span>
            </label>

            <Buttons
                variant="secondary"
                size="sm"
                @click="exportSelected"
            >
              <template #icon-left>
                <RiDownloadLine class="th-icon-16"/>
              </template>
              Εξαγωγή
            </Buttons>

          </div>
        </div>

      </div>

      <div
          v-for="group in grouped"
          :key="group.key"
          class="th-accordion"
          :class="open[group.key] ? 'th-accordion--open' : ''"
      >
        <button type="button" class="th-acc-head" @click="toggleGroup(group.key)">
          <div class="th-acc-left">
            <h3 class="th-acc-title">{{ group.title }}</h3>
            <div class="th-acc-meta">
              <span class="th-acc-chip">
                <RiHandCoinLine class="th-icon-16"/>
                {{ formatCurrency(group.totalAmount) }}
              </span>
              <span class="th-acc-chip">
                <RiBankCardLine class="th-icon-16"/>
                {{ group.count }} κάρτες
              </span>
            </div>
          </div>
          <RiArrowDownSLine class="th-icon-20 th-caret" :class="open[group.key] ? 'th-caret--open' : ''"/>
        </button>

        <transition name="accordion">
          <div v-show="open[group.key]" class="th-acc-body">
            <div class="th-table-scroll">
              <DataTable
                  :columns="historyColumns"
                  :items="group.rows"
                  :rowKey="row => row.id"
                  emptyMessage="Δεν βρέθηκαν αποτελέσματα για τα φίλτρα που επέλεξες."
                  v-model:page="pages[group.key]"
                  :pageSize="pageSize"
              >

              <template #row="{ item }">
                  <td class="th-td th-mono">
                    {{ item.id }}
                  </td>
                  <td class="th-td">
                    {{ item.name }}
                  </td>
                  <td class="th-td th-muted-text">
                    {{ formatDateTime(item.datetime) }}
                  </td>
                  <td class="th-td th-strong">
                    {{ formatCurrency(item.amount) }}
                  </td>
                  <td class="th-td">
                    <Badge
                        :variant="item.status === 'success' ? 'success' : 'danger'"
                        size="sm"
                        class="inline-flex items-center gap-1"
                    >
                      {{ item.status === 'success' ? 'Επιτυχής' : 'Αποτυχημένη' }}
                    </Badge>
                  </td>

                </template>
              </DataTable>

              <div class="th-acc-actions">
                <Buttons
                    variant="primary"
                    size="sm"
                    @click="openDuplicateModal(group)"
                >
                  Δημιουργία Αντιγράφου
                  <RiFileCopyLine class="th-icon-18"/>
                </Buttons>
              </div>
            </div>

          </div>
        </transition>
      </div>

      <div v-if="grouped.length === 0" class="th-empty">
        Δεν υπάρχουν φορτίσεις για τα επιλεγμένα φίλτρα
      </div>
    </div>

    <transition name="fade">
      <div v-if="duplicateOpen" class="th-modal">
        <div class="th-modal-backdrop" @click="closeDuplicateModal"></div>

        <div class="th-modal-card" role="dialog" aria-modal="true">
          <button class="th-modal-close" @click="closeDuplicateModal" aria-label="Κλείσιμο">✕</button>

          <div class="th-modal-hero">
            <img src="/public/Warning%202.png" alt="Warning" class="th-modal-img"/>
          </div>

          <div class="th-modal-body">
            <p class="th-modal-title">
              Θα δημιουργηθεί ένα αντίγραφο <br/> της φόρτισης που επέλεξες προς <br/> επεξεργασία
            </p>
            <p class="th-modal-sub">Θέλεις να συνεχίσεις στην σελίδα της φόρτισης;</p>
          </div>

          <div class="th-modal-actions">
            <Buttons
                variant="secondary"
                size="md"
                class="th-btn-full"
                @click="closeDuplicateModal"
            >
              Ακύρωση
            </Buttons>

            <Buttons
                variant="primary"
                size="md"
                class="th-btn-full"
                @click="confirmDuplicateContinue"
            >
              Συνέχεια στην φόρτιση
            </Buttons>
          </div>

        </div>
      </div>
    </transition>
  </section>
</template>


<script setup>
import {
  RiCalendarLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiMoneyEuroCircleLine,
  RiDownloadLine,
  RiSearchLine,
  RiBankCardLine,
  RiArrowDownSLine,
  RiFileCopyLine,
  RiArrowGoBackLine,
  RiHandCoinLine
} from '@remixicon/vue'
import { computed, reactive, ref, watch, onMounted } from 'vue'
import topupsData from '@/data/history.json'
import router from '@/router/index.js'
import '@/css/topUpsHistory.css'
import Buttons from '@/components/Buttons.vue'
import DataTable from '@/components/DataTable.vue'
import * as XLSX from 'xlsx'

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import RobotoNormal from '@/fonts/Roboto-normal.js'
import Badge from "@/components/Badge.vue";
import Input from '@/components/Input.vue'
import { useTopupStore } from '@/stores/topup'

const topupStore = useTopupStore()

const search = ref('')
const tab = ref('all')
const dateFrom = ref('')
const dateTo = ref('')
const period = ref('month')

const pages = reactive({})
const pageSize = 10


const duplicateOpen = ref(false)
const selectedGroup = ref(null)

function openDuplicateModal(group) {
  selectedGroup.value = group
  duplicateOpen.value = true
}

function closeDuplicateModal() {
  duplicateOpen.value = false
}

function confirmDuplicateContinue() {
  duplicateOpen.value = false

  router.push({
    path: '/cards/topups',
    query: selectedGroup.value ? { group: selectedGroup.value.key } : {}
  })
}

const formats = reactive({
  excel: true,
  csv: false,
  pdf: false
})

const historyColumns = [
  { key: 'id', label: 'ID συναλλαγής' },
  { key: 'name', label: 'Ονοματεπώνυμο' },
  { key: 'datetime', label: 'Ημερομηνία φόρτισης' },
  { key: 'amount', label: 'Ποσό φόρτισης' },
  { key: 'status', label: 'Κατάσταση' }
]

const rows = reactive([])

function loadTopups() {
  rows.splice(0, rows.length)
  
  const storeTopups = topupStore.topups
  if (storeTopups.length > 0) {
    rows.push(...storeTopups)
  }
  
  const staticTopups = topupsData.rows ?? []
  rows.push(...staticTopups)
}

watch(() => topupStore.topups.length, () => {
  loadTopups()
})

onMounted(() => {
  loadTopups()
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()

  return rows.filter((r) => {
    const matchesSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q)

    const matchesTab =
        tab.value === 'all' ||
        (tab.value === 'success' && r.status === 'success') ||
        (tab.value === 'failed' && r.status === 'failed')

    const ts = new Date(r.datetime).getTime()
    const fromOk = !dateFrom.value || ts >= new Date(dateFrom.value).getTime()
    const toOk =
        !dateTo.value ||
        ts <= new Date(dateTo.value + 'T23:59:59').getTime()

    return matchesSearch && matchesTab && fromOk && toOk
  })
})

const grouped = computed(() => {
  const map = new Map()
  for (const r of filtered.value) {
    const key = r.groupKey
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(r)
  }

  const arr = []
  for (const [key, list] of map.entries()) {
    const [y, m] = key.split('-')
    const title = `${monthName(m)} ${y}`
    const totalAmount = list.reduce((s, x) => s + x.amount, 0)
    arr.push({
      key,
      title,
      rows: list,
      count: list.length,
      totalAmount
    })
  }

  return arr.sort((a, b) => (a.key < b.key ? 1 : -1))
})

const kpis = computed(() => {
  const totalCount = filtered.value.length
  const successCount = filtered.value.filter(
      (r) => r.status === 'success'
  ).length
  const failedCount = filtered.value.filter(
      (r) => r.status === 'failed'
  ).length
  const totalAmount = filtered.value.reduce((s, x) => s + x.amount, 0)
  return { totalCount, successCount, failedCount, totalAmount }
})

function buildExportRows() {
  return filtered.value.map((r) => ({
    id: r.id,
    name: r.name,
    datetime: formatDateTime(r.datetime),
    amount: formatCurrency(r.amount).replace(' €', '€'),
    status: r.status === 'success' ? 'Επιτυχής' : 'Αποτυχημένη'
  }))
}

const open = reactive({})

function toggleGroup(key) {
  open[key] = !open[key]
}

watch(
    grouped,
    (list) => {
      if (list.length) {
        const firstKey = list[0].key
        if (open[firstKey] === undefined) open[firstKey] = true
      }
    },
    { immediate: true }
)


function formatCurrency(n) {
  return new Intl.NumberFormat('el-GR', {
    style: 'currency',
    currency: 'EUR'
  }).format(n)
}

function formatDateTime(iso) {
  const d = new Date(iso)
  const dd = d.toLocaleDateString('el-GR')
  const tt = d.toLocaleTimeString('el-GR', {
    hour: '2-digit',
    minute: '2-digit'
  })
  return `${dd} · ${tt}`
}

function monthName(m) {
  const names = {
    '01': 'ΙΑΝΟΥΑΡΙΟΣ',
    '02': 'ΦΕΒΡΟΥΑΡΙΟΣ',
    '03': 'ΜΑΡΤΙΟΣ',
    '04': 'ΑΠΡΙΛΙΟΣ',
    '05': 'ΜΑΪΟΣ',
    '06': 'ΙΟΥΝΙΟΣ',
    '07': 'ΙΟΥΛΙΟΣ',
    '08': 'ΑΥΓΟΥΣΤΟΣ',
    '09': 'ΣΕΠΤΕΜΒΡΙΟΣ',
    '10': 'ΟΚΤΩΒΡΙΟΣ',
    '11': 'ΝΟΕΜΒΡΙΟΣ',
    '12': 'ΔΕΚΕΜΒΡΙΟΣ'
  }
  return names[m] ?? m
}

function exportSelected() {
  const selectedFormats = Object.entries(formats)
      .filter(([, v]) => v)
      .map(([k]) => k.toUpperCase())

  if (selectedFormats.length === 0) {
    alert('Επίλεξε τουλάχιστον μία μορφή αρχείου (Excel, CSV ή PDF).')
    return
  }

  selectedFormats.forEach((fmt) => {
    exportAs(fmt.toLowerCase())
  })
}

function exportAs(kind) {
  const data = buildExportRows()
  if (!data.length) {
    alert('Δεν υπάρχουν δεδομένα για εξαγωγή.')
    return
  }

  const filenameBase = `topups_${new Date().toISOString().slice(0, 10)}`

  if (kind === 'csv') {
    exportCsv(data, `${filenameBase}.csv`)
  } else if (kind === 'excel') {
    exportExcel(data, `${filenameBase}.xlsx`)
  } else if (kind === 'pdf') {
    exportPdf(data, `${filenameBase}.pdf`)
  }
}

function exportCsv(data, filename) {
  const header = [
    'ID συναλλαγής',
    'Ονοματεπώνυμο',
    'Ημερομηνία φόρτισης',
    'Ποσό φόρτισης',
    'Κατάσταση'
  ]

  const rows = data.map((r) => [
    r.id,
    r.name,
    r.datetime,
    r.amount,
    r.status
  ])

  const escape = (val) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`

  const csvContent = [header, ...rows]
      .map((row) => row.map(escape).join(';'))
      .join('\r\n')

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;'
  })
  const url = URL.createObjectURL(blob)


  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function exportExcel(data, filename) {
  const header = [
    'ID συναλλαγής',
    'Ονοματεπώνυμο',
    'Ημερομηνία φόρτισης',
    'Ποσό φόρτισης',
    'Κατάσταση'
  ]

  const rows = data.map((r) => [
    r.id,
    r.name,
    r.datetime,
    r.amount,
    r.status
  ])

  const ws = XLSX.utils.aoa_to_sheet([header, ...rows])
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Ιστορικό')

  XLSX.writeFile(wb, filename)
}

function exportPdf(data, filename) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4'
  })

  doc.addFileToVFS('Roboto-normal.ttf', RobotoNormal)
  doc.addFont('Roboto-normal.ttf', 'Roboto', 'normal')
  doc.setFont('Roboto', 'normal')

  doc.setFontSize(14)
  doc.text('Ιστορικό Φορτίσεων', 40, 40)

  autoTable(doc, {
    startY: 60,
    head: [[
      'ID συναλλαγής',
      'Ονοματεπώνυμο',
      'Ημερομηνία φόρτισης',
      'Ποσό φόρτισης',
      'Κατάσταση'
    ]],
    body: data.map((r) => [
      r.id,
      r.name,
      r.datetime,
      r.amount,
      r.status
    ]),
    styles: {
      font: 'Roboto',
      fontSize: 9
    },
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: 255
    },
    margin: { left: 40, right: 40 }
  })

  doc.save(filename)
}

</script>
