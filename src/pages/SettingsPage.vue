<script setup lang="ts">
import { ref } from 'vue';

interface DictPack {
  id: number;
  name: string;
  icon: string;
  wordCount: string;
  lastUsed: string;
  isDefault: boolean;
}

const dictPacks = ref<DictPack[]>([
  { id: 1, name: 'Frontend Dev Basics', icon: 'code', wordCount: '500 words', lastUsed: 'Last used today', isDefault: false },
  { id: 2, name: 'Python Standard Lib', icon: 'data_object', wordCount: '1.2k words', lastUsed: 'Last used 2d ago', isDefault: false },
  { id: 3, name: 'Top 10k English', icon: 'language', wordCount: '10k words', lastUsed: 'System Default', isDefault: true },
]);

function removePack(id: number) {
  dictPacks.value = dictPacks.value.filter(p => p.id !== id);
}

function handleImport() {
  // Placeholder for file import
  alert('Import functionality will be connected to Tauri backend');
}

function handleExport() {
  // Placeholder for export
  alert('Export functionality will be connected to Tauri backend');
}

function resetAllData() {
  if (confirm('Are you sure? This will permanently delete all your data.')) {
    alert('Reset functionality will be connected to Tauri backend');
  }
}
</script>

<template>
  <div class="settings-page">
    <!-- Page Header -->
    <div class="page-header">
      <h2 class="page-title font-ui-header" style="color: var(--color-primary)">Data Management</h2>
      <p class="font-ui-body" style="color: var(--color-on-surface-variant)">
        Manage your vocabulary packs, import new dictionaries, and control your progress data.
      </p>
    </div>

    <!-- Bento Grid -->
    <div class="bento-grid">
      <!-- Left Column -->
      <div class="bento-col">
        <!-- Import Card -->
        <div class="import-card surface-panel">
          <div class="card-header">
            <span class="material-symbols-outlined" style="color: var(--color-primary)">upload_file</span>
            <h3 class="font-ui-header">Import Vocabulary</h3>
          </div>
          <p class="font-ui-body" style="color: var(--color-on-surface-variant)">
            Upload custom dictionary packs to practice specific terminology. Supports .json and .csv formats.
          </p>
          <div class="drop-zone" @click="handleImport">
            <span class="material-symbols-outlined drop-icon">cloud_upload</span>
            <span class="font-ui-body">Drag & drop files here</span>
            <span class="font-ui-label-caps drop-hint">or browse</span>
          </div>
        </div>

        <!-- Export Card -->
        <div class="export-card glass-panel">
          <div class="export-blob"></div>
          <div class="card-header relative z-10">
            <span class="material-symbols-outlined" style="color: var(--color-secondary)">download</span>
            <h3 class="font-ui-header">Export Progress</h3>
          </div>
          <p class="font-ui-body relative z-10" style="color: var(--color-on-surface-variant)">
            Download your typing history, performance metrics, and custom settings as a portable backup.
          </p>
          <button class="export-btn" @click="handleExport">
            <span class="material-symbols-outlined">save_alt</span>
            <span>Generate Backup (.zip)</span>
          </button>
        </div>
      </div>

      <!-- Right Column -->
      <div class="bento-col">
        <!-- Active Dictionaries -->
        <div class="dict-card surface-panel">
          <div class="card-header">
            <div class="card-header-left">
              <span class="material-symbols-outlined" style="color: var(--color-primary)">library_books</span>
              <h3 class="font-ui-header">Active Dictionaries</h3>
            </div>
            <span class="pack-count font-mono-stats">{{ dictPacks.length }} Packs</span>
          </div>
          <div class="dict-list">
            <div
              v-for="pack in dictPacks"
              :key="pack.id"
              class="dict-item"
            >
              <div class="dict-item-left">
                <div class="dict-icon-wrapper">
                  <span class="material-symbols-outlined">{{ pack.icon }}</span>
                </div>
                <div>
                  <div class="dict-name font-ui-body">{{ pack.name }}</div>
                  <div class="dict-meta font-mono-stats">{{ pack.wordCount }} &bull; {{ pack.lastUsed }}</div>
                </div>
              </div>
              <button
                v-if="!pack.isDefault"
                class="dict-remove-btn"
                @click="removePack(pack.id)"
                title="Remove pack"
              >
                <span class="material-symbols-outlined">delete</span>
              </button>
              <button
                v-else
                class="dict-settings-btn"
                title="Settings"
              >
                <span class="material-symbols-outlined">tune</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Danger Zone -->
        <div class="danger-card">
          <div class="card-header">
            <span class="material-symbols-outlined danger-icon">warning</span>
            <h3 class="font-ui-header danger-title">Danger Zone</h3>
          </div>
          <p class="font-ui-body" style="color: var(--color-on-surface-variant)">
            Permanently delete all your typing statistics, custom dictionaries, and reset settings to default. This action cannot be undone.
          </p>
          <button class="danger-btn" @click="resetAllData">
            <span class="material-symbols-outlined">delete_forever</span>
            <span>Reset All Data</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 24px;
}

.page-header {
  margin-bottom: 8px;
}

.page-title {
  font-size: 24px;
  margin-bottom: 4px;
}

/* Bento Grid */
.bento-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.bento-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Card shared */
.import-card,
.export-card,
.dict-card,
.danger-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.card-header h3 {
  color: var(--color-on-surface);
}

/* Import */
.drop-zone {
  margin-top: 8px;
  border: 2px dashed var(--color-outline-variant);
  border-radius: var(--radius-md);
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  cursor: pointer;
  transition: all 200ms ease;
  background-color: color-mix(in srgb, var(--color-surface-container-low) 30%, transparent);
}

.drop-zone:hover {
  border-color: var(--color-primary);
}

.drop-icon {
  font-size: 40px;
  color: var(--color-on-surface-variant);
  transition: color 200ms ease;
}

.drop-zone:hover .drop-icon {
  color: var(--color-primary);
}

.drop-hint {
  color: var(--color-on-surface-variant);
  opacity: 0.6;
}

/* Export */
.export-card {
  position: relative;
  overflow: hidden;
}

.export-blob {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 128px;
  height: 128px;
  border-radius: var(--radius-full);
  background-color: color-mix(in srgb, var(--color-primary) 10%, transparent);
  filter: blur(40px);
}

.relative { position: relative; }
.z-10 { z-index: 10; }

.export-btn {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-outline-variant);
  background: transparent;
  color: var(--color-on-surface-variant);
  font-family: var(--font-ui);
  font-size: var(--text-ui-body);
  cursor: pointer;
  transition: all 200ms ease;
  align-self: flex-start;
}

.export-btn:hover {
  color: var(--color-on-surface);
  border-color: var(--color-primary);
}

/* Dictionary */
.dict-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}

.dict-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-radius: var(--radius-md);
  background-color: var(--color-surface-container-high);
  border: 1px solid color-mix(in srgb, var(--color-outline-variant) 30%, transparent);
  transition: border-color 200ms ease;
}

.dict-item:hover {
  border-color: var(--color-outline-variant);
}

.dict-item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dict-icon-wrapper {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-variant);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-on-surface-variant);
}

.dict-name {
  font-weight: 600;
  color: var(--color-on-surface);
}

.dict-meta {
  font-size: 10px;
  color: var(--color-on-surface-variant);
  margin-top: 2px;
}

.pack-count {
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background-color: color-mix(in srgb, var(--color-primary) 10%, transparent);
  color: var(--color-primary);
  font-size: 12px;
}

.dict-remove-btn,
.dict-settings-btn {
  padding: 4px;
  border: none;
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
  opacity: 0;
}

.dict-item:hover .dict-remove-btn,
.dict-item:hover .dict-settings-btn {
  opacity: 1;
}

.dict-remove-btn:hover {
  color: var(--color-error);
}

.dict-settings-btn:hover {
  color: var(--color-primary);
}

/* Danger Zone */
.danger-card {
  border: 1px solid color-mix(in srgb, var(--color-error) 30%, transparent);
  background-color: color-mix(in srgb, var(--color-error-container) 5%, var(--color-surface-container));
}

.danger-icon {
  color: var(--color-error);
}

.danger-title {
  color: var(--color-error) !important;
}

.danger-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-error);
  background: transparent;
  color: var(--color-error);
  font-family: var(--font-ui);
  font-size: var(--text-ui-body);
  font-weight: 700;
  cursor: pointer;
  transition: all 200ms ease;
  align-self: flex-start;
}

.danger-btn:hover {
  background-color: var(--color-error);
  color: var(--color-on-error);
}
</style>
