<script setup lang="ts">
import { ref, computed } from 'vue';

interface WordEntry {
  word: string;
  definition: string;
  category: string;
  mastered: boolean;
}

const searchQuery = ref('');
const selectedCategory = ref('all');

const categories = ['all', 'frontend', 'backend', 'general'];

const words = ref<WordEntry[]>([
  { word: 'function', definition: 'A reusable block of code designed to perform a particular task', category: 'frontend', mastered: true },
  { word: 'variable', definition: 'A named storage for data that can change during program execution', category: 'general', mastered: true },
  { word: 'interface', definition: 'A TypeScript construct that defines the shape of an object', category: 'frontend', mastered: false },
  { word: 'component', definition: 'A reusable, self-contained piece of UI in frameworks like Vue or React', category: 'frontend', mastered: true },
  { word: 'middleware', definition: 'Software that acts as a bridge between an OS or database and applications', category: 'backend', mastered: false },
  { word: 'callback', definition: 'A function passed as an argument to another function, to be executed later', category: 'general', mastered: true },
  { word: 'dependency', definition: 'An external library or module that a project relies on', category: 'general', mastered: false },
  { word: 'async', definition: 'A keyword indicating a function returns a Promise', category: 'frontend', mastered: false },
  { word: 'endpoint', definition: 'A URL where an API can be accessed by a client application', category: 'backend', mastered: true },
  { word: 'serialize', definition: 'Converting an object into a format suitable for storage or transmission', category: 'backend', mastered: false },
  { word: 'refactor', definition: 'Restructuring code without changing its external behavior', category: 'general', mastered: true },
  { word: 'repository', definition: 'A storage location for software packages or version-controlled code', category: 'general', mastered: true },
]);

const filteredWords = computed(() => {
  return words.value.filter(w => {
    const matchesSearch = w.word.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      w.definition.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = selectedCategory.value === 'all' || w.category === selectedCategory.value;
    return matchesSearch && matchesCategory;
  });
});

const masteredCount = computed(() => filteredWords.value.filter(w => w.mastered).length);

function toggleMastered(word: WordEntry) {
  word.mastered = !word.mastered;
}
</script>

<template>
  <div class="dictionary-page">
    <!-- Page Header -->
    <div class="page-header">
      <h2 class="page-title font-ui-header" style="color: var(--color-primary)">Dictionary</h2>
      <p class="font-ui-body" style="color: var(--color-on-surface-variant)">
        Manage your vocabulary. Search, filter, and mark words as mastered.
      </p>
    </div>

    <!-- Search & Filter Bar -->
    <div class="search-bar glass-panel">
      <div class="search-input-wrapper">
        <span class="material-symbols-outlined search-icon">search</span>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search words or definitions..."
          class="search-input font-ui-body"
        />
      </div>
      <div class="category-filters">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="['filter-chip', 'font-ui-label-caps', { active: selectedCategory === cat }]"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
      <div class="word-count font-mono-stats">
        {{ masteredCount }}/{{ filteredWords.length }} mastered
      </div>
    </div>

    <!-- Word List -->
    <div class="word-list">
      <div
        v-for="word in filteredWords"
        :key="word.word"
        :class="['word-card', 'surface-panel', { mastered: word.mastered }]"
      >
        <div class="word-card-header">
          <div class="word-info">
            <span class="word-text font-display-typing">{{ word.word }}</span>
            <span class="word-category font-ui-label-caps">{{ word.category }}</span>
          </div>
          <button
            :class="['mastered-btn', { active: word.mastered }]"
            @click="toggleMastered(word)"
            :title="word.mastered ? 'Mark as not mastered' : 'Mark as mastered'"
          >
            <span class="material-symbols-outlined">
              {{ word.mastered ? 'check_circle' : 'radio_button_unchecked' }}
            </span>
          </button>
        </div>
        <p class="word-definition font-ui-body">{{ word.definition }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dictionary-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-element-gap);
  padding-top: 24px;
}

.page-header {
  margin-bottom: 8px;
}

.page-title {
  font-size: 24px;
  margin-bottom: 4px;
}

/* Search bar */
.search-bar {
  padding: 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: var(--color-on-surface-variant);
  font-size: 20px;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 44px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-outline-variant);
  background-color: var(--color-surface-container);
  color: var(--color-on-surface);
  font-family: var(--font-ui);
  font-size: var(--text-ui-body);
  outline: none;
  transition: border-color 200ms ease;
}

.search-input::placeholder {
  color: var(--color-on-surface-variant);
  opacity: 0.6;
}

.search-input:focus {
  border-color: var(--color-primary);
}

.category-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-chip {
  padding: 6px 16px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-outline-variant);
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
  font-family: var(--font-ui);
  font-size: 11px;
  letter-spacing: 0.05em;
  font-weight: 700;
  text-transform: uppercase;
}

.filter-chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-chip.active {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-on-primary);
}

.word-count {
  color: var(--color-on-surface-variant);
  font-size: 13px;
}

/* Word list */
.word-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.word-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  transition: all 200ms ease;
}

.word-card:hover {
  border-color: var(--color-outline);
}

.word-card.mastered {
  border-color: var(--color-secondary);
  border-color: color-mix(in srgb, var(--color-secondary) 40%, transparent);
}

.word-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.word-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.word-text {
  font-size: 22px;
  color: var(--color-on-surface);
  letter-spacing: -0.02em;
}

.word-category {
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background-color: var(--color-surface-container-high);
  color: var(--color-on-surface-variant);
  font-size: 10px;
}

.mastered-btn {
  padding: 4px;
  border: none;
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
  display: flex;
  align-items: center;
}

.mastered-btn.active {
  color: var(--color-secondary);
}

.mastered-btn:hover {
  color: var(--color-primary);
}

.word-definition {
  color: var(--color-on-surface-variant);
}
</style>
