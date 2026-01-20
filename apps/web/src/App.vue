<script setup lang="ts">
import NavBar from './components/NavBar.vue';
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <p>
        Built with
        <a href="https://github.com/voidzero-dev/vite-plus" target="_blank" rel="noopener">vite-plus</a>
        &middot;
        Data from
        <a href="https://news.ycombinator.com" target="_blank" rel="noopener">Hacker News</a>
      </p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}

.footer {
  background: #f6f6ef;
  padding: 1rem;
  text-align: center;
  font-size: 0.85rem;
  color: #828282;
  border-top: 2px solid #ff6600;
}

.footer a {
  color: #ff6600;
  text-decoration: none;
}

.footer a:hover {
  text-decoration: underline;
}
</style>
