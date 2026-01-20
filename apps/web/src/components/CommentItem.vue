<script setup lang="ts">
import type { HNItem } from '../types';
import { computed, ref } from 'vue';

const props = defineProps<{
  comment: HNItem;
  depth?: number;
}>();

const collapsed = ref(false);

const timeAgo = computed(() => {
  if (!props.comment.time) return '';
  const seconds = Math.floor((Date.now() / 1000) - props.comment.time);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
});

const currentDepth = computed(() => props.depth ?? 0);
</script>

<template>
  <div class="comment" :class="{ collapsed }" :style="{ marginLeft: `${currentDepth * 1.5}rem` }">
    <div class="comment-header" v-if="!comment.deleted && !comment.dead">
      <button class="toggle" @click="collapsed = !collapsed">
        [{{ collapsed ? '+' : '-' }}]
      </button>
      <router-link :to="`/user/${comment.by}`" class="by">{{ comment.by }}</router-link>
      <span class="time">{{ timeAgo }}</span>
    </div>
    <div v-if="comment.deleted" class="deleted">[deleted]</div>
    <div v-else-if="comment.dead" class="dead">[dead]</div>
    <template v-else>
      <div v-if="!collapsed" class="comment-body" v-html="comment.text"></div>
      <div v-if="!collapsed && comment.children?.length" class="children">
        <CommentItem
          v-for="child in comment.children"
          :key="child.id"
          :comment="child"
          :depth="currentDepth + 1"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.comment {
  padding: 0.5rem 0;
  border-left: 2px solid #eee;
  padding-left: 0.75rem;
}

.comment.collapsed {
  padding-bottom: 0;
}

.comment-header {
  font-size: 0.8rem;
  color: #828282;
  margin-bottom: 0.25rem;
}

.toggle {
  background: none;
  border: none;
  color: #828282;
  cursor: pointer;
  padding: 0;
  margin-right: 0.5rem;
  font-family: monospace;
}

.toggle:hover {
  color: #ff6600;
}

.by {
  color: #828282;
  text-decoration: none;
  margin-right: 0.5rem;
}

.by:hover {
  text-decoration: underline;
}

.time {
  color: #828282;
}

.comment-body {
  font-size: 0.9rem;
  line-height: 1.5;
  word-wrap: break-word;
}

.comment-body :deep(a) {
  color: #0066cc;
  text-decoration: none;
}

.comment-body :deep(a:hover) {
  text-decoration: underline;
}

.comment-body :deep(pre) {
  background: #f6f6f6;
  padding: 0.5rem;
  overflow-x: auto;
}

.comment-body :deep(code) {
  font-family: monospace;
  background: #f6f6f6;
  padding: 0.1rem 0.25rem;
}

.deleted,
.dead {
  color: #828282;
  font-style: italic;
}

.children {
  margin-top: 0.5rem;
}
</style>
