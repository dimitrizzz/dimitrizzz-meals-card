

<template>
  <div class="pc-card" :class="props.compact ? 'pc-card--compact' : ''" @click="onClick" role="button" tabindex="0">
    <div class="pc-content">
      <div class="pc-toprow">
        <div class="pc-avatar" aria-hidden="true">
          {{ initials }}
        </div>

        <Badge v-if="!props.compact" variant="success" size="sm">
          Συνδεδεμένος
        </Badge>
      </div>

      <div v-if="!props.compact" class="pc-text">
        <div class="pc-title">{{ data.user.role }}</div>
        <div class="pc-subtitle">
          {{ data.user.firstName }} {{ data.user.lastName }}
          <RiArrowRightSLine class="pc-arrow" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { RiArrowRightSLine } from '@remixicon/vue'
import profile from '@/data/profileData.json'
import '@/css/topRightBar.css'
import { useRouter } from 'vue-router'
import Badge from "@/components/Badge.vue";

const props = defineProps<{ compact?: boolean }>()

type ProfileData = {
  user: { firstName: string; lastName: string; role: string; }
  company: { employees: number; availableBalance: number; termsUrl: string }
}

const data = reactive(profile as ProfileData)
const router = useRouter()

const initials = computed(() => {
  const parts = data.user.firstName.trim().split(/\s+/)
  const parts2 = data.user.lastName.trim().split(/\s+/)
  return [...parts, ...parts2].map(p => p[0]?.toUpperCase() ?? '').slice(0, 2).join('')
})

const onClick = () => router.push('/profile')
</script>
