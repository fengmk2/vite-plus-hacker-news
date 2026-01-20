<script setup lang="ts">
const navItems = [
  { path: '/top', label: 'top' },
  { path: '/new', label: 'new' },
  { path: '/best', label: 'best' },
  { path: '/ask', label: 'ask' },
  { path: '/show', label: 'show' },
  { path: '/job', label: 'jobs' },
];
</script>

<template>
  <header class="navbar">
    <nav>
      <router-link to="/" class="logo">
        <span class="logo-icon">Y</span>
        <span class="logo-text">Hacker News</span>
      </router-link>
      <div class="nav-links">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
        >
          {{ item.label }}
        </router-link>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  background: #ff6600;
  padding: 0.5rem 1rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

nav {
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #000;
  font-weight: bold;
}

.logo-icon {
  background: #fff;
  color: #ff6600;
  width: 1.5rem;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  border: 1px solid #fff;
}

.logo-text {
  color: #000;
}

.nav-links {
  display: flex;
  gap: 0.75rem;
}

.nav-link {
  color: #000;
  text-decoration: none;
  font-size: 0.9rem;
}

.nav-link:hover {
  text-decoration: underline;
}

.nav-link.router-link-active {
  font-weight: bold;
}
</style>
