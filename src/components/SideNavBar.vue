<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { useTheme } from '../theme';

const router = useRouter();
const route = useRoute();
const { themeMode, toggleTheme } = useTheme();

const navItems = [
  { path: '/typing', label: 'Typing Practice', icon: 'keyboard_alt' },
  { path: '/dictionary', label: 'Dictionary', icon: 'book' },
  { path: '/statistics', label: 'Statistics', icon: 'leaderboard' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
];

function isActive(path: string): boolean {
  return route.path === path;
}

function navigate(path: string) {
  router.push(path);
}
</script>

<template>
  <nav class="sidebar">
    <!-- Header -->
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <span class="material-symbols-outlined">account_circle</span>
      </div>
      <div>
        <h1 class="sidebar-title font-display-typing">LexiType</h1>
        <p class="sidebar-subtitle font-ui-body">Flow State Active</p>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <ul class="sidebar-nav">
      <li v-for="item in navItems" :key="item.path">
        <a
          :class="['sidebar-link', { active: isActive(item.path) }]"
          @click.prevent="navigate(item.path)"
        >
          <span
            class="material-symbols-outlined"
            :style="isActive(item.path) ? 'font-variation-settings: \'FILL\' 1' : ''"
          >{{ item.icon }}</span>
          <span class="font-ui-label-caps">{{ item.label }}</span>
        </a>
      </li>
    </ul>

    <!-- Footer -->
    <div class="sidebar-footer">
      <button class="sidebar-theme-btn" @click="toggleTheme">
        <span class="material-symbols-outlined">
          {{ themeMode === 'dark' ? 'light_mode' : 'dark_mode' }}
        </span>
        <span class="font-ui-label-caps">
          {{ themeMode === 'dark' ? 'Light Mode' : 'Dark Mode' }}
        </span>
      </button>
      <button class="sidebar-export-btn">
        <span class="material-symbols-outlined">ios_share</span>
        <span class="font-ui-label-caps">Export Data</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 260px;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-container-padding) 0;
  background-color: var(--color-surface-container-low);
  border-right: 1px solid var(--color-outline-variant);
  backdrop-filter: blur(20px);
  z-index: 50;
  transition: background-color var(--transition-color), border-color var(--transition-color);
}

.sidebar-header {
  padding: 0 24px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.sidebar-logo {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background-color: var(--color-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-on-primary);
}

.sidebar-title {
  color: var(--color-primary);
  font-size: 20px;
  line-height: 1;
  letter-spacing: -0.02em;
}

.sidebar-subtitle {
  color: var(--color-on-surface-variant);
  font-size: 12px;
  margin-top: 4px;
}

.sidebar-nav {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 16px;
  flex-grow: 1;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  color: var(--color-on-surface-variant);
  text-decoration: none;
  cursor: pointer;
  transition: all 200ms ease;
  border-right: 2px solid transparent;
}

.sidebar-link:hover {
  color: var(--color-on-surface);
  background-color: var(--color-surface-variant);
}

.sidebar-link.active {
  color: var(--color-primary);
  font-weight: 700;
  background-color: var(--color-primary);
  background-color: color-mix(in srgb, var(--color-primary) 10%, transparent);
  border-right-color: var(--color-primary);
}

.sidebar-footer {
  padding: 0 16px;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar-theme-btn,
.sidebar-export-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-outline-variant);
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
}

.sidebar-theme-btn:hover,
.sidebar-export-btn:hover {
  color: var(--color-on-surface);
  background-color: var(--color-surface-variant);
}
</style>
