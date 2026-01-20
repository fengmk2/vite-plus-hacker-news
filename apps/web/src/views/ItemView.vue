<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import type { HNItem } from '../types';
import { getItemWithComments } from '../api';
import CommentItem from '../components/CommentItem.vue';
import Spinner from '../components/Spinner.vue';

const props = defineProps<{
  id: string;
}>();

const route = useRoute();
const item = ref<HNItem | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

const itemId = computed(() => parseInt(props.id || (route.params.id as string)));

const timeAgo = computed(() => {
  if (!item.value?.time) return '';
  const seconds = Math.floor((Date.now() / 1000) - item.value.time);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
});

const hostname = computed(() => {
  if (!item.value?.url) return '';
  try {
    return new URL(item.value.url).hostname.replace('www.', '');
  } catch {
    return '';
  }
});

async function loadItem() {
  loading.value = true;
  error.value = null;

  try {
    item.value = await getItemWithComments(itemId.value, 5);
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load item';
  } finally {
    loading.value = false;
  }
}

watch(itemId, loadItem, { immediate: true });
</script>

<template>
  <div class="item-view">
    <Spinner v-if="loading && !item" />

    <div v-if="error" class="error">{{ error }}</div>

    <article v-if="item" class="item">
      <header class="item-header">
        <h1 class="title">
          <a v-if="item.url" :href="item.url" target="_blank" rel="noopener">
            {{ item.title }}
          </a>
          <span v-else>{{ item.title }}</span>
          <span v-if="hostname" class="hostname">({{ hostname }})</span>
        </h1>
        <div class="meta">
          <span class="score">{{ item.score }} points</span>
          <span class="by">
            by <router-link :to="`/user/${item.by}`">{{ item.by }}</router-link>
          </span>
          <span class="time">{{ timeAgo }}</span>
          <span class="comments">{{ item.descendants ?? 0 }} comments</span>
        </div>
      </header>

      <div v-if="item.text" class="item-text" v-html="item.text"></div>

      <section v-if="item.children?.length" class="comments-section">
        <h2 class="comments-title">Comments</h2>
        <div class="comments-list">
          <CommentItem
            v-for="comment in item.children"
            :key="comment.id"
            :comment="comment"
            :depth="0"
          />
        </div>
      </section>

      <div v-else-if="!loading" class="no-comments">
        No comments yet.
      </div>
    </article>
  </div>
</template>

<style scoped>
.item-view {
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

.item {
  background: #f6f6ef;
  padding: 1rem;
}

.item-header {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ddd;
}

.title {
  font-size: 1.25rem;
  font-weight: normal;
  margin: 0 0 0.5rem;
}

.title a {
  color: #000;
  text-decoration: none;
}

.title a:hover {
  text-decoration: underline;
}

.hostname {
  font-size: 0.9rem;
  color: #828282;
  margin-left: 0.5rem;
}

.meta {
  font-size: 0.85rem;
  color: #828282;
}

.meta > * {
  margin-right: 0.75rem;
}

.meta a {
  color: #828282;
  text-decoration: none;
}

.meta a:hover {
  text-decoration: underline;
}

.item-text {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #fff;
  border-radius: 4px;
  line-height: 1.6;
}

.item-text :deep(a) {
  color: #0066cc;
}

.comments-section {
  margin-top: 1.5rem;
}

.comments-title {
  font-size: 1rem;
  margin-bottom: 1rem;
  color: #828282;
}

.no-comments {
  color: #828282;
  font-style: italic;
  text-align: center;
  padding: 2rem;
}
</style>
