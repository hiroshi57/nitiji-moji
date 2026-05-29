<script setup lang="ts">
import { watch } from 'vue'

const props = defineProps<{ show: boolean }>()
const emit = defineEmits<{ 'update:show': [v: boolean] }>()

watch(
  () => props.show,
  (val) => {
    if (val) {
      setTimeout(() => emit('update:show', false), 2000)
    }
  },
)
</script>

<template>
  <Transition name="notify">
    <div v-if="props.show" class="notification-wrapper">
      <div class="copy-notification">
        <div class="check-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8l4 4 6-6" stroke="#1D9E75" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="text-content">
          <div class="title">コピーしました</div>
          <div class="subtitle">テキストがクリップボードにコピーされました</div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.notification-wrapper {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 300;
}

.copy-notification {
  background: linear-gradient(160deg, #f7faf8 0%, #eef6f1 100%);
  border: 1px solid #d8ebe1;
  border-radius: 14px;
  padding: 14px 18px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-width: 280px;
  box-shadow: 0 4px 20px rgba(29, 158, 117, 0.12);
}

.check-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(29, 158, 117, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.title {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a18;
}

.subtitle {
  font-size: 12px;
  color: #7a7870;
  margin-top: 2px;
}

/* アニメーション */
.notify-enter-active,
.notify-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.notify-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

.notify-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}
</style>
