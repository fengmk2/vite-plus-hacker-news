<script setup lang="ts">
import type { HNItem } from '../types';
import { computed } from 'vue';

const props = defineProps<{
  story: HNItem;
  rank?: number;
}>();

const timeAgo = computed(() => {
  if (!props.story.time) return '';
  const seconds = Math.floor((Date.now() / 1000) - props.story.time);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
});

const hostname = computed(() => {
  if (!props.story.url) return '';
  try {
    return new URL(props.story.url).hostname.replace('www.', '');
  } catch {
    return '';
  }
});
</script>

<template>
  <article class="story-item">
    <div class="rank" v-if="rank">{{ rank }}.</div>
    <div class="content">
      <h2 class="title">
        <a v-if="story.url" :href="story.url" target="_blank" rel="noopener">
          {{ story.title }}
        </a>
        <router-link v-else :to="`/item/${story.id}`">
          {{ story.title }}
        </router-link>
        <span v-if="hostname" class="hostname">({{ hostname }})</span>
      </h2>
      <div class="meta">
        <span class="score">{{ story.score }} points</span>
        <span class="by">
          by <router-link :to="`/user/${story.by}`">{{ story.by }}</router-link>
        </span>
        <span class="time">{{ timeAgo }}</span>
        <router-link :to="`/item/${story.id}`" class="comments">
          {{ story.descendants ?? 0 }} comments
        </router-link>
      </div>
    </div>
  </article>
</template>

<style scoped>
.story-item {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 0;
}

.rank {
  color: #828282;
  min-width: 2rem;
  text-align: right;
}

.content {
  flex: 1;
}

.title {
  font-size: 1rem;
  font-weight: normal;
  margin: 0 0 0.25rem;
}

.title a {
  color: #000;
  text-decoration: none;
}

.title a:visited {
  color: #828282;
}

.title a:hover {
  text-decoration: underline;
}

.hostname {
  font-size: 0.8rem;
  color: #828282;
  margin-left: 0.25rem;
}

.meta {
  font-size: 0.8rem;
  color: #828282;
}

.meta > * {
  margin-right: 0.5rem;
}

.meta a {
  color: #828282;
  text-decoration: none;
}

.meta a:hover {
  text-decoration: underline;
}
</style>
