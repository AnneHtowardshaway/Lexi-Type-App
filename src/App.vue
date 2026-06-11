<script setup lang="ts">
import SideNavBar from './components/SideNavBar.vue';
import TopAppBar from './components/TopAppBar.vue';
</script>

<template>
  <div class="app-layout">
    <SideNavBar />
    <main class="main-content">
      <TopAppBar />
      <div class="page-container">
        <router-view />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  flex: 1;
  margin-left: 260px;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow-y: auto;
}

.page-container {
  max-width: 880px;
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--spacing-container-padding) var(--spacing-section-margin);
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-element-gap);
}
</style>
