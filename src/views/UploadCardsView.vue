<template>
  <section class="bu-section">
    <div class="bu-header">
      <div>
        <h1 class="bu-title">Προσθήκη Δικαιούχων</h1>
        <p class="bu-subtitle">Προσθήκη νέων δικαιούχων στην εταιρεία σου</p>
      </div>

      <Buttons variant="secondary" size="sm" to="/beneficiaries">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>
    </div>

    <div class="bu-card">
      <div class="bu-card-head">
        <h2 class="bu-card-title">Ανέβασμα αρχείου</h2>
        <p class="bu-card-sub">Ανέβασε το αρχείο σου για να καταχωρίσεις νέο δικαιούχο στην πλατφόρμα</p>
      </div>

      <div v-if="uploading" class="bu-uploading">
        <div class="bu-progress-wrap">
          <svg class="bu-progress-ring" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" stroke="#E5E7EB" stroke-width="8" fill="none" />
            <circle
                cx="50" cy="50" r="42"
                stroke="#2563eb" stroke-width="8" stroke-linecap="round" fill="none"
                :stroke-dasharray="circumference" :stroke-dashoffset="dashOffset"
            />
          </svg>
          <div class="bu-progress-center">
            <div class="bu-progress-percent">{{ progress }}%</div>
            <div class="bu-progress-note">πρόοδος</div>
          </div>
        </div>

        <p class="bu-uploading-text">Το αρχείο ανεβαίνει, παρακαλώ περιμένετε…</p>
        <button class="bu-btn bu-btn-ghost" @click="cancelUpload">
          Ακύρωση
          <RiCloseLine class="bu-icon-16" />
        </button>
      </div>

      <div v-else class="bu-card-body">
        <div v-if="files.length" class="bu-files-toolbar">
          <p class="bu-files-hint">
            {{ files.length > 1 ? 'Επιλέξτε τα αρχεία που θέλετε και πατήστε “Επικύρωση”.' : 'Επιλέξτε το αρχείο και πατήστε “Επικύρωση”.' }}
          </p>
          <button
              class="bu-btn bu-btn-primary"
              :disabled="selectedIds.size === 0"
              @click="verifySelected"
          >
            Επικύρωση
            <RiCheckLine class="bu-icon-16" />
          </button>
        </div>

        <div class="bu-files" v-if="files.length">
          <div
              v-for="f in files"
              :key="f.id"
              class="bu-file-row"
          >
            <div class="bu-file-left">
              <div class="bu-file-icon">
                <RiFileExcelLine class="bu-icon-20" />
              </div>
              <div class="bu-file-meta">
                <button class="bu-file-name-btn" @click="toggleSelect(f.id)">{{ f.name }}</button>
                <div class="bu-file-size">{{ formatSize(f.size) }}</div>
              </div>
            </div>

            <div class="bu-file-actions">
              <input
                  type="checkbox"
                  class="bu-checkbox"
                  :checked="selectedIds.has(f.id)"
                  @change="toggleSelect(f.id)"
                  :title="selectedIds.has(f.id) ? 'Αποεπιλογή' : 'Επιλογή'"
              />
              <button class="bu-btn bu-btn-ghost" @click="removeFile(f.id)" title="Διαγραφή">
                Διαγραφή
                <RiDeleteBinLine class="bu-icon-16" />
              </button>
            </div>
          </div>
        </div>

        <div
            class="bu-dropzone"
            :class="isDragging ? 'bu-dropzone--drag' : ''"
            @dragenter.prevent="isDragging = true"
            @dragover.prevent
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
        >
          <label for="fileInput" class="bu-drop-label">
            <div class="bu-upload-icon">
              <RiUpload2Line class="bu-icon-40" />
            </div>
            <p class="bu-drop-title">Σύρε ένα αρχείο εδώ για να το ανεβάσεις</p>
            <p class="bu-drop-sub">
              Εναλλακτικά, <span class="bu-link">ανέβασε</span> από τον υπολογιστή σου
            </p>
          </label>
          <input id="fileInput" type="file" class="bu-hidden" multiple @change="handleFileSelect" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import {
  RiUpload2Line,
  RiFileExcelLine,
  RiDeleteBinLine,
  RiCloseLine,
  RiCheckLine, RiArrowGoBackLine,
} from '@remixicon/vue'
import '@/css/uploadCards.css'
import Buttons from "@/components/Buttons.vue";

const files = ref([])
const selectedIds = ref(new Set())
const isDragging = ref(false)

const uploading = ref(false)
const progress = ref(0)
let timer = null

const circumference = 2 * Math.PI * 42
const dashOffset = computed(() => circumference * (1 - progress.value / 100))

const formatSize = (bytes) =>
    bytes < 1024
        ? `${bytes} B`
        : bytes < 1024 * 1024
            ? `${(bytes / 1024).toFixed(0)} KB`
            : `${(bytes / (1024 * 1024)).toFixed(2)} MB`

function startUploadMock(newFiles) {
  uploading.value = true
  progress.value = 0
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    progress.value += Math.floor(Math.random() * 8) + 3
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(timer); timer = null
      const augmented = newFiles.map((f, i) => ({
        id: `${Date.now()}-${i}`,
        name: f.name,
        size: f.size ?? 123456,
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

onUnmounted(() => { if (timer) clearInterval(timer) })

function handleFileSelect(e) {
  const selected = Array.from(e.target.files || [])
  if (!selected.length) return
  startUploadMock(selected)
  e.target.value = ''
}
function handleDrop(e) {
  isDragging.value = false
  const dropped = Array.from(e.dataTransfer?.files || [])
  if (!dropped.length) return
  startUploadMock(dropped)
}

function removeFile(id) {
  files.value = files.value.filter(f => f.id !== id)
  if (selectedIds.value.has(id)) selectedIds.value.delete(id)
  selectedIds.value = new Set(selectedIds.value)
}
function toggleSelect(id) {
  const set = new Set(selectedIds.value)
  set.has(id) ? set.delete(id) : set.add(id)
  selectedIds.value = set
}
function verifySelected() {
  if (selectedIds.value.size === 0) return
  const chosen = files.value.filter(f => selectedIds.value.has(f.id))
  alert(`Επικύρωση για:\n- ${chosen.map(c => c.name).join('\n- ')}`)
}
</script>
