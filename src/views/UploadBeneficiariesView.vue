<template>
  <section class="flex flex-col h-full w-full bg-[#f5f7fb] text-gray-800 px-6 sm:px-8 py-6">
    <div class="flex items-start justify-between mb-4">
      <div>
        <h1 class="text-[18px] font-semibold">
          {{ mode === 'upload' ? 'Προσθήκη Νέων Δικαιούχων' : 'Προσθήκη Δικαιούχων' }}
        </h1>
        <p class="text-xs text-gray-500 mt-0.5">
          {{
            mode === 'upload'
                ? 'Προσθήκη νέων δικαιούχων στην εταιρεία σου'
                : 'Προσθήκη νέων δικαιούχων στην εταιρεία σου'
          }}
        </p>
      </div>

      <Buttons variant="secondary" size="sm" @click="handleBack">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>

    </div>

    <div class="bg-white border border-gray-200 rounded-2xl shadow-sm">
      <template v-if="mode === 'upload'">
        <div class="px-4 sm:px-6 py-4 border-b border-gray-100">
          <h2 class="text-sm font-semibold text-gray-800">Ανέβασμα αρχείου</h2>
          <p class="text-xs text-gray-500">
            Ανέβασε το αρχείο σου για να καταχωρίσεις νέο δικαιούχο στην πλατφόρμα
          </p>
        </div>

        <div v-if="uploading" class="flex flex-col items-center justify-center py-16">
          <div class="relative w-24 h-24 mb-4">
            <svg class="w-24 h-24 rotate-[-90deg]" viewBox="0 0 100 100">
              <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#E5E7EB"
                  stroke-width="8"
                  fill="none"
              />
              <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#2563eb"
                  stroke-width="8"
                  stroke-linecap="round"
                  fill="none"
                  :stroke-dasharray="circumference"
                  :stroke-dashoffset="dashOffset"
              />
            </svg>
            <div class="absolute inset-0 grid place-items-center">
              <div class="text-center">
                <div class="text-[13px] font-semibold text-[#2563eb]">
                  {{ progress }}%
                </div>
<!--                <div class="text-[10px] text-gray-400 -mt-1">πρόοδος</div>-->
              </div>
            </div>
          </div>

          <p class="text-sm text-gray-600 mb-4">
            Το αρχείο ανεβαίνει, παρακαλώ περιμένετε…
          </p>

          <Buttons
              variant="secondary"
              size="sm"
              @click="cancelUpload"
          >
            <template #icon-right>
              <RiCloseLine class="w-4 h-4" />
            </template>
            Ακύρωση
          </Buttons>

        </div>

        <div v-else class="p-4 sm:p-6">
          <div class="space-y-3 mb-4">
            <div
                v-for="f in files"
                :key="f.id"
                class="flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-3"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="shrink-0 grid place-items-center w-8 h-8 text-gray-600">
                  <RiFileExcelLine class="w-5 h-5"/>
                </div>

                <div class="min-w-0">
                  <button
                      class="text-sm text-[#2563eb] hover:underline truncate max-w-[360px] text-left"
                      @click="toggleSelect(f.id)"
                  >
                    {{ f.name }}
                  </button>
                  <div class="text-[11px] text-gray-400">
                    {{ formatSize(f.size) }}
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <Buttons
                    variant="secondary"
                    size="sm"
                    class="whitespace-nowrap"
                    @click="removeFile(f.id)"
                >
                  Διαγραφή
                  <RiDeleteBinLine class="w-4 h-4" />
                </Buttons>


                <input
                    type="checkbox"
                    class="w-4 h-4 accent-[#2563eb] cursor-pointer"
                    :checked="selectedIds.has(f.id)"
                    @change="toggleSelect(f.id)"
                    :title="selectedIds.has(f.id) ? 'Αποεπιλογή' : 'Επιλογή'"
                />
              </div>
            </div>
          </div>

          <div v-if="files.length" class="flex items-center justify-between mb-3">
            <p class="text-[12px] text-gray-500">
              {{
                files.length > 1
                    ? 'Επιλέξτε τα αρχεία που θέλετε και πατήστε “Επικύρωση”.'
                    : 'Επιλέξτε το αρχείο και πατήστε “Επικύρωση”.'
              }}
            </p>

            <Buttons
                variant="primary"
                size="sm"
                :disabled="selectedIds.size === 0"
                @click="goPreview"
            >
              Επικύρωση
              <RiCheckLine class="w-4 h-4" />
            </Buttons>

          </div>

          <div
              class="rounded-xl border-2 border-dashed border-[#9ec5ff] bg-[#eaf3ff] text-center"
              :class="isDragging ? 'bg-[#dbeafe]' : ''"
              @dragenter.prevent="isDragging = true"
              @dragover.prevent
              @dragleave.prevent="isDragging = false"
              @drop.prevent="handleDrop"
          >
            <label
                for="fileInput"
                class="flex flex-col items-center justify-center gap-2 py-10 cursor-pointer"
            >
              <div class="text-[#2563eb]">
                <RiUpload2Line class="w-10 h-10"/>
              </div>

              <p class="text-sm font-semibold text-gray-700">
                Σύρε ένα αρχείο εδώ για να το ανεβάσεις
              </p>

              <p class="text-[11px] text-gray-500">
                Εναλλακτικά,
                <span class="text-indigo-600 underline">ανέβασε</span>
                από τον υπολογιστή σου
              </p>
            </label>

            <input
                id="fileInput"
                type="file"
                class="hidden"
                multiple
                @change="handleFileSelect"
            />
          </div>
        </div>
      </template>

      <template v-else>
        <div class="px-4 sm:px-6 py-4 border-b border-gray-100">
          <h2 class="text-sm font-semibold text-gray-800">
            Προεπισκόπηση αρχείου "{{ previewFileName }}"
          </h2>
          <p class="text-[11px] text-gray-500">
            Παρακάτω μπορείς να δεις και να επεξεργαστείς τα στοιχεία των δικαιούχων που πρόκειται να προστεθούν
          </p>
        </div>

        <div class="px-4 sm:px-6 py-4" v-if="errorGroups.length > 0">
          <div class="rounded-lg border border-red-300  text-[12px] text-gray-800 overflow-hidden">

            <button
                class="w-full flex items-start justify-between gap-4 px-3 py-2 text-left bg-[#fdecec] border-b border-red-200"
                @click="showErrors = !showErrors"
            >
      <span class="text-[13px] font-semibold text-gray-800">
        Υπάρχουν σφάλματα στις παρακάτω εγγραφές:
      </span>

              <span
                  class="shrink-0 text-gray-700 text-xs flex items-center"
                  :class="showErrors ? 'rotate-180' : ''"
              >
        <svg
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </span>
            </button>

            <div v-if="showErrors" class="px-3 py-3 leading-relaxed">
              <div class="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-gray-800">
                <div
                    v-for="group in errorGroups"
                    :key="group.reason"
                    class="flex items-start"
                >
                  <span class="mr-1">•</span>
                  <span>
            Οι εγγραφές
            {{ group.ids.join(', ') }}
            παρουσιάζουν σφάλμα:
            <span class="font-semibold uppercase">{{ group.reason }}</span>
          </span>
                </div>
              </div>

              <div class="text-[11px] text-gray-600 mt-3">
                Πριν προχωρήσεις στην καταχώριση των δικαιούχων, παρακαλούμε να διορθώσεις τα παραπάνω σφάλματα
              </div>
            </div>

          </div>
        </div>


        <div class="px-4 sm:px-6">
          <div class="flex flex-col  lg:justify-between gap-3 mb-3">
            <div class="w-full">
              <Input
                  v-model="searchTerm"
                  type="text"
                  size="md"
                  placeholder="Αναζήτησε δικαιούχο, χρησιμοποιώντας λέξεις κλειδιά όπως ΑΦΜ ή Ονοματεπώνυμο"
              >
                <template #iconLeft>
                  <RiSearchLine class="w-4 h-4 text-gray-400" />
                </template>
              </Input>
            </div>


            <div class="flex flex-wrap items-center gap-2 text-xs text-gray-700">
              <button
                  class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium"
                  :class="filterMode === 'all'
                            ? 'bg-[#eef6ff] text-sky-600'
                            : 'bg-gray-200 text-gray-800 border-gray-300'"
                  @click="filterMode = 'all'"
              >
                Όλες οι εγγραφές
              </button>

              <button
                  class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium"
                  :class="filterMode === 'errors'
                            ? 'bg-[#eef6ff] text-sky-600'
                            : 'bg-gray-200 text-gray-800 border-gray-300'"
                  @click="filterMode = 'errors'"
              >
                Εγγραφές με διόρθωση
              </button>
            </div>
          </div>
        </div>


        <div class="px-4 sm:px-6 pb-4">
          <div class="overflow-x-auto border border-gray-200 rounded-lg">
            <div class="overflow-x-auto border border-gray-200 rounded-lg">
              <table
                  v-if="filteredRows.length > 0"
                  class="min-w-full text-[12px] text-gray-800"
              >
                <thead class="bg-gray-50 text-gray-600  text-[11px] border-b border-gray-200">
                <tr>
                  <th class="px-3 py-2 text-left border-r border-gray-200">
                    <input
                        type="checkbox"
                        class="w-4 h-4 accent-[#2563eb] cursor-pointer"
                        v-model="allSelected"
                    />
                  </th>

                  <th class="px-3 py-2 text-left border-r border-gray-200">Α/Α</th>
                  <th class="px-3 py-2 text-left border-r border-gray-200">ΑΦΜ</th>
                  <th class="px-3 py-2 text-left border-r border-gray-200">ΑΔΤ</th>
                  <th class="px-3 py-2 text-left border-r border-gray-200">Ονοματεπώνυμο</th>
                  <th class="px-3 py-2 text-left border-r border-gray-200">Κινητό Τηλέφωνο</th>
                  <th class="px-3 py-2 text-left border-r border-gray-200">Ημερομηνία Γέννησης</th>
                  <th class="px-3 py-2 text-left">Ενέργειες</th>
                </tr>
                </thead>

                <tbody>
                <tr
                    v-for="row in filteredRows"
                    :key="row.id"
                    :class="[
          'border-b border-gray-200',
          row.hasError ? 'bg-red-50 text-red-700' : 'bg-white'
        ]"
                >
                  <td class="px-3 py-2 border-r border-gray-200">
                    <input
                        type="checkbox"
                        class="w-4 h-4 accent-[#2563eb] cursor-pointer"
                        :checked="selectedRowIds.has(row.id)"
                        @change="toggleRowSelection(row.id)"
                    />
                  </td>

                  <td class="px-3 py-2 border-r border-gray-200 font-medium"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.id }}
                  </td>
                  <td class="px-3 py-2 border-r border-gray-200"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.afm }}
                  </td>
                  <td class="px-3 py-2 border-r border-gray-200"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.adt }}
                  </td>
                  <td class="px-3 py-2 border-r border-gray-200"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.fullName }}
                  </td>
                  <td class="px-3 py-2 border-r border-gray-200"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.mobile }}
                  </td>
                  <td class="px-3 py-2 border-r border-gray-200"
                      :class="row.hasError ? 'text-red-700' : 'text-gray-800'">
                    {{ row.birthDate }}
                  </td>

                  <td class="px-3 py-2">
                    <div class="flex items-center gap-3 text-gray-500">
                      <button class="hover:text-gray-700" title="Επεξεργασία">
                        <RiEditLine class="w-5 h-5"/>
                      </button>
                      <button class="hover:text-gray-700" title="Διαγραφή">
                        <RiDeleteBinLine class="w-5 h-5"/>
                      </button>
                    </div>
                  </td>
                </tr>
                </tbody>
              </table>

              <div
                  v-else
                  class="flex flex-col items-center justify-center py-16 text-center text-gray-500 text-[13px] bg-white rounded-lg"
              >
                Δεν βρέθηκαν αποτελέσματα
              </div>
            </div>


            <div
                class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white px-4 py-3 text-[12px]">
              <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                <div class="flex items-center gap-2">
                  <span class="text-gray-700 font-medium">Αυτόματη παροχή κάρτας στους επιλεγμένους</span>
                    <div class="th-period">
                      <button
                          class="th-pill"
                          :class="period === '15d' ? 'th-pill--active' : ''"
                          @click="period = '15d'"
                          :aria-pressed="period === '15d'"
                      >
                        ΟΧΙ
                      </button>
                      <button
                          class="th-pill"
                          :class="period === 'month' ? 'th-pill--active' : ''"
                          @click="period = 'month'"
                          :aria-pressed="period === 'month'"
                          title="Επιλέγοντας “NAI” παραγγέλνεις νέες κάρτες στους δικαιούχους που θα προσθέσεις."
                      >
                        ΝΑΙ
                      </button>
                    </div>
                </div>
              </div>

              <div class="flex justify-end">
                <Buttons
                    variant="primary"
                    size="sm"
                    :disabled="!allRowsValid"
                    @click="openSuccessModal"
                    :title="!allRowsValid ? 'Υπάρχουν εγγραφές με σφάλματα στον πίνακα' : ''"
                >
                  Επαλήθευση και Προσθήκη
                  <span v-if="selectedCount">({{ selectedCount }})</span>
                  <RiCheckLine class="w-4 h-4" />
                </Buttons>



              </div>

            </div>
          </div>
        </div>
        <div v-if="showSuccess" class="fixed inset-0 z-50 flex items-center justify-center">
          <div class="absolute inset-0 bg-black/40" @click="closeSuccess"></div>

          <div class="relative bg-white rounded-2xl md:min-w-96 min-w-80  shadow-xl  max-w-md p-6">
            <button class="absolute right-3 top-3 text-gray-500 hover:text-gray-700" @click="closeSuccess">
              <RiCloseLine class="w-5 h-5" />
            </button>

            <div class="mx-auto mb-3 grid place-items-center">
              <img
                  src="/public/Success%202.png"
                  alt="Success"
                  class="th-modal-img mx-auto block"
              />
            </div>

            <h3 class="text-center text-[15px] font-semibold text-gray-800 mb-1">
              Επιβεβαίωση προσθήκης δικαιούχων
            </h3>
            <p class="text-center text-[13px] text-gray-500 mb-5">
              Θα προστεθούν οι επιλεγμένοι δικαιούχοι
              <span v-if="selectedCount">({{ selectedCount }})</span>.
              Θέλεις να συνεχίσεις;
            </p>

            <div class="flex items-center justify-center gap-2 w-full">
              <Buttons
                  variant="secondary"
                  size="sm"
                  class="w-full"
                  @click="closeSuccess"
              >
                Άκυρο
              </Buttons>

              <Buttons
                  variant="primary"
                  size="sm"
                  class="w-full"
                  @click="confirmAdd"
              >
                Συνέχεια
              </Buttons>
            </div>

          </div>
        </div>

      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import {ref, computed, onUnmounted, watch} from 'vue'
import * as XLSX from 'xlsx'
import {
  RiUpload2Line,
  RiFileExcelLine,
  RiDeleteBinLine,
  RiCloseLine,
  RiCheckLine,
  RiArrowGoBackLine, RiEditLine, RiSearchLine
} from '@remixicon/vue'
import {useRouter} from 'vue-router'
import Buttons from "@/components/Buttons.vue";
import Input from "@/components/Input.vue";
import { useBeneficiaryStore } from '@/stores/beneficiary'
import { useUIStore } from '@/stores/ui'
import type { Beneficiary } from '@/types/models'


const router = useRouter()
const beneficiaryStore = useBeneficiaryStore()
const uiStore = useUIStore()

const mode = ref<'upload' | 'preview'>('upload')

const showErrors = ref(true)

const isDirty = ref(false)

const showLeaveConfirm = ref(false)
let pendingLeaveTo: string | null = null

function markDirty() {
  isDirty.value = true
}

const files = ref<Array<{ id: string; name: string; size: number; file?: File }>>([])

const selectedIds = ref<Set<string>>(new Set())

const isDragging = ref(false)

const uploading = ref(false)
const progress = ref(0)
let timer: number | null = null

const autoIssue = ref(false)

const searchTerm = ref('')

const filterMode = ref<'all' | 'errors'>('all')

const showSuccess = ref(false)

const period = ref('month')

const selectedCount = computed(() => selectedRowIds.value.size)

const noErrorsInSelection = computed(() => {
  if (selectedRowIds.value.size === 0) return false
  return previewRows.value
      .filter(r => selectedRowIds.value.has(r.id))
      .every(r => !r.hasError)
})


function openSuccessModal() {
  if (selectedCount.value === 0) return
  showSuccess.value = true
}

function closeSuccess() {
  showSuccess.value = false
}

const previewRows = ref<
    Array<{
      id: number | string
      afm: string
      adt: string
      fullName: string
      mobile: string
      birthDate: string
      hasError: boolean
      errorReason: string | null
    }>
>([])

const selectedRowIds = ref<Set<number | string>>(new Set())

const circumference = 2 * Math.PI * 42
const dashOffset = computed(() => circumference * (1 - progress.value / 100))

const allRowsValid = computed(() => {
  return previewRows.value.length > 0 && previewRows.value.every(r => !r.hasError)
})


function startUploadMock(newFiles: File[]) {
  uploading.value = true
  progress.value = 0

  if (timer) clearInterval(timer)
  timer = window.setInterval(() => {
    progress.value += Math.floor(Math.random() * 8) + 3

    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(timer!)
      timer = null
      timer = null

      const augmented = newFiles.map((f, i) => ({
        id: `${Date.now()}-${i}`,
        name: f.name,
        size: f.size ?? 0,
        file: f,
      }))

      files.value = [...files.value, ...augmented]
      uploading.value = false
    }
  }, 250)
}

function cancelUpload() {
  if (timer) clearInterval(timer)
  timer = null
  uploading.value = false
  progress.value = 0
}

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

function handleFileSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const selected = Array.from(input.files || [])
  if (!selected.length) return
  startUploadMock(selected)
  input.value = ''
}

async function confirmAdd() {
  showSuccess.value = false
  
  try {
    // Get selected rows
    const selectedRows = previewRows.value.filter(r => selectedRowIds.value.has(r.id))
    
    // Map to beneficiary format
    const beneficiariesToCreate = selectedRows.map(row => {
      const [firstName, ...lastNameParts] = row.fullName.split(' ')
      return {
        firstName: firstName || '',
        lastName: lastNameParts.join(' ') || '',
        afm: row.afm,
        adt: row.adt,
        email: '', // Not in Excel, could be added later
        phone: row.mobile,
        dateOfBirth: row.birthDate,
        status: 'active' as const,
        cardNumber: period.value === 'month' ? `CARD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}` : undefined,
        balance: 0,
        monthlyAllowance: 160, // Default meal card allowance
      }
    })

    // Create beneficiaries
    await beneficiaryStore.createBeneficiaries(beneficiariesToCreate)

    // Show success notification
    uiStore.showSuccess(
      `Προστέθηκαν επιτυχώς ${selectedRows.length} δικαιούχοι${period.value === 'month' ? ' και παραγγέλθηκαν οι κάρτες τους' : ''}`
    )

    // Navigate to beneficiaries manage page
    router.push('/beneficiaries/manage')
  } catch (error: any) {
    uiStore.showError(error.message || 'Σφάλμα κατά την προσθήκη δικαιούχων')
  }
}

function handleDrop(e: DragEvent) {
  isDragging.value = false
  const dropped = Array.from(e.dataTransfer?.files || [])
  if (!dropped.length) return
  startUploadMock(dropped)
}


const previewFileName = computed(() => {
  const firstId = Array.from(selectedIds.value)[0]
  const file = files.value.find(f => f.id === firstId)
  return file ? file.name : 'Lista.xlsx'
})


function readExcel(file: File) {
  return new Promise<any[]>((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer)
      const workbook = XLSX.read(data, {type: 'array'})
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const json = XLSX.utils.sheet_to_json(sheet) as any[]
      resolve(json)
    }
    reader.readAsArrayBuffer(file)
  })
}


function removeFile(id: string) {
  files.value = files.value.filter(f => f.id !== id)
  selectedIds.value.delete(id)
  markDirty()
}

function toggleSelect(id: string) {
  const set = new Set(selectedIds.value)
  set.has(id) ? set.delete(id) : set.add(id)
  selectedIds.value = set
  markDirty()
}

watch(autoIssue, () => {
  markDirty()
})


function validateRows(rows: any[]) {
  const comboCount: Record<string, number> = {}
  rows.forEach((r) => {
    const key = `${String(r['Ονοματεπώνυμο'] ?? '')}__${String(r['ΑΦΜ'] ?? '')}`
    comboCount[key] = (comboCount[key] || 0) + 1
  })

  return rows.map((row, index) => {
    const afm = String(row['ΑΦΜ'] ?? '')
    const adt = String(row['ΑΔΤ'] ?? '')
    const fullName = String(row['Ονοματεπώνυμο'] ?? '')
    const mobile = String(row['Κινητό Τηλέφωνο'] ?? '')
    const birthDate = String(row['Ημερομηνία Γέννησης'] ?? '')

    let hasError = false
    let errorReason: string | null = null

    if (!afm || !adt || !fullName) {
      hasError = true
      const missingFields: string[] = []
      if (!afm) missingFields.push('ΑΦΜ')
      if (!adt) missingFields.push('ΑΔΤ')
      if (!fullName) missingFields.push('Ονοματεπώνυμο')
      const missingLabel = missingFields.length ? ` (${missingFields.join(', ')})` : ''
      errorReason = `ΛΕΙΠΕΙ ΑΠΑΡΑΙΤΗΤΟ ΠΕΔΙΟ${missingLabel}`
    }

    if (!errorReason && afm.length !== 9) {
      hasError = true
      errorReason = 'ΕΛΛΕΙΨΗ ΨΗΦΙΟΥ ΣΕ ΑΦΜ (ΑΦΜ)'
    }

    const comboKey = `${fullName}__${afm}`
    if (!errorReason && comboCount[comboKey] > 1) {
      hasError = true
      errorReason = 'ΔΙΠΛΗ ΕΓΓΡΑΦΗ (ίδιο Ονοματεπώνυμο + ΑΦΜ)'
    }

    return {
      id: index + 1,
      afm,
      adt,
      fullName,
      mobile,
      birthDate,
      hasError,
      errorReason,
    }
  })
}


const errorGroups = computed(() => {
  const errored = previewRows.value.filter(
      (r) => r.hasError && r.errorReason
  )

  const map: Record<string, string[]> = {}
  for (const row of errored) {
    const reason = row.errorReason as string
    if (!map[reason]) {
      map[reason] = []
    }
    map[reason].push(String(row.id))
  }

  return Object.entries(map).map(([reason, ids]) => ({
    reason,
    ids,
  }))
})

const filteredRows = computed(() => {
  let rows = previewRows.value

  if (filterMode.value === 'errors') {
    rows = rows.filter(r => r.hasError)
  }

  const term = searchTerm.value.trim().toLowerCase()
  if (term) {
    rows = rows.filter(r => {
      return (
          String(r.id).toLowerCase().includes(term) ||
          String(r.afm).toLowerCase().includes(term) ||
          String(r.adt).toLowerCase().includes(term) ||
          String(r.fullName).toLowerCase().includes(term) ||
          String(r.mobile).toLowerCase().includes(term) ||
          String(r.birthDate).toLowerCase().includes(term)
      )
    })
  }

  return rows
})

const allSelected = computed({
  get() {
    if (filteredRows.value.length === 0) return false
    return filteredRows.value.every(r => selectedRowIds.value.has(r.id))
  },
  set(val: boolean) {
    const newSet = new Set(selectedRowIds.value)
    if (val) filteredRows.value.forEach(r => newSet.add(r.id))
    else filteredRows.value.forEach(r => newSet.delete(r.id))
    selectedRowIds.value = newSet
    markDirty()
  }
})

function toggleRowSelection(rowId: number | string) {
  const newSet = new Set(selectedRowIds.value)
  if (newSet.has(rowId)) newSet.delete(rowId)
  else newSet.add(rowId)
  selectedRowIds.value = newSet
  markDirty()
}


function handleBack() {
  if (isDirty.value) {
    pendingLeaveTo = '/beneficiaries'
    showLeaveConfirm.value = true
  } else {
    router.push('/beneficiaries')
  }
}


function confirmLeave() {
  showLeaveConfirm.value = false
  const dest = pendingLeaveTo || '/beneficiaries'
  pendingLeaveTo = null
  isDirty.value = false
  router.push(dest)
}

function cancelLeave() {
  showLeaveConfirm.value = false
  pendingLeaveTo = null
}


async function goPreview() {
  if (selectedIds.value.size === 0) return

  const firstId = Array.from(selectedIds.value)[0]
  const file = files.value.find(f => f.id === firstId)
  if (!file?.file) return

  const jsonRows = await readExcel(file.file)

  previewRows.value = validateRows(jsonRows)

  mode.value = 'preview'
}


function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
</script>
