<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import type { HNItem, StoryType } from '../types';
import { getStories } from '../api';
import StoryItem from '../components/StoryItem.vue';
import Spinner from '../components/Spinner.vue';

const route = useRoute();
const stories = ref<HNItem[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const page = ref(1);
const hasMore = ref(true);
const total = ref(0);

const type = computed(() => (route.params.type as StoryType) || 'top');

const title = computed(() => {
  const titles: Record<StoryType, string> = {
    top: 'Top Stories',
    new: 'New Stories',
    best: 'Best Stories',
    ask: 'Ask HN',
    show: 'Show HN',
    job: 'Jobs',
  };
  return titles[type.value];
});

async function loadStories(reset = false) {
  if (loading.value) return;

  loading.value = true;
  error.value = null;

  if (reset) {
    page.value = 1;
    stories.value = [];
  }

  try {
    const data = await getStories(type.value, page.value);
    stories.value = reset ? data.stories : [...stories.value, ...data.stories];
    hasMore.value = data.hasMore;
    total.value = data.total;
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load stories';
  } finally {
    loading.value = false;
  }
}

function loadMore() {
  if (!loading.value && hasMore.value) {
    page.value++;
    loadStories();
  }
}

watch(type, () => {
  loadStories(true);
}, { immediate: true });
</script>

<template>
  <div class="stories-view">
    <h1 class="title">{{ title }}</h1>

    <div v-if="error" class="error">{{ error }}</div>

    <div class="stories-list">
      <StoryItem
        v-for="(story, index) in stories"
        :key="story.id"
        :story="story"
        :rank="index + 1"
      />
    </div>

    <Spinner v-if="loading" />

    <button
      v-if="!loading && hasMore"
      class="load-more"
      @click="loadMore"
    >
      Load More
    </button>

    <p v-if="!loading && stories.length > 0" class="count">
      Showing {{ stories.length }} of {{ total }} stories
    </p>
  </div>
</template>

<style scoped>
.stories-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem;
}

.title {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: #000;
}

.error {
  background: #fee;
  border: 1px solid #fcc;
  color: #c00;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.stories-list {
  background: #f6f6ef;
  padding: 0.5rem 1rem;
}

.load-more {
  display: block;
  width: 100%;
  padding: 0.75rem;
  margin-top: 1rem;
  background: #ff6600;
  color: #fff;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 4px;
}

.load-more:hover {
  background: #e55c00;
}

.count {
  text-align: center;
  color: #828282;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}
</style>
