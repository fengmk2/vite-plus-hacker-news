export interface HNItem {
  id: number;
  deleted?: boolean;
  type: 'job' | 'story' | 'comment' | 'poll' | 'pollopt';
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
  children?: HNItem[];
}

export interface HNUser {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
}

export interface StoriesResponse {
  stories: HNItem[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export type StoryType = 'top' | 'new' | 'best' | 'ask' | 'show' | 'job';
