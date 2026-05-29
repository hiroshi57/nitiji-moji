<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { endOfDay } from 'date-fns'
import type { Period } from '../lib/types'

const props = defineProps<{ period: Period | null; allDay: boolean }>()
const emit = defineEmits<{
  'update:period': [period: Period]
  'update:allDay': [v: boolean]
}>()

// --- ローカル状態 ---
const toDateStr = (d: Date) => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const toTimeStr = (d: Date) =>
  `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

const now = new Date()
const defaultEnd = new Date(now.getTime() + 60 * 60 * 1000) // +1h

const startDateStr = ref(toDateStr(props.period?.start ?? now))
const startTimeStr = ref(toTimeStr(props.period?.start ?? now))
const endDateStr = ref(toDateStr(props.period?.end ?? defaultEnd))
const endTimeStr = ref(toTimeStr(props.period?.end ?? defaultEnd))

// --- 計算 ---
const parseDateTime = (dateStr: string, timeStr: string): Date => {
  const [y, m, d] = dateStr.split('-').map(Number)
  const [h, min] = timeStr.split(':').map(Number)
  return new Date(y, m - 1, d, h, min, 0, 0)
}

const parseDateOnly = (dateStr: string): Date => {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const buildPeriod = (): Period => {
  if (props.allDay) {
    const start = parseDateOnly(startDateStr.value)
    const end = endOfDay(parseDateOnly(endDateStr.value))
    return { start, end }
  }
  return {
    start: parseDateTime(startDateStr.value, startTimeStr.value),
    end: parseDateTime(endDateStr.value, endTimeStr.value),
  }
}

// 初期値を emit
emit('update:period', buildPeriod())

// 変更を emit
const emitPeriod = () => emit('update:period', buildPeriod())

watch([startDateStr, startTimeStr, endDateStr, endTimeStr, () => props.allDay], emitPeriod)

// 開始日付が変わったら終了日付を追従（終日モード）
watch(startDateStr, (val) => {
  if (props.allDay) endDateStr.value = val
})

const isSameDay = computed(() => startDateStr.value === endDateStr.value)
</script>

<template>
  <div class="period-picker">
    <!-- 終日トグル -->
    <label class="allday-toggle">
      <input type="checkbox" :checked="props.allDay" @change="emit('update:allDay', ($event.target as HTMLInputElement).checked)" />
      <span>終日</span>
    </label>

    <div class="picker-grid">
      <!-- 開始 -->
      <div class="picker-col">
        <div class="picker-label">開始</div>
        <input
          v-model="startDateStr"
          type="date"
          class="form-input date-input"
        />
        <input
          v-if="!props.allDay"
          v-model="startTimeStr"
          type="time"
          class="form-input time-input"
        />
      </div>

      <!-- 矢印 -->
      <div class="picker-arrow">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M4 9h10M10 5l4 4-4 4" stroke="var(--font-gray-3)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>

      <!-- 終了 -->
      <div class="picker-col">
        <div class="picker-label">終了</div>
        <input
          v-model="endDateStr"
          type="date"
          :min="startDateStr"
          class="form-input date-input"
        />
        <input
          v-if="!props.allDay"
          v-model="endTimeStr"
          type="time"
          class="form-input time-input"
        />
      </div>
    </div>

    <!-- バリデーション警告 -->
    <p v-if="!isSameDay && !props.allDay" class="picker-note">
      ※ 日をまたいで設定されています
    </p>
  </div>
</template>

<style scoped>
.period-picker {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.allday-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--font-gray-2);
  cursor: pointer;
  width: fit-content;
}

.allday-toggle input[type='checkbox'] {
  width: 16px;
  height: 16px;
  accent-color: var(--main);
  cursor: pointer;
}

.picker-grid {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.picker-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.picker-label {
  font-size: 12px;
  color: var(--font-gray-2);
  font-weight: 500;
}

.picker-arrow {
  display: flex;
  align-items: center;
  padding-bottom: 8px;
}

.form-input {
  background: var(--bg-form);
  border: 1px solid var(--border-black);
  border-radius: 4px;
  padding: 8px 10px;
  font-size: 14px;
  color: var(--font-black);
  outline: none;
  transition: border-color 0.15s;
  height: 38px;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: var(--main);
  background: #fff;
}

.date-input {
  width: 150px;
}

.time-input {
  width: 110px;
}

.picker-note {
  font-size: 12px;
  color: var(--warning, #D44D13);
  margin: 0;
}

@media (max-width: 600px) {
  .picker-grid {
    flex-direction: column;
  }

  .picker-arrow {
    transform: rotate(90deg);
    padding: 0;
    justify-content: center;
  }
}
</style>
