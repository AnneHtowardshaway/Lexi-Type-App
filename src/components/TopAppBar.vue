<script setup lang="ts">
</script>

<template>
  <header class="top-app-bar">
    <div class="top-app-bar-actions">
      <button class="icon-btn">
        <span class="material-symbols-outlined">notifications</span>
      </button>
      <button class="icon-btn">
        <span class="material-symbols-outlined">account_circle</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-app-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 var(--spacing-container-padding);
  height: 64px;
  width: 100%;
  position: sticky;
  top: 0;
  background: transparent;
  backdrop-filter: blur(12px);
  z-index: 40;
}

.top-app-bar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-btn {
  padding: 8px;
  border-radius: var(--radius-full);
  border: none;
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover {
  color: var(--color-primary);
  background-color: color-mix(in srgb, var(--color-surface-variant) 30%, transparent);
}
</style>
