<script setup lang="ts">
import { ref, computed } from 'vue'
import { TIMEZONE_LIST, getTimeZoneAbbreviation } from '../lib/timezoneUtils'
import { browserTimeZone } from '../lib/browserTimeZone'

const props = defineProps<{ timezone: string | null }>()
const emit = defineEmits<{ 'update:timezone': [tz: string | null] }>()

const isOpen = ref(false)
const searchQuery = ref('')

const filteredList = computed(() =>
  TIMEZONE_LIST.filter(
    (item) =>
      item.label.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.city.toLowerCase().includes(searchQuery.value.toLowerCase()),
  ),
)

const selectedLabel = computed(() => {
  if (!props.timezone) return null
  const found = TIMEZONE_LIST.find((t) => t.tz === props.timezone)
  return found ? `${found.city} (${getTimeZoneAbbreviation(found.tz)})` : props.timezone
})

const browserTZ = browserTimeZone()

const selectTz = (tz: string) => {
  emit('update:timezone', tz)
  isOpen.value = false
  searchQuery.value = ''
}

const removeTz = () => {
  emit('update:timezone', null)
}

const toggleOpen = () => {
  isOpen.value = !isOpen.value
  if (!isOpen.value) searchQuery.value = ''
}
</script>

<template>
  <div class="tz-container">
    <!-- 選択済みの場合 -->
    <div v-if="props.timezone" class="tz-row">
      <span class="tz-icon">🌐</span>
      <span class="tz-city" @click="toggleOpen">{{ selectedLabel }}</span>
      <span class="tz-remove" @click="removeTz" title="削除">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </span>
    </div>

    <!-- 未選択の場合 -->
    <div v-else class="tz-add" @click="toggleOpen">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 2v10M2 7h10" stroke="var(--main)" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <span>タイムゾーンを追加</span>
    </div>

    <!-- ドロップダウン -->
    <div v-if="isOpen" class="tz-dropdown">
      <input
        v-model="searchQuery"
        class="tz-search"
        placeholder="都市またはタイムゾーンを検索..."
        autofocus
      />
      <ul class="tz-list">
        <li
          v-for="item in filteredList"
          :key="item.tz"
          class="tz-item"
          :class="{ 'tz-item--browser': item.tz === browserTZ, 'tz-item--selected': item.tz === props.timezone }"
          @click="selectTz(item.tz)"
        >
          {{ item.city }}
          <span class="tz-item-abbr">({{ getTimeZoneAbbreviation(item.tz) }})</span>
          <span v-if="item.tz === browserTZ" class="tz-item-badge">現在地</span>
        </li>
        <li v-if="filteredList.length === 0" class="tz-item tz-item--empty">
          見つかりません
        </li>
      </ul>
    </div>

    <!-- オーバーレイ -->
    <div v-if="isOpen" class="tz-overlay" @click="toggleOpen" />
  </div>
</template>

<style scoped>
.tz-container {
  position: relative;
}

.tz-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: var(--font-gray-2);
  height: 22px;
}

.tz-icon {
  font-size: 16px;
}

.tz-city {
  cursor: pointer;
  white-space: nowrap;
}

.tz-city:hover {
  text-decoration: underline;
}

.tz-remove {
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-top: 2px;
  color: var(--font-gray-3);
}

.tz-remove:hover {
  color: var(--error);
}

.tz-add {
  cursor: pointer;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--main);
  margin-top: 2px;
}

.tz-add:hover {
  text-decoration: underline;
}

.tz-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: 260px;
  background: #fff;
  border: 1px solid var(--border-black);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 200;
  overflow: hidden;
}

.tz-search {
  width: 100%;
  padding: 8px 12px;
  border: none;
  border-bottom: 1px solid var(--border-black);
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
  background: var(--bg-form);
}

.tz-search::placeholder {
  color: var(--font-gray-3);
}

.tz-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 200px;
  overflow-y: auto;
}

.tz-item {
  padding: 7px 12px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

.tz-item:hover {
  background: var(--bg-sub-16);
}

.tz-item--selected {
  background: var(--bg-emphasis-1);
  font-weight: 600;
}

.tz-item--empty {
  color: var(--font-gray-3);
  cursor: default;
}

.tz-item-abbr {
  color: var(--font-gray-2);
  font-size: 11px;
}

.tz-item-badge {
  margin-left: auto;
  font-size: 10px;
  background: var(--bg-emphasis-1);
  color: var(--main);
  padding: 1px 6px;
  border-radius: 4px;
}

.tz-overlay {
  position: fixed;
  inset: 0;
  z-index: 199;
}
</style>
