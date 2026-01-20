import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;
const HN_API_BASE = 'https://hacker-news.firebaseio.com/v0';

// CORS middleware for development
app.use((_req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Helper function to fetch from HN API
async function fetchFromHN<T>(path: string): Promise<T> {
  const response = await fetch(`${HN_API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`HN API error: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

// Types
interface HNItem {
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
}

interface HNUser {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
}

// Get item by ID (story, comment, job, poll)
app.get('/api/item/:id', async (req, res) => {
  try {
    const item = await fetchFromHN<HNItem>(`/item/${req.params.id}.json`);
    res.json(item);
  } catch (error) {
    console.error('Error fetching item:', error);
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

// Get user by username
app.get('/api/user/:username', async (req, res) => {
  try {
    const user = await fetchFromHN<HNUser>(`/user/${req.params.username}.json`);
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Get top stories
app.get('/api/topstories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/topstories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching top stories:', error);
    res.status(500).json({ error: 'Failed to fetch top stories' });
  }
});

// Get new stories
app.get('/api/newstories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/newstories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching new stories:', error);
    res.status(500).json({ error: 'Failed to fetch new stories' });
  }
});

// Get best stories
app.get('/api/beststories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/beststories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching best stories:', error);
    res.status(500).json({ error: 'Failed to fetch best stories' });
  }
});

// Get ask stories
app.get('/api/askstories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/askstories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching ask stories:', error);
    res.status(500).json({ error: 'Failed to fetch ask stories' });
  }
});

// Get show stories
app.get('/api/showstories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/showstories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching show stories:', error);
    res.status(500).json({ error: 'Failed to fetch show stories' });
  }
});

// Get job stories
app.get('/api/jobstories', async (_req, res) => {
  try {
    const ids = await fetchFromHN<number[]>('/jobstories.json');
    res.json(ids);
  } catch (error) {
    console.error('Error fetching job stories:', error);
    res.status(500).json({ error: 'Failed to fetch job stories' });
  }
});

// Get max item ID
app.get('/api/maxitem', async (_req, res) => {
  try {
    const maxId = await fetchFromHN<number>('/maxitem.json');
    res.json({ maxId });
  } catch (error) {
    console.error('Error fetching max item:', error);
    res.status(500).json({ error: 'Failed to fetch max item' });
  }
});

// Get stories with full details (paginated)
app.get('/api/stories/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 30;
    const offset = (page - 1) * limit;

    const validTypes = ['top', 'new', 'best', 'ask', 'show', 'job'];
    if (!validTypes.includes(type)) {
      res.status(400).json({ error: 'Invalid story type' });
      return;
    }

    const ids = await fetchFromHN<number[]>(`/${type}stories.json`);
    const paginatedIds = ids.slice(offset, offset + limit);

    const stories = await Promise.all(
      paginatedIds.map(id => fetchFromHN<HNItem>(`/item/${id}.json`))
    );

    res.json({
      stories: stories.filter(Boolean),
      total: ids.length,
      page,
      limit,
      hasMore: offset + limit < ids.length,
    });
  } catch (error) {
    console.error('Error fetching stories:', error);
    res.status(500).json({ error: 'Failed to fetch stories' });
  }
});

// Get comments for an item (recursive)
app.get('/api/item/:id/comments', async (req, res) => {
  try {
    const depth = parseInt(req.query.depth as string) || 2;

    async function fetchComments(id: number, currentDepth: number): Promise<HNItem & { children?: HNItem[] }> {
      const item = await fetchFromHN<HNItem>(`/item/${id}.json`);
      if (!item || currentDepth >= depth || !item.kids?.length) {
        return item;
      }

      const children = await Promise.all(
        item.kids.map(kidId => fetchComments(kidId, currentDepth + 1))
      );

      return { ...item, children: children.filter(Boolean) };
    }

    const itemWithComments = await fetchComments(parseInt(req.params.id), 0);
    res.json(itemWithComments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
