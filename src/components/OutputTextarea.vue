<script setup lang="ts">
import { computed } from 'vue'
import { getFormatter } from '../lib/formatter'
import type { Period } from '../lib/types'
import type { PeriodTextLang } from '../lib/formatter'

const props = defineProps<{
  period: Period | null
  lang: PeriodTextLang
  timezone: string | null
}>()

const emit = defineEmits<{ copied: [] }>()

const generatedText = computed(() => {
  if (!props.period) return ''
  const formatter = getFormatter(props.lang, props.timezone)
  return formatter.formatPeriod(props.period)
})

const copy = async () => {
  if (!generatedText.value) return
  await navigator.clipboard.writeText(generatedText.value)
  emit('copied')
}
</script>

<template>
  <div class="output-wrapper">
    <div class="output-label">生成されたテキスト</div>

    <div class="textarea-wrapper">
      <textarea
        readonly
        :value="generatedText"
        class="output-textarea"
        :class="{ 'output-textarea--en': props.lang === 'en' }"
        placeholder="日時を選択するとテキストが生成されます"
        rows="3"
      />

      <div class="textarea-controls">
        <button
          class="copy-button"
          :disabled="!generatedText"
          @click="copy"
          title="コピー"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="5" y="5" width="8" height="9" rx="1" stroke="currentColor" stroke-width="1.3"/>
            <path d="M3 11V3a1 1 0 011-1h7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
          コピー
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.output-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.output-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--font-gray-2);
}

.textarea-wrapper {
  position: relative;
}

.output-textarea {
  width: 100%;
  box-sizing: border-box;
  background: var(--bg-form);
  border: 1px solid var(--border-black);
  border-radius: 6px;
  padding: 12px 14px 44px 14px;
  font-size: 16px;
  font-family: 'Noto Sans JP', sans-serif;
  color: var(--font-black);
  resize: none;
  outline: none;
  line-height: 1.6;
  transition: border-color 0.15s;
}

.output-textarea--en {
  font-size: 14px;
}

.output-textarea::placeholder {
  color: var(--font-gray-3);
}

.output-textarea:focus {
  border-color: var(--main);
}

.textarea-controls {
  position: absolute;
  right: 10px;
  bottom: 10px;
}

.copy-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--main);
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 7px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.copy-button:hover:not(:disabled) {
  background: #3b8f8f;
}

.copy-button:disabled {
  background: var(--disabled, #C0C2C5);
  cursor: not-allowed;
}
</style>
