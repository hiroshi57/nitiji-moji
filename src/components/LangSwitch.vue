<script setup lang="ts">
import type { PeriodTextLang } from '../lib/formatter'

const props = defineProps<{ lang: PeriodTextLang }>()
const emit = defineEmits<{ 'update:lang': [lang: PeriodTextLang] }>()
</script>

<template>
  <div class="lang-switch">
    <span
      class="lang-label"
      :class="{ active: props.lang === 'ja' }"
      @click="emit('update:lang', 'ja')"
    >
      日本語
    </span>
    <span
      class="lang-label"
      :class="{ active: props.lang === 'en' }"
      @click="emit('update:lang', 'en')"
    >
      English
    </span>
  </div>
</template>

<style scoped>
.lang-switch {
  display: flex;
  border: 1px solid var(--border-black);
  border-radius: 4px;
  overflow: hidden;
}

.lang-label {
  padding: 4px 14px;
  font-size: 13px;
  font-weight: 700;
  color: var(--font-gray-2);
  background: var(--bg-sub-16);
  cursor: pointer;
  user-select: none;
  transition: background 0.15s, color 0.15s;
}

.lang-label.active {
  color: #fff;
  background: var(--main);
}

.lang-label:not(.active):hover {
  background: var(--bg-hover-1);
}
</style>
