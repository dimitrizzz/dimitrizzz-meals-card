<template>
  <section class="kc-section">
    <header class="kc-header">
      <div>
        <h1 class="kc-title">Επισκόπηση καρτών</h1>
        <p class="kc-card-text">
          Δες τη συνολική εικόνα όλων των καρτών και της τρέχουσας κατάστασής τους
        </p>
      </div>
      <Buttons variant="secondary" size="sm" to="/cards">
        <template #icon-right>
          <RiArrowGoBackLine class="w-4 h-4" />
        </template>
        Επιστροφή
      </Buttons>
    </header>

    <div class="kc-card">
      <div class="kc-kpis">
        <div class="kc-kpi">
          <div class="kc-kpi-row">
            <div class="kc-kpi-left">
              <div class="kc-kpi-avatar kc-kpi-indigo">
                <RiUserLine class="kc-icon-24" />
              </div>
              <span class="kc-kpi-label">Σύνολο καρτών</span>
            </div>
            <div class="kc-kpi-value">{{ rows.length }}</div>
          </div>
        </div>

        <div class="kc-kpi">
          <div class="kc-kpi-row">
            <div class="kc-kpi-left">
              <div class="kc-kpi-avatar kc-kpi-emerald">
                <RiUserSmileLine class="kc-icon-24" />
              </div>
              <span class="kc-kpi-label">Ενεργές Καρτών</span>
            </div>
            <div class="kc-kpi-value">{{ onlineCount }}</div>
          </div>
        </div>

        <div class="kc-kpi">
          <div class="kc-kpi-row">
            <div class="kc-kpi-left">
              <div class="kc-kpi-avatar kc-kpi-rose">
                <RiUserUnfollowLine class="kc-icon-24" />
              </div>
              <span class="kc-kpi-label">Ακυρωμένες Κάρτες</span>
            </div>
            <div class="kc-kpi-value">{{ cancelledCount }}</div>
          </div>
        </div>
      </div>

      <div class="kc-search-wrap">
        <div class="kc-search">
          <Input
              v-model.trim="q"
              type="text"
              placeholder="Αναζήτηση"
              size="md"
          >
            <template #iconLeft>
              <svg class="kc-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="m21 21-4.3-4.3M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
                />
              </svg>
            </template>
          </Input>
        </div>
      </div>


      <div class="kc-tabs">
        <button
            class="kc-tab"
            :class="tab === 'all' ? 'kc-tab--active' : ''"
            @click="tab='all'"
        >
          Όλες οι κάρτες
        </button>
        <button
            class="kc-tab"
            :class="tab === 'cancelled' ? 'kc-tab--active' : ''"
            @click="tab='cancelled'"
        >
          Ακυρωμένες κάρτες
        </button>
      </div>

      <DataTable
          :columns="cardColumns"
          :items="filteredRows"
          rowKey="id"
          emptyMessage="Δεν βρέθηκαν εγγραφές."
          v-model:page="page"
          :pageSize="5"
      >

      <template #row="{ item }">
            <td class="kc-td">{{ item.cardNumber }}</td>
            <td class="kc-td">{{ item.afm }}</td>
            <td class="kc-td">{{ item.fullName }}</td>
            <td class="kc-td">{{ item.mobile }}</td>
            <td class="kc-td">
              <Badge
                  :variant="statusToVariantById[item.status]"
                  size="sm"
              >
                {{ statusDef(item.status).label }}
              </Badge>
            </td>


            <td class="kc-td">
              <div class="kc-tooltip-wrap">
                <button
                    type="button"
                    class="kc-icon-btn"
                    :aria-label="tooltipText(item)"
                >
                  <RiInfoI class="kc-icon-16 kc-icon-dim" />
                </button>

                <div
                    v-if="tooltipText(item)"
                    class="kc-tooltip kc-tooltip--right"
                >
                  {{ tooltipText(item) }}
                </div>
              </div>
            </td>
          </template>
        </DataTable>
      </div>
  </section>
</template>



<script setup lang="ts">
import data from '@/data/cardData.json'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import {
  RiArrowGoBackLine,
  RiInfoI,
  RiUserLine,
  RiUserSmileLine,
  RiUserUnfollowLine
} from '@remixicon/vue'
import '@/css/cardStatus.css'
import Buttons from "@/components/Buttons.vue";
import DataTable from "@/components/DataTable.vue";
import Badge from "@/components/Badge.vue";
import Input from '@/components/Input.vue'
import { useBeneficiaryStore } from '@/stores/beneficiary'
import { useTopupStore } from '@/stores/topup'


type StatusId = 'to_be_ordered' | 'pending' | 'rejected' | 'issued' | 'charged' | 'failed' | 'cancelled'

interface StatusDef {
  id: StatusId
  label: string
  color: string
  tooltip?: string
}

interface CardRow {
  id: string
  afm: string
  adt: string
  fullName: string
  mobile: string
  status: StatusId
  cardNumber: string
}

const beneficiaryStore = useBeneficiaryStore()
const topupStore = useTopupStore()

const tab = ref<'all' | 'cancelled'>('all')
const q = ref('')
const page = ref(1)

const statuses = data.statuses as StatusDef[]
const statusMap = Object.fromEntries(statuses.map(s => [s.id, s]))

const rows = reactive<CardRow[]>([])

function loadCards() {
  rows.splice(0, rows.length)
  
  const storeBeneficiaries = beneficiaryStore.beneficiaries.filter(b => b.cardNumber)
  if (storeBeneficiaries.length > 0) {
    const storeCards = storeBeneficiaries.map(b => {
      const beneficiaryTopups = topupStore.topups.filter(t => t.afm === b.afm)
      const lastTopup = beneficiaryTopups.length > 0
        ? beneficiaryTopups.sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime())[0]
        : null
      
      let status: StatusId = 'issued'
      if (lastTopup) {
        status = lastTopup.status === 'success' ? 'charged' : 'failed'
      }
      
      return {
        id: `store-${b.id}`,
        afm: b.afm,
        adt: b.adt || '',
        fullName: `${b.firstName} ${b.lastName}`,
        mobile: b.phone || b.mobile || '',
        status,
        cardNumber: b.cardNumber || '****'
      }
    })
    rows.push(...storeCards)
  }
  
  const staticCards = (data.rows as CardRow[])
  rows.push(...staticCards)
}

watch([() => beneficiaryStore.beneficiaries.length, () => topupStore.topups.length], () => {
  loadCards()
})

watch([q, tab], () => {
  page.value = 1
})

onMounted(() => {
  loadCards()
})

const totalCount = computed(() => rows.length)
const cancelledCount = computed(() => rows.filter(r => r.status === 'cancelled').length)
const onlineCount = computed(() => rows.filter(r => r.status === 'charged' || r.status === 'issued').length)

const cardColumns = [
  { key: 'cardNumber', label: 'Αριθμός κάρτας' },
  { key: 'afm', label: 'ΑΦΜ' },
  { key: 'fullName', label: 'Ονοματεπώνυμο' },
  { key: 'mobile', label: 'Κινητό' },
  { key: 'status', label: 'Κατάσταση' },
  { key: 'actions', label: '' }
]

const statusToVariantById: Record<StatusId, string> = {
  to_be_ordered: 'neutral',
  pending: 'warning',
  rejected: 'danger',
  issued: 'primary',
  charged: 'success',
  failed: 'danger',
  cancelled: 'danger',
}

const filteredRows = computed(() => {
  const byTab = tab.value === 'cancelled' ? rows.filter(r => r.status === 'cancelled') : rows
  if (!q.value) return byTab
  const term = q.value.toLowerCase()
  return byTab.filter(r =>
      r.afm.includes(term) ||
      r.adt.toLowerCase().includes(term) ||
      r.fullName.toLowerCase().includes(term) ||
      r.mobile.includes(term) ||
      statusDef(r.status).label.toLowerCase().includes(term)
  )
})

function statusDef(id: StatusId): StatusDef {
  return statusMap[id]
}

function tooltipText(row: CardRow) {
  return (row as any).tooltip || statusDef(row.status).tooltip || ''
}
</script>
