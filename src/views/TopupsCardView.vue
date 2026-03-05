<template>
  <section class="flex flex-col h-full w-full bg-[#f5f7fb] text-gray-800 px-6 lg:px-8 py-6">
    <header class="mb-4 flex items-center justify-between">
      <div>
        <h1 class="text-xl font-semibold">Φόρτιση κάρτας</h1>
        <p class="text-sm text-gray-500">Φόρτισε τις ήδη υπάρχουσες κάρτες</p>
      </div>
      <Buttons variant="secondary" size="sm" @click="handleBack">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>
    </header>
    <div class="bg-white border border-gray-200 rounded-3xl shadow-sm p-4 sm:p-5">
      <div class="flex flex-wrap items-center gap-2 mb-4">
        <button
            class="px-3 py-1.5 text-xs sm:text-sm transition"
            :class="!bulkMode
        ? 'text-sky-700 border-b border-sky-600 font-semibold'
        : 'text-gray-700 border-b border-transparent'"
            @click="exitBulkToList"
        >
          Φόρτιση κάρτας από την λίστα δικαιούχων
        </button>

        <button
            class="px-3 py-1.5 text-xs sm:text-sm transition"
            :class="bulkMode
        ? 'text-sky-700 border-b border-sky-600 font-semibold'
        : 'text-gray-700 border-b border-transparent'"
            @click="enableBulk"
        >
          Μαζική φόρτιση
        </button>
      </div>
      <p class="text-sm mb-3 text-gray-400">Επίλεξε δικαιούχο/ους από τη λίστα για να φορτίσεις την κάρτα του/τους.</p>
      <div v-if="mode === 'list'">
        <div class="flex flex-col lg:flex-row lg:items-center  gap-3 mb-3 w-full">
          <button
              class="px-3 py-1.5 text-xs sm:text-sm rounded-xl transition"
              :class="cardsTab === 'all'
            ? 'bg-[#eef6ff] text-sky-700 '
            : 'bg-gray-200 text-gray-700 border-gray-200'"
              @click="cardsTab = 'all'"
          >
            Όλες οι κάρτες
          </button>

          <button
              class="px-3 py-1.5 text-xs sm:text-sm rounded-xl  transition"
              :class="cardsTab === 'new'
            ? 'bg-[#eef6ff] text-sky-700'
            : 'bg-gray-200 text-gray-700 border-gray-200'"
              @click="cardsTab = 'new'"
          >
            Νεοεκδοθείσες κάρτες
          </button>
        </div>

        <div class="flex flex-col lg:flex-row md:items-center gap-3 mb-4 justify-between">
          <div class="w-full md:max-w-md">
            <Input
                v-model="search"
                type="text"
                placeholder="Αναζήτησε δικαιούχο…"
                size="md"
            >
              <template #iconLeft>
                <RiSearchLine
                    class="w-4 h-4 text-gray-400"
                />
              </template>
            </Input>
          </div>


          <div class="flex lg:flex-row flex-col items-center gap-2 w-full">
            <input
                v-model="dateFrom"
                type="date"
                class="text-sm border border-gray-300 bg-white rounded-lg px-2 py-2 outline-none focus:ring-2 focus:ring-indigo-200 w-full"
            />
            <input
                v-model="dateTo"
                type="date"
                class="text-sm border border-gray-300 bg-white rounded-lg px-2 py-2 outline-none focus:ring-2 focus:ring-indigo-200 w-full"
            />
          </div>
        </div>

        <div
            v-if="filteredRows.length"
            class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <DataTable
              :columns="topupColumns"
              :items="filteredRows"
              rowKey="id"
              emptyMessage="Δεν βρέθηκαν αποτελέσματα για τα φίλτρα που επέλεξες."
              v-model:page="page"
              :pageSize="10"
          >
            <template #thead>
              <tr class="bg-gray-50 text-gray-500 text-xs">
                <th class="w-10 p-3 border-r border-gray-200 align-middle">
                  <input
                      type="checkbox"
                      class="h-4 w-4 cursor-pointer"
                      :checked="allVisibleChecked"
                      @change="toggleCheckAll(($event.target as HTMLInputElement).checked)"
                  />
                </th>

                <th class="p-3 text-left border-r border-gray-200">
                  ΑΦΜ
                </th>

                <th class="p-3 text-left border-r border-gray-200">
                  Ονοματεπώνυμο
                </th>

                <th class="p-3 text-left border-r border-gray-200">
                  Τελευταία φόρτιση
                </th>

                <th class="p-3 text-left border-r border-gray-200">
                  Ποσό φόρτισης
                </th>

                <th class="p-3 text-right w-14">
                  Ιστορικό
                </th>
              </tr>
            </template>

            <template #row="{ item }">
              <td class="p-3 border-r border-gray-200 align-middle">
                <input
                    type="checkbox"
                    v-model="item.selected"
                    class="h-4 w-4 cursor-pointer"
                />
              </td>

              <td class="p-3 font-mono text-gray-900">
                {{ item.afm || '—' }}
              </td>

              <td class="p-3 text-gray-900">
                {{ item.name }}
              </td>

              <td class="p-3 text-gray-700">
                <div class="gap-4">
          <span
              class="whitespace-pre w-full flex items-center"
              v-if="item.lastTopupAmount !== null"
          >
            {{ formatDate(item.lastTopupDate) }} – {{ formatCurrency(item.lastTopupAmount) }}

            <button
                class="ml-2 inline-flex items-center justify-center w-6 h-6 rounded-xl hover:bg-blue-200"
                :title="'Χρήση τελευταίου ποσού ' + formatCurrency(item.lastTopupAmount)"
                @click="copyLastAmount(item)"
            >
              <RiMoneyEuroCircleLine class="w-5 h-5 text-gray-600" />
            </button>
          </span>

                  <span v-else>-</span>
                </div>
              </td>

              <td class="p-3 text-gray-900">
                <div class="flex items-center gap-2">
                  <input
                      v-model.number="item.amount"
                      type="text"
                      min="0"
                      step="0.01"
                      placeholder="0€"
                      class="text-sm px-3 py-2 outline-none focus:ring-2 border border-gray-200 rounded-lg bg-white focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed w-full"
                      :disabled="item.isNewCard && item.lastTopupAmount === null && item.selected === false"
                  />
                </div>
              </td>

              <td class="p-3 text-center text-gray-700">
                <button
                    class="inline-flex items-center justify-center w-5 h-5 disabled:opacity-40 disabled:cursor-not-allowed"
                    :disabled="item.lastTopupAmount === null"
                    :title="'Επικόλληση ποσού ' + (item.lastTopupAmount !== null ? formatCurrency(item.lastTopupAmount) : '')"
                >
                  <RiRestartLine />
                </button>
              </td>
            </template>
          </DataTable>
        </div>



        <div v-else class="flex items-center justify-center py-16">
          <div class="text-center">
            <p class="text-sm text-gray-500">
              Δεν βρέθηκαν αποτελέσματα για τα φίλτρα που επέλεξες.
            </p>
          </div>
        </div>

        <div
            class="mt-4 flex flex-col sm:items-center justify-between gap-3 "
            v-if="filteredRows.length"
        >

        <div v-if="bulkMode" class="w-full  p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="flex items-center gap-3 border border-gray-200 rounded-lg p-3 min-h-[56px]">
              <RiUserFollowLine class="w-7 h-7 shrink-0" />
              <div class="flex items-center justify-between w-full">
                <p class="text-sm text-gray-600 leading-none">Επιλεγμένοι δικαιούχοι</p>
                <p class="text-2xl font-semibold leading-none">{{ selectedCount }}</p>
              </div>
            </div>

            <div class="flex items-center gap-3 ">
              <div class="flex-1">
                <div class="flex items-center gap-3 border border-gray-200 rounded-lg p-3">
                  <RiHandCoinLine class="w-7 h-7"/>
                  <span class=" text-xs">Ποσό φόρτισης για κάθε δικαιούχο</span>
                  <input
                      v-model.number="bulkAmount"
                      type="text"
                      min="0"
                      step="0.01"
                      placeholder="0€"
                      class="w-full text-sm px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col lg:flex-row items-center justify-between w-full gap-2">
            <button
                class="w-full lg:w-auto px-4 py-2 text-sm rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50"
                @click="clearAll"
            >
              Καθαρισμός
            </button>

            <div class="flex  lg:flex-row flex-col w-full lg:w-auto gap-2 justify-end">
              <Buttons
                  variant="secondary"
                  size="sm"
                  class="w-full lg:w-auto"
                  :disabled="selectedCount === 0"
                  @click="saveDraft"
              >
                Προσωρινή αποθήκευση
                <RiSaveLine class="w-4 h-4 inline-block" />
              </Buttons>

              <Buttons
                  variant="primary"
                  size="sm"
                  class="w-full lg:w-auto"
                  :disabled="!canSubmit"
                  @click="openConfirm"
              >
                Φόρτιση
                <RiHandCoinLine class="w-4 h-4 inline-block" />
              </Buttons>
            </div>
          </div>

        </div>
      </div>


      <div v-else class="text-center text-gray-500 py-16">
        <p class="text-sm">
          Η λειτουργία δεν είναι διαθέσιμη στην προεπισκόπηση.
        </p>
      </div>
    </div>

    <transition name="fade">
      <div
          v-if="showInfoModal"
          class="fixed inset-0 z-50 flex items-start justify-end pt-4 md:pt-8 pr-2 md:pr-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
      >
        <div class="absolute inset-0 bg-black/40" @click="showInfoModal = false"></div>

        <div
            class="relative z-10 w-[94%] sm:w-[90%] md:w-[80%] max-w-3xl rounded-2xl bg-sky-100 p-4 sm:p-5 md:p-6 shadow-2xl border border-sky-600 mx-auto md:mx-0"
        >
          <button
              class="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              @click="showInfoModal = false"
          >
            <RiCloseLine class="w-5 h-5 cursor-pointer" />
          </button>

          <div class="flex items-start gap-3 flex-wrap break-words">
            <div class="shrink-0 flex justify-center w-9 h-9 rounded-full bg-sky-100">
              <RiInformationLine class="w-5 h-5 text-sky-700" />
            </div>

            <div class="flex-1 min-w-[200px]">
              <h1 class="font-bold text-gray-900 mb-1 text-base sm:text-lg">Χρήσιμη σημείωση</h1>

              <ul class="text-sm text-gray-700 space-y-3 leading-relaxed">
                <li class="flex items-start gap-2 flex-wrap break-words lg:text-sm text-xs">
                  <span class="mt-0.5 text-sky-700 shrink-0">·</span>
                  <span class="flex gap-1 flex-wrap break-words">
                <strong>Κέρδισε χρόνο</strong> επαναλαμβάνοντας την τελευταία σου φόρτιση
                <RiMoneyEuroCircleLine class="w-5 h-5 shrink-0" />
                απευθείας από τον πίνακα.
              </span>
                </li>

                <li class="flex items-start gap-2 flex-wrap break-words lg:text-sm text-xs">
                  <span class="mt-0.5 text-sky-700 shrink-0">·</span>
                  <span class="flex-1 flex-wrap break-words">
                <strong>Φόρτισε κάρτες πιο γρήγορα</strong> με το ίδιο ποσό, μέσω του tab Μαζικής φόρτισης.
              </span>
                </li>

                <li class="flex items-start gap-2 flex-wrap break-words lg:text-sm text-xs">
                  <span class="mt-0.5 text-sky-700 shrink-0">·</span>
                  <span class="flex-1 flex-wrap break-words">
                <strong>Αυτοματοποίησε τη διαδικασία</strong> επαναλαμβάνοντας όλες τις φορτίσεις του
                προηγούμενου μήνα από το
                <router-link
                    to="/history/topups"
                    class="text-sky-700 underline hover:no-underlineεε"
                >ιστορικό φορτίσεων</router-link
                >.
              </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </transition>


    <transition name="fade">
      <div v-if="confirmOpen" class="fixed inset-0 z-50 flex items-center justify-center">
        <div class="absolute inset-0 bg-black/50" @click="closeSuccess"></div>
        <div role="dialog" aria-modal="true"
             class="relative z-10 md:min-w-96 min-w-80 max-w-lg rounded-2xl bg-white p-5 shadow-xl">
          <button class="absolute right-3 top-3 text-gray-500 hover:text-gray-700" @click="closeSuccess">
            <RiCloseLine class="w-5 h-5"/>
          </button>
          <img src="/public/WebERP.png" alt="webErp" class="th-modal-img mx-auto block"
          />
          <div class="text-center mb-4">
            <p class="font-semibold">Η συνολική αξία της φόρτισης </p>
            <p class="font-semibold">είναι {{ formatCurrency(totalSelectedAmount) }}</p>
            <p class="text-sm">Είσαι σίγουρος ότι θες να προχωρήσεις;</p>
          </div>
          <div class="mt-5 flex items-center justify-center gap-3">
            <Buttons
                variant="secondary"
                size="md"
                class="w-full whitespace-nowrap"
                @click="confirmOpen = false"
            >
              Ακύρωση
            </Buttons>
            <Buttons
                variant="primary"
                size="md"
                class="w-full whitespace-nowrap"
                @click="confirmTopup"
            >
              Οριστικοποίηση φόρτισης
            </Buttons>
          </div>
        </div>
      </div>
    </transition>

    <transition name="fade">
      <div v-if="leaveOpen" class="fixed inset-0 z-50 flex items-center justify-center">
        <div class="absolute inset-0 bg-black/50"></div>
        <button class="absolute right-3 top-3 text-gray-500 hover:text-gray-700" @click="closeSuccess">
          <RiCloseLine class="w-5 h-5"/>
        </button>
        <div role="dialog" aria-modal="true"
             class="relative z-10 w-[92%] max-w-md rounded-2xl bg-white p-5 shadow-xl text-center">
          <img
              src="/public/Warning%202.png"
              alt="Warning"
              class="th-modal-img mx-auto block"
          />
          <p class=" text-gray-700 text-sm font-semibold mb-4">Αν αποχωρήσεις από τη <br/> σελίδα, οι αλλαγές που <br/>
            έκανες δεν θα αποθηκευτούν</p>
          <p class="text-xs">Πώς θα ήθελες να συνεχίσεις;</p>
          <div class="mt-5 flex items-center justify-center gap-3">
            <Buttons
                variant="secondary"
                size="md"
                class="w-full whitespace-nowrap"
                @click="leaveOpen = false"
            >
              Παραμονή στην σελίδα
            </Buttons>
            <Buttons
                variant="primary"
                size="md"
                class="w-full whitespace-nowrap"
                @click="confirmLeave"
            >
              Έξοδος από την σελίδα
            </Buttons>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import {ref, computed, reactive, watch,onMounted} from 'vue'
import {
  RiArrowGoBackLine,
  RiSearchLine,
  RiRestartLine,
  RiSaveLine,
  RiHandCoinLine,
  RiUserFollowLine, RiCloseLine, RiMoneyEuroCircleLine,RiInformationLine
} from '@remixicon/vue'
import historyData from '@/data/history.json'
import Input from '@/components/Input.vue'
import DataTable from '@/components/DataTable.vue'


import {useRouter} from 'vue-router'
import Buttons from "@/components/Buttons.vue";
import { useTopupStore } from '@/stores/topup'
import { useUIStore } from '@/stores/ui'
import { useBeneficiaryStore } from '@/stores/beneficiary'

type HistoryItem = {
  id: string;
  name: string;
  datetime: string;
  amount: number;
  status: 'success' | 'failed';
  groupKey: string;
  afm?: string
}
type Row = {
  id: string;
  afm: string;
  name: string;
  lastTopupDate: string | null;
  lastTopupAmount: number | null;
  isNewCard: boolean;
  amount: number | null;
  selected: boolean
}

const router = useRouter()
const topupStore = useTopupStore()
const uiStore = useUIStore()
const beneficiaryStore = useBeneficiaryStore()

const mode = ref<'list' | 'file' | 'bulk'>('list')
const bulkMode = ref(false)
const bulkAmount = ref<number | null>(null)
const showSelectedOnly = ref(false)
const cardsTab = ref<'all' | 'new'>('all')
const search = ref('')
const dateFrom = ref<string>('')
const dateTo = ref<string>('')
const confirmOpen = ref(false)
const leaveOpen = ref(false)
const dirty = ref(false)
const showSuccess = ref(false)
const showInfoModal = ref(false)
const page = ref(1)
const pageSize = 10


onMounted(() => {
  showInfoModal.value = true
})

function buildRowsFromHistory(items: HistoryItem[]): Row[] {
  const map = new Map<string, HistoryItem[]>()
  for (const it of items) {
    const key = it.name
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(it)
  }
  const arr: Row[] = []
  
  for (const [name, list] of map.entries()) {
    const latest = [...list].sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime())[0]
    arr.push({
      id: latest.id,
      afm: latest.afm || '',
      name,
      lastTopupDate: latest.datetime,
      lastTopupAmount: latest.amount ?? null,
      isNewCard: false,
      amount: null,
      selected: false
    })
  }
  
  const beneficiariesWithCards = beneficiaryStore.beneficiaries.filter(b => b.cardNumber)
  for (const ben of beneficiariesWithCards) {
    const fullName = `${ben.firstName} ${ben.lastName}`
    if (!map.has(fullName)) {
      const beneficiaryTopups = topupStore.topups.filter(t => t.afm === ben.afm)
      const latestTopup = beneficiaryTopups.length > 0 
        ? beneficiaryTopups.sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime())[0]
        : null
      
      arr.push({
        id: ben.id,
        afm: ben.afm,
        name: fullName,
        lastTopupDate: latestTopup?.datetime || null,
        lastTopupAmount: latestTopup?.amount || null,
        isNewCard: true,
        amount: null,
        selected: false
      })
    }
  }
  
  return arr
}

const rows = reactive<Row[]>(buildRowsFromHistory((historyData as { rows: HistoryItem[] }).rows))

watch([() => beneficiaryStore.beneficiaries.length, () => topupStore.topups.length], () => {
  const newRows = buildRowsFromHistory((historyData as { rows: HistoryItem[] }).rows)
  rows.splice(0, rows.length, ...newRows)
})

watch(rows, () => {
  dirty.value = true
}, {deep: true})

watch(bulkAmount, (v) => {
  rows.forEach(r => {
    if (r.selected) r.amount = v ?? null
  })
})


function exitBulkToList() {
  bulkMode.value = false
  mode.value = 'list'
  showSelectedOnly.value = true
}

const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  const fromTs = dateFrom.value ? new Date(dateFrom.value + 'T00:00:00').getTime() : null
  const toTs = dateTo.value ? new Date(dateTo.value + 'T23:59:59').getTime() : null

  return rows.filter(r => {
    const matchesSearch = !q || r.name.toLowerCase().includes(q) || r.afm.includes(q)
    const matchesTab = cardsTab.value === 'all' ? true : r.isNewCard
    const ts = r.lastTopupDate ? new Date(r.lastTopupDate).getTime() : null
    const fromOK = fromTs === null || (ts !== null && ts >= fromTs)
    const toOK = toTs === null || (ts !== null && ts <= toTs)
    const matchesSelected = !showSelectedOnly.value || r.selected
    return matchesSearch && matchesTab && fromOK && toOK && matchesSelected
  })
})



const allVisibleChecked = computed(
    () => filteredRows.value.length > 0 && filteredRows.value.every(r => r.selected)
)
const selectedCount = computed(() => rows.filter(r => r.selected).length)
const totalSelectedAmount = computed(() => rows.reduce((s, r) => s + (r.selected && r.amount ? r.amount : 0), 0))
const canSubmit = computed(() => rows.some(r => r.selected) && rows.every(r => !r.selected || (r.amount !== null && r.amount > 0)))
const breakdown = computed(() => rows.filter(r => r.selected && r.amount !== null))

const topupColumns = [
  { key: 'select', label: '' },
  { key: 'afm', label: 'ΑΦΜ' },
  { key: 'name', label: 'Ονοματεπώνυμο' },
  { key: 'lastTopup', label: 'Τελευταία φόρτιση' },
  { key: 'amount', label: 'Ποσό φόρτισης' },
  { key: 'history', label: 'Ιστορικό' }
]



watch([search, cardsTab, dateFrom, dateTo, showSelectedOnly], () => {
  page.value = 1
})


function toggleCheckAll(checked: boolean) {
  filteredRows.value.forEach(r => (r.selected = checked))
}

function copyLastAmount(r: Row) {
  if (r.lastTopupAmount !== null) r.amount = r.lastTopupAmount
}

function clearAll() {
  rows.forEach(r => {
    r.selected = false
  });
  resetFilters()
}

function resetFilters() {
  search.value = '';
  dateFrom.value = '';
  dateTo.value = '';
  cardsTab.value = 'all';
  bulkMode.value = false;
  bulkAmount.value = null;
  showSelectedOnly.value = false
}

function saveDraft() {
  const draft = rows.filter(r => r.selected).map(r => ({name: r.name, afm: r.afm, amount: r.amount}));
  console.log('Draft saved', draft);
  alert('Αποθηκεύτηκε προσωρινά.')
}

function openConfirm() {
  if (!canSubmit.value) return;
  confirmOpen.value = true
}

async function confirmTopup() {
  if (!canSubmit.value) return
  
  try {
    const payload = rows.filter(r => r.selected && r.amount).map(r => ({
      name: r.name,
      afm: r.afm,
      amount: r.amount as number
    }))
    
    console.log('Submit topup', payload)
    
    // Save to topup store
    await topupStore.createBulkTopups(payload)
    
    // Show success notification
    uiStore.showSuccess(
      `Επιτυχής φόρτιση ${payload.length} ${payload.length === 1 ? 'κάρτας' : 'καρτών'}`
    )
    
    confirmOpen.value = false
    dirty.value = false
    
    // Navigate to history page
    router.push('/history/topups')
  } catch (error: any) {
    uiStore.showError(error.message || 'Σφάλμα κατά τη φόρτιση')
  }
}

function handleBack() {
  if (dirty.value) {
    leaveOpen.value = true
  } else {
    router.push('/cards')
  }
}

function confirmLeave() {
  leaveOpen.value = false;
  dirty.value = false;
  router.push('/cards')
}

function enableBulk() {
  bulkMode.value = true
  filteredRows.value.forEach(r => (r.selected = true))
  showSelectedOnly.value = false
}


function formatCurrency(n: number | null) {
  if (n == null) return '-';
  return new Intl.NumberFormat('el-GR', {style: 'currency', currency: 'EUR'}).format(n)
}

function closeSuccess() {
  showSuccess.value = false
}

function formatDate(iso: string | null) {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleDateString('el-GR')
}
</script>
