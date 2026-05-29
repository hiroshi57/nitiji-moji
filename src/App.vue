<script setup lang="ts">
import { ref } from 'vue'
import PeriodPicker from './components/PeriodPicker.vue'
import LangSwitch from './components/LangSwitch.vue'
import TimezonePicker from './components/TimezonePicker.vue'
import OutputTextarea from './components/OutputTextarea.vue'
import CopyNotification from './components/CopyNotification.vue'
import type { Period } from './lib/types'
import type { PeriodTextLang } from './lib/formatter'

const period = ref<Period | null>(null)
const allDay = ref(false)
const lang = ref<PeriodTextLang>('ja')
const secondaryTZ = ref<string | null>(null)
const showCopied = ref(false)

const onCopied = () => {
  showCopied.value = true
}
</script>

<template>
  <div class="app-shell">
    <!-- ヘッダー -->
    <header class="app-header">
      <div class="header-inner">
        <span class="app-logo">🕐</span>
        <div>
          <h1 class="app-title">日時文字ジェネレーター</h1>
          <p class="app-subtitle">日時を選んでコピーするだけ</p>
        </div>
      </div>
    </header>

    <!-- メインコンテンツ -->
    <main class="app-main">
      <div class="card">
        <!-- 日時ピッカー -->
        <section class="section">
          <h2 class="section-title">日時を選択</h2>
          <PeriodPicker
            :period="period"
            :all-day="allDay"
            @update:period="period = $event"
            @update:all-day="allDay = $event"
          />
        </section>

        <hr class="divider" />

        <!-- 言語・タイムゾーン -->
        <section class="section">
          <h2 class="section-title">出力設定</h2>
          <div class="settings-row">
            <div class="settings-item">
              <div class="settings-label">言語</div>
              <LangSwitch :lang="lang" @update:lang="lang = $event" />
            </div>
            <div class="settings-item">
              <div class="settings-label">セカンダリタイムゾーン</div>
              <TimezonePicker
                :timezone="secondaryTZ"
                @update:timezone="secondaryTZ = $event"
              />
            </div>
          </div>
        </section>

        <hr class="divider" />

        <!-- 出力 -->
        <section class="section">
          <OutputTextarea
            :period="period"
            :lang="lang"
            :timezone="secondaryTZ"
            @copied="onCopied"
          />
        </section>
      </div>

      <!-- フッター -->
      <footer class="app-footer">
        <span>Powered by </span>
        <a href="https://nitte.app" target="_blank" rel="noopener">nitte</a>
      </footer>
    </main>

    <!-- コピー通知 -->
    <CopyNotification v-model:show="showCopied" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--bg-screen);
}

.app-header {
  background: var(--main);
  padding: 0 24px;
  height: 60px;
  display: flex;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 10px;
}

.app-logo {
  font-size: 24px;
}

.app-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin: 0;
  line-height: 1.2;
}

.app-subtitle {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px 48px;
  gap: 16px;
}

.card {
  width: 100%;
  max-width: 680px;
  background: var(--bg-sub-1, #fff);
  border: 1px solid var(--border-black);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.section {
  padding: 24px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--font-gray-2);
  margin: 0 0 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.divider {
  border: none;
  border-top: 1px solid var(--border-gray, #EFEBE9);
  margin: 0;
}

.settings-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  align-items: flex-start;
}

.settings-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--font-gray-2);
}

.app-footer {
  font-size: 12px;
  color: var(--font-gray-3);
}

.app-footer a {
  color: var(--main);
  text-decoration: none;
  font-weight: 600;
}

.app-footer a:hover {
  text-decoration: underline;
}
</style>
