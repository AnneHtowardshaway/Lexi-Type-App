<script setup lang="ts">
import { ref, computed } from 'vue';

// Mock data
const stats = ref({
  avgWpm: 104.2,
  bestWpm: 112.0,
  avgAccuracy: 98.3,
  totalSessions: 47,
  totalTime: '3h 24m',
  currentStreak: 5,
});

const weeklyWpm = [95, 98, 94, 102, 101, 106, 104];
const weeklyRawWpm = [98, 101, 99, 108, 105, 110, 108];
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Session {
  date: string;
  mode: string;
  wpm: number;
  accuracy: string;
  time: string;
}

const recentSessions = ref<Session[]>([
  { date: 'Today, 14:23', mode: 'Code / JS', wpm: 108.5, accuracy: '99.1%', time: '02:00' },
  { date: 'Today, 10:15', mode: 'Words / 50', wpm: 112.0, accuracy: '97.8%', time: '00:45' },
  { date: 'Yesterday, 21:04', mode: 'Quotes / Med', wpm: 98.2, accuracy: '100%', time: '01:12' },
  { date: 'Yesterday, 19:30', mode: 'Code / Python', wpm: 101.4, accuracy: '96.5%', time: '03:00' },
]);

// Heatmap data (12 weeks x 7 days)
const heatmapData = computed(() => {
  const data: number[][] = [];
  for (let w = 0; w < 12; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      const rand = Math.random();
      let level = 0;
      if (rand > 0.6) level = 1;
      if (rand > 0.8) level = 2;
      if (rand > 0.9) level = 3;
      if (rand > 0.95) level = 4;
      // Recent days more active
      if (w === 11 && d > 3) {
        level = Math.floor(Math.random() * 2) + 3;
      }
      week.push(level);
    }
    data.push(week);
  }
  return data;
});

// Chart SVG path for WPM line
const chartHeight = 200;
const chartWidth = 600;
const maxWpm = Math.max(...weeklyRawWpm) + 5;
const minWpm = Math.min(...weeklyWpm) - 5;

function getChartPoint(value: number, index: number): { x: number; y: number } {
  const x = (index / (weeklyWpm.length - 1)) * chartWidth;
  const y = chartHeight - ((value - minWpm) / (maxWpm - minWpm)) * chartHeight;
  return { x, y };
}

const wpmPath = computed(() => {
  return weeklyWpm.map((v, i) => {
    const p = getChartPoint(v, i);
    return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }).join(' ');
});

const wpmAreaPath = computed(() => {
  const line = weeklyWpm.map((v, i) => {
    const p = getChartPoint(v, i);
    return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }).join(' ');
  return `${line} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;
});

const rawWpmPath = computed(() => {
  return weeklyRawWpm.map((v, i) => {
    const p = getChartPoint(v, i);
    return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }).join(' ');
});

const wpmPoints = computed(() => {
  return weeklyWpm.map((v, i) => getChartPoint(v, i));
});
</script>

<template>
  <div class="statistics-page">
    <!-- Page Header -->
    <div class="page-header">
      <h2 class="page-title font-ui-header" style="color: var(--color-primary)">Performance Overview</h2>
      <p class="font-ui-body" style="color: var(--color-on-surface-variant)">
        Track your typing progress and identify areas for improvement.
      </p>
    </div>

    <!-- Metric Cards -->
    <div class="metrics-grid">
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Avg WPM</span>
        <span class="metric-value font-display-typing">{{ stats.avgWpm }}</span>
        <span class="metric-delta positive font-mono-stats">+2.1</span>
      </div>
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Best WPM</span>
        <span class="metric-value font-display-typing">{{ stats.bestWpm }}</span>
        <span class="metric-delta positive font-mono-stats">+4.0</span>
      </div>
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Accuracy</span>
        <span class="metric-value font-display-typing">{{ stats.avgAccuracy }}%</span>
        <span class="metric-delta neutral font-mono-stats">stable</span>
      </div>
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Sessions</span>
        <span class="metric-value font-display-typing">{{ stats.totalSessions }}</span>
        <span class="metric-delta font-mono-stats">{{ stats.totalTime }}</span>
      </div>
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Best Streak</span>
        <span class="metric-value font-display-typing">{{ stats.currentStreak }}d</span>
        <span class="metric-delta font-mono-stats">current</span>
      </div>
      <div class="metric-card glass-panel">
        <span class="metric-label font-ui-label-caps">Time Typed</span>
        <span class="metric-value font-display-typing">{{ stats.totalTime }}</span>
        <span class="metric-delta font-mono-stats">total</span>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <!-- WPM Trend Chart -->
      <div class="chart-panel glass-panel">
        <div class="chart-header">
          <h3 class="font-ui-label-caps" style="color: var(--color-on-surface-variant)">WPM Trend (7d)</h3>
          <div class="chart-legend">
            <span class="legend-item">
              <span class="legend-dot" style="background: var(--color-primary)"></span>
              <span class="font-mono-stats">WPM</span>
            </span>
            <span class="legend-item">
              <span class="legend-dot dashed"></span>
              <span class="font-mono-stats">Raw</span>
            </span>
          </div>
        </div>
        <div class="chart-container">
          <svg :viewBox="`0 0 ${chartWidth} ${chartHeight}`" class="chart-svg">
            <!-- Grid lines -->
            <line
              v-for="i in 5" :key="i"
              :x1="0" :y1="(chartHeight / 5) * i"
              :x2="chartWidth" :y2="(chartHeight / 5) * i"
              stroke="var(--color-outline-variant)"
              stroke-opacity="0.2"
              stroke-width="1"
            />
            <!-- Area fill -->
            <path :d="wpmAreaPath" fill="url(#wpmGradient)" />
            <!-- Raw WPM line -->
            <path
              :d="rawWpmPath"
              fill="none"
              stroke="var(--color-outline-variant)"
              stroke-width="1"
              stroke-dasharray="5,5"
            />
            <!-- WPM line -->
            <path
              :d="wpmPath"
              fill="none"
              stroke="var(--color-primary)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <!-- Data points -->
            <circle
              v-for="(p, i) in wpmPoints" :key="i"
              :cx="p.x" :cy="p.y" r="4"
              fill="var(--color-surface)"
              stroke="var(--color-primary)"
              stroke-width="2"
            />
            <!-- Gradient definition -->
            <defs>
              <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.3" />
                <stop offset="100%" stop-color="var(--color-primary)" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <!-- X-axis labels -->
          <div class="chart-x-labels">
            <span v-for="day in weekDays" :key="day" class="font-mono-stats">{{ day }}</span>
          </div>
        </div>
      </div>

      <!-- Heatmap -->
      <div class="heatmap-panel glass-panel">
        <h3 class="font-ui-label-caps" style="color: var(--color-on-surface-variant)">Activity Heatmap</h3>
        <div class="heatmap-grid">
          <div v-for="(week, wIdx) in heatmapData" :key="wIdx" class="heatmap-week">
            <div
              v-for="(level, dIdx) in week"
              :key="dIdx"
              :class="['heatmap-cell', `heat-${level}`]"
              :title="`${level * 15} sessions`"
            ></div>
          </div>
        </div>
        <div class="heatmap-legend">
          <span class="font-mono-stats">Less</span>
          <div v-for="i in 5" :key="i" :class="['heatmap-cell', `heat-${i - 1}`]"></div>
          <span class="font-mono-stats">More</span>
        </div>
      </div>
    </div>

    <!-- Recent Sessions Table -->
    <div class="sessions-panel glass-panel">
      <div class="sessions-header">
        <h3 class="font-ui-label-caps" style="color: var(--color-on-surface-variant)">Recent Sessions</h3>
      </div>
      <div class="sessions-table-wrapper">
        <table class="sessions-table">
          <thead>
            <tr>
              <th class="font-ui-label-caps">Date / Time</th>
              <th class="font-ui-label-caps">Mode</th>
              <th class="font-ui-label-caps">WPM</th>
              <th class="font-ui-label-caps">Acc</th>
              <th class="font-ui-label-caps text-right">Time</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(session, idx) in recentSessions" :key="idx" class="session-row">
              <td class="font-mono-stats" style="color: var(--color-on-surface-variant)">{{ session.date }}</td>
              <td>
                <span class="mode-badge font-mono-stats">{{ session.mode }}</span>
              </td>
              <td class="font-mono-stats" style="color: var(--color-primary); font-weight: 500">{{ session.wpm }}</td>
              <td class="font-mono-stats">{{ session.accuracy }}</td>
              <td class="font-mono-stats text-right" style="color: var(--color-on-surface-variant)">{{ session.time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.statistics-page {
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

/* Metrics grid */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.metric-card {
  padding: 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-label {
  color: var(--color-on-surface-variant);
  font-size: 11px;
}

.metric-value {
  color: var(--color-on-surface);
  font-size: 28px;
  line-height: 1.2;
}

.metric-delta {
  font-size: 12px;
  color: var(--color-on-surface-variant);
}

.metric-delta.positive {
  color: var(--color-secondary);
}

/* Charts row */
.charts-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 16px;
}

.chart-panel,
.heatmap-panel {
  padding: 24px;
  border-radius: var(--radius-lg);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.chart-legend {
  display: flex;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-on-surface-variant);
  font-size: 12px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
}

.legend-dot.dashed {
  background: var(--color-outline-variant);
}

.chart-container {
  position: relative;
}

.chart-svg {
  width: 100%;
  height: 200px;
}

.chart-x-labels {
  display: flex;
  justify-content: space-between;
  padding: 8px 0 0;
  color: var(--color-on-surface-variant);
  font-size: 12px;
}

/* Heatmap */
.heatmap-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.heatmap-grid {
  display: flex;
  gap: 4px;
  flex: 1;
}

.heatmap-week {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.heatmap-cell {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 3px;
  min-width: 12px;
  min-height: 12px;
}

.heat-0 { background-color: var(--color-surface-container-high); }
.heat-1 { background-color: color-mix(in srgb, var(--color-primary) 25%, var(--color-surface-container-high)); }
.heat-2 { background-color: color-mix(in srgb, var(--color-primary) 50%, var(--color-surface-container-high)); }
.heat-3 { background-color: color-mix(in srgb, var(--color-primary) 75%, var(--color-surface-container-high)); }
.heat-4 { background-color: var(--color-primary); }

.heatmap-legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  font-size: 11px;
  color: var(--color-on-surface-variant);
}

.heatmap-legend .heatmap-cell {
  width: 12px;
  height: 12px;
  min-width: 12px;
  min-height: 12px;
}

/* Sessions table */
.sessions-panel {
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.sessions-header {
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-outline-variant);
}

.sessions-table-wrapper {
  overflow-x: auto;
}

.sessions-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.sessions-table th {
  padding: 12px 24px;
  color: var(--color-on-surface-variant);
  font-weight: 400;
  font-size: 11px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  background-color: var(--color-surface-container-lowest);
}

.sessions-table td {
  padding: 16px 24px;
  font-size: 14px;
}

.session-row {
  border-bottom: 1px solid color-mix(in srgb, var(--color-outline-variant) 30%, transparent);
  transition: background-color 200ms ease;
  cursor: pointer;
}

.session-row:hover {
  background-color: color-mix(in srgb, var(--color-surface-variant) 20%, transparent);
}

.mode-badge {
  padding: 2px 10px;
  background-color: var(--color-surface-container-highest);
  border-radius: var(--radius-sm);
  font-size: 12px;
}

.text-right {
  text-align: right;
}
</style>
