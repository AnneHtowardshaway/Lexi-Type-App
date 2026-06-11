<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

// Sample word pool
const wordPool = [
  'the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog',
  'function', 'const', 'let', 'var', 'return', 'import', 'export',
  'async', 'await', 'class', 'interface', 'type', 'enum', 'module',
  'string', 'number', 'boolean', 'array', 'object', 'null', 'undefined',
  'true', 'false', 'if', 'else', 'for', 'while', 'switch', 'case',
  'break', 'continue', 'try', 'catch', 'throw', 'new', 'delete',
  'typeof', 'instanceof', 'in', 'of', 'this', 'super', 'extends',
  'implements', 'private', 'public', 'protected', 'static', 'readonly',
];

const words = ref<string[]>([]);
const currentWordIndex = ref(0);
const currentInput = ref('');
const startTime = ref<number | null>(null);
const isCompleted = ref(false);
const totalKeystrokes = ref(0);
const correctKeystrokes = ref(0);
const typedWords = ref<{ word: string; correct: boolean }[]>([]);

// Generate random words
function generateWords(count: number): string[] {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(wordPool[Math.floor(Math.random() * wordPool.length)]);
  }
  return result;
}

// Initialize
function init() {
  words.value = generateWords(30);
  currentWordIndex.value = 0;
  currentInput.value = '';
  startTime.value = null;
  isCompleted.value = false;
  totalKeystrokes.value = 0;
  correctKeystrokes.value = 0;
  typedWords.value = [];
}

// WPM calculation
const wpm = computed(() => {
  if (!startTime.value) return 0;
  const elapsed = (Date.now() - startTime.value) / 1000 / 60; // minutes
  if (elapsed === 0) return 0;
  return Math.round(typedWords.value.length / elapsed);
});

// Accuracy
const accuracy = computed(() => {
  if (totalKeystrokes.value === 0) return 100;
  return Math.round((correctKeystrokes.value / totalKeystrokes.value) * 100);
});

// Current word
const currentWord = computed(() => words.value[currentWordIndex.value] || '');

// Character-level comparison for current input
const charStates = computed(() => {
  const word = currentWord.value;
  const input = currentInput.value;
  const states: ('correct' | 'incorrect' | 'pending')[] = [];

  for (let i = 0; i < word.length; i++) {
    if (i < input.length) {
      states.push(input[i] === word[i] ? 'correct' : 'incorrect');
    } else {
      states.push('pending');
    }
  }
  return states;
});

// Handle keydown
function onKeyDown(e: KeyboardEvent) {
  if (isCompleted.value) return;

  // Start timer on first keystroke
  if (!startTime.value && e.key.length === 1) {
    startTime.value = Date.now();
  }

  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (currentInput.value.length > 0) {
      // Check if word is correct
      const isCorrect = currentInput.value === currentWord.value;
      typedWords.value.push({ word: currentInput.value, correct: isCorrect });

      // Move to next word
      currentWordIndex.value++;
      currentInput.value = '';

      // Check completion
      if (currentWordIndex.value >= words.value.length) {
        isCompleted.value = true;
      }
    }
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    if (currentInput.value.length > 0) {
      currentInput.value = currentInput.value.slice(0, -1);
    }
  } else if (e.key.length === 1) {
    e.preventDefault();
    totalKeystrokes.value++;
    if (currentInput.value.length < currentWord.value.length) {
      const expectedChar = currentWord.value[currentInput.value.length];
      if (e.key === expectedChar) {
        correctKeystrokes.value++;
      }
    }
    currentInput.value += e.key;
  }
}

// Restart
function restart() {
  init();
}

onMounted(() => {
  init();
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <div class="typing-page">
    <!-- Stats bar -->
    <div class="stats-bar">
      <div class="stat-item">
        <span class="stat-value font-mono-stats">{{ wpm }}</span>
        <span class="stat-label font-ui-label-caps">WPM</span>
      </div>
      <div class="stat-item">
        <span class="stat-value font-mono-stats">{{ accuracy }}%</span>
        <span class="stat-label font-ui-label-caps">Accuracy</span>
      </div>
      <div class="stat-item">
        <span class="stat-value font-mono-stats">{{ currentWordIndex }}/{{ words.length }}</span>
        <span class="stat-label font-ui-label-caps">Progress</span>
      </div>
      <button class="restart-btn" @click="restart" title="Restart">
        <span class="material-symbols-outlined">refresh</span>
      </button>
    </div>

    <!-- Typing area -->
    <div class="typing-area glass-panel" v-if="!isCompleted">
      <div class="words-display">
        <span
          v-for="(word, wIdx) in words"
          :key="wIdx"
          :class="[
            'word-block',
            {
              'word-typed-correct': wIdx < currentWordIndex && typedWords[wIdx]?.correct,
              'word-typed-incorrect': wIdx < currentWordIndex && !typedWords[wIdx]?.correct,
              'word-current': wIdx === currentWordIndex,
              'word-upcoming': wIdx > currentWordIndex,
            }
          ]"
        >
          <template v-if="wIdx === currentWordIndex">
            <span
              v-for="(char, cIdx) in word"
              :key="cIdx"
              :class="['char', `char-${charStates[cIdx]}`]"
            >{{ char }}</span>
            <span v-if="currentInput.length > word.length" class="char char-extra">
              {{ currentInput.slice(word.length) }}
            </span>
            <span class="caret"></span>
          </template>
          <template v-else>
            {{ word }}
          </template>
        </span>
      </div>
    </div>

    <!-- Completion screen -->
    <div v-else class="completion glass-panel">
      <h2 class="completion-title font-display-typing">Session Complete</h2>
      <div class="completion-stats">
        <div class="completion-stat">
          <span class="completion-stat-value font-display-typing">{{ wpm }}</span>
          <span class="completion-stat-label font-ui-label-caps">Words Per Minute</span>
        </div>
        <div class="completion-stat">
          <span class="completion-stat-value font-display-typing">{{ accuracy }}%</span>
          <span class="completion-stat-label font-ui-label-caps">Accuracy</span>
        </div>
        <div class="completion-stat">
          <span class="completion-stat-value font-display-typing">{{ words.length }}</span>
          <span class="completion-stat-label font-ui-label-caps">Words Typed</span>
        </div>
      </div>
      <button class="restart-btn-large" @click="restart">
        <span class="material-symbols-outlined">refresh</span>
        <span>Try Again</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.typing-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-element-gap);
  padding-top: 24px;
}

/* Stats bar */
.stats-bar {
  display: flex;
  align-items: center;
  gap: 32px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  color: var(--color-primary);
  font-size: 28px;
  font-weight: 500;
  line-height: 1;
}

.stat-label {
  color: var(--color-on-surface-variant);
  font-size: 11px;
}

.restart-btn {
  margin-left: auto;
  padding: 8px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-outline-variant);
  background: transparent;
  color: var(--color-on-surface-variant);
  cursor: pointer;
  transition: all 200ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.restart-btn:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

/* Typing area */
.typing-area {
  padding: 32px;
  border-radius: var(--radius-lg);
  min-height: 200px;
  cursor: text;
}

.words-display {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  line-height: 2;
}

.word-block {
  font-family: var(--font-display-typing);
  font-size: var(--text-display-typing);
  line-height: var(--lh-display-typing);
  letter-spacing: -0.02em;
  font-weight: 500;
  position: relative;
  display: inline-flex;
  align-items: baseline;
}

.word-upcoming {
  color: var(--color-outline-variant);
}

.word-typed-correct {
  color: var(--color-secondary);
}

.word-typed-incorrect {
  color: var(--color-error);
}

.word-current {
  color: var(--color-on-surface);
}

.char {
  position: relative;
}

.char-correct {
  color: var(--color-secondary);
}

.char-incorrect {
  color: var(--color-error);
  text-decoration: underline;
  text-decoration-color: var(--color-error);
  text-underline-offset: 4px;
}

.char-pending {
  color: var(--color-on-surface);
}

.char-extra {
  color: var(--color-error);
  opacity: 0.6;
}

/* Caret */
.caret {
  position: absolute;
  left: -2px;
  bottom: 0;
  width: 2px;
  height: 1.1em;
  background-color: var(--color-primary);
  border-radius: 1px;
  box-shadow: 0 0 8px var(--color-primary);
  animation: caret-blink 1s ease-in-out infinite;
}

@keyframes caret-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Completion */
.completion {
  padding: 48px;
  border-radius: var(--radius-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.completion-title {
  color: var(--color-primary);
  font-size: 36px;
}

.completion-stats {
  display: flex;
  gap: 48px;
}

.completion-stat {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.completion-stat-value {
  color: var(--color-on-surface);
  font-size: 48px;
}

.completion-stat-label {
  color: var(--color-on-surface-variant);
}

.restart-btn-large {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px;
  border-radius: var(--radius-sm);
  border: none;
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  font-family: var(--font-ui);
  font-size: var(--text-ui-body);
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms ease;
}

.restart-btn-large:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}
</style>
