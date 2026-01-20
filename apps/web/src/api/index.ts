import type { HNItem, HNUser, StoriesResponse, StoryType } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
}

export async function getStories(type: StoryType, page = 1, limit = 30): Promise<StoriesResponse> {
  return fetchJSON<StoriesResponse>(`${API_BASE}/stories/${type}?page=${page}&limit=${limit}`);
}

export async function getItem(id: number): Promise<HNItem> {
  return fetchJSON<HNItem>(`${API_BASE}/item/${id}`);
}

export async function getItemWithComments(id: number, depth = 3): Promise<HNItem> {
  return fetchJSON<HNItem>(`${API_BASE}/item/${id}/comments?depth=${depth}`);
}

export async function getUser(username: string): Promise<HNUser> {
  return fetchJSON<HNUser>(`${API_BASE}/user/${username}`);
}
