<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import type { HNUser } from '../types';
import { getUser } from '../api';
import Spinner from '../components/Spinner.vue';

const props = defineProps<{
  username: string;
}>();

const route = useRoute();
const user = ref<HNUser | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

const userName = computed(() => props.username || (route.params.username as string));

const createdDate = computed(() => {
  if (!user.value?.created) return '';
  return new Date(user.value.created * 1000).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
});

const accountAge = computed(() => {
  if (!user.value?.created) return '';
  const days = Math.floor((Date.now() / 1000 - user.value.created) / 86400);
  if (days < 30) return `${days} days`;
  if (days < 365) return `${Math.floor(days / 30)} months`;
  const years = Math.floor(days / 365);
  return `${years} year${years > 1 ? 's' : ''}`;
});

async function loadUser() {
  loading.value = true;
  error.value = null;

  try {
    user.value = await getUser(userName.value);
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load user';
  } finally {
    loading.value = false;
  }
}

watch(userName, loadUser, { immediate: true });
</script>

<template>
  <div class="user-view">
    <Spinner v-if="loading && !user" />

    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="user" class="user-profile">
      <h1 class="username">{{ user.id }}</h1>

      <dl class="user-info">
        <div class="info-row">
          <dt>Created:</dt>
          <dd>{{ createdDate }} ({{ accountAge }} ago)</dd>
        </div>
        <div class="info-row">
          <dt>Karma:</dt>
          <dd>{{ user.karma?.toLocaleString() }}</dd>
        </div>
        <div v-if="user.about" class="info-row about">
          <dt>About:</dt>
          <dd v-html="user.about"></dd>
        </div>
      </dl>

      <div class="external-links">
        <a
          :href="`https://news.ycombinator.com/user?id=${user.id}`"
          target="_blank"
          rel="noopener"
          class="external-link"
        >
          View on Hacker News
        </a>
        <a
          :href="`https://news.ycombinator.com/submitted?id=${user.id}`"
          target="_blank"
          rel="noopener"
          class="external-link"
        >
          Submissions
        </a>
        <a
          :href="`https://news.ycombinator.com/threads?id=${user.id}`"
          target="_blank"
          rel="noopener"
          class="external-link"
        >
          Comments
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.user-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem;
}

.error {
  background: #fee;
  border: 1px solid #fcc;
  color: #c00;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.user-profile {
  background: #f6f6ef;
  padding: 1.5rem;
}

.username {
  font-size: 1.5rem;
  margin: 0 0 1.5rem;
  color: #ff6600;
}

.user-info {
  margin: 0;
}

.info-row {
  display: flex;
  margin-bottom: 0.75rem;
}

.info-row dt {
  font-weight: bold;
  width: 6rem;
  color: #828282;
}

.info-row dd {
  margin: 0;
  flex: 1;
}

.info-row.about {
  flex-direction: column;
}

.info-row.about dt {
  margin-bottom: 0.5rem;
}

.info-row.about dd {
  background: #fff;
  padding: 1rem;
  border-radius: 4px;
  line-height: 1.6;
}

.info-row.about dd :deep(a) {
  color: #0066cc;
}

.external-links {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
  display: flex;
  gap: 1rem;
}

.external-link {
  color: #ff6600;
  text-decoration: none;
  font-size: 0.9rem;
}

.external-link:hover {
  text-decoration: underline;
}
</style>
