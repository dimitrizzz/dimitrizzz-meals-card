
<template>
  <div class="upload-container">
    <h2>Ανέβασμα Αρχείου Δικαιούχων</h2>

    <div class="upload-area">
      <input
        ref="fileInputRef"
        type="file"
        accept=".xlsx,.xls"
        @change="handleFileChange"
        class="hidden"
      />

      <button
        type="button"
        @click="fileInputRef?.click()"
        :disabled="isValidating"
        class="upload-button"
      >
        <RiUploadLine class="w-5 h-5" />
        {{ isValidating ? 'Επικύρωση...' : 'Επιλογή Αρχείου' }}
      </button>

      <div v-if="error" class="error-message">
        <RiErrorWarningLine class="w-5 h-5" />
        <span>{{ error }}</span>
      </div>

      <div v-if="uploadedFile" class="success-message">
        <RiCheckLine class="w-5 h-5" />
        <span>Αρχείο: {{ uploadedFile.name }} ({{ formatFileSize(uploadedFile.size) }})</span>
      </div>
    </div>

    <div v-if="parsedData" class="data-preview">
      <h3>Προεπισκόπηση Δεδομένων ({{ parsedData.json.length }} εγγραφές)</h3>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th v-for="header in parsedData.headers" :key="header">
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in parsedData.json.slice(0, 5)" :key="idx">
              <td v-for="header in parsedData.headers" :key="header">
                {{ row[header] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <button @click="processData" class="process-button">
        Επεξεργασία {{ parsedData.json.length }} Εγγραφών
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RiUploadLine, RiErrorWarningLine, RiCheckLine } from '@remixicon/vue'
import { useFileUpload, type ParsedExcelData } from '@/composables/useFileUpload'

const fileInputRef = ref<HTMLInputElement | null>(null)
const uploadedFile = ref<File | null>(null)
const parsedData = ref<ParsedExcelData | null>(null)


const {
  isValidating,
  error,
  errorCode,
  parseExcelFile,
  createFileInputHandler,
} = useFileUpload({
  allowedTypes: ['excel'],
  maxSize: 5 * 1024 * 1024,
  minSize: 1024,
  multiple: false,

  customValidator: async (file: File) => {
    const tempResult = await parseExcelFile(file)
    if (!tempResult.valid || !tempResult.data) {
      return { valid: true } // Skip if already invalid
    }

    const requiredColumns = ['firstName', 'lastName', 'email', 'afm']
    const headers = tempResult.data.headers.map((h) => h.toLowerCase())

    for (const col of requiredColumns) {
      if (!headers.includes(col.toLowerCase())) {
        return {
          valid: false,
          error: `Λείπει η στήλη: ${col}`,
          errorCode: 'INVALID_CONTENT' as const,
        }
      }
    }

    return { valid: true }
  },
})

const handleFileChange = createFileInputHandler(
  async (file) => {
    if (Array.isArray(file)) {
      uploadedFile.value = file[0]
    } else {
      uploadedFile.value = file
    }

    // Parse the file
    const result = await parseExcelFile(uploadedFile.value)
    if (result.valid && result.data) {
      parsedData.value = result.data
    } else {
      parsedData.value = null
    }
  },
  (errorMsg, code) => {
    console.error('Upload error:', errorMsg, code)
    uploadedFile.value = null
    parsedData.value = null
  }
)

function processData() {
  if (!parsedData.value) return

  console.log('Processing data:', parsedData.value.json)
  
  // Example: Send to API
  // await api.uploadBeneficiaries(parsedData.value.json)
  
  alert(`Επεξεργασία ${parsedData.value.json.length} εγγραφών...`)
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}
</script>

<style scoped>
.upload-container {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.upload-area {
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  margin: 2rem 0;
}

.hidden {
  display: none;
}

.upload-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-button:hover:not(:disabled) {
  background: #1d4ed8;
}

.upload-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.75rem;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 8px;
  font-size: 0.875rem;
}

.success-message {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.75rem;
  background: #f0fdf4;
  color: #16a34a;
  border-radius: 8px;
  font-size: 0.875rem;
}

.data-preview {
  margin-top: 2rem;
}

.table-wrapper {
  overflow-x: auto;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin: 1rem 0;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.875rem;
}

th {
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
}

tr:last-child td {
  border-bottom: none;
}

.process-button {
  padding: 0.75rem 1.5rem;
  background: #16a34a;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.process-button:hover {
  background: #15803d;
}
</style>
