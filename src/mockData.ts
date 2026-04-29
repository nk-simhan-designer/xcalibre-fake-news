
import { Post, User, Trend } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'XCalibre Guardian',
    username: 'xcalibre_official',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=xcalibre',
    isVerified: true,
    bio: 'Official XCalibre AI systems account. Fighting misinformation one post at a time.'
  },
  {
    id: 'u2',
    name: 'Alex Rivera',
    username: 'arivera',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Tech enthusiast and digital explorer.'
  },
  {
    id: 'u3',
    name: 'Sarah Chen',
    username: 'schen_news',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    isVerified: true,
    bio: 'Journalist focusing on digital ethics.'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    content: 'Welcome to XCalibre! Our AI detection system is now live. Every post can be analyzed for credibility with a single click. Let\'s build a more informed digital space together. #XCalibre #AIFactCheck',
    createdAt: new Date().toISOString(),
    likes: 1250,
    reposts: 450,
    replies: 89,
    analysis: {
      score: 98,
      bias: 'Center',
      clickbait: 5,
      explanation: 'This is an official announcement from a verified source with purely factual information about the platform.',
      references: ['https://xcalibre.com/mission'],
      level: 'Reliable'
    }
  },
  {
    id: 'p2',
    userId: 'u2',
    content: 'Did you guys hear? They just found a secret tunnel under the moon! 🌕🚀 Definitely hiding something. #MoonSecrets #BreakingNews',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    likes: 42,
    reposts: 12,
    replies: 5,
    analysis: {
      score: 12,
      bias: 'Hidden',
      clickbait: 95,
      explanation: 'This claim lacks any scientific evidence and originates from unverified conspiracy theories. It uses sensationalist language intended to provoke emotional responses.',
      references: ['https://nasa.gov/lunar-exploration', 'https://en.wikipedia.org/wiki/Moon_landing_conspiracy_theories'],
      level: 'Potentially Misleading'
    }
  },
  {
    id: 'p3',
    userId: 'u3',
    content: 'New report suggests that local city councils are seeing a 20% increase in renewable energy adoption this quarter. Great progress for our green goals. #Sustainability #LocalNews',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    likes: 310,
    reposts: 85,
    replies: 24,
    analysis: {
      score: 85,
      bias: 'Center',
      clickbait: 10,
      explanation: 'The information aligns with recent municipal data reports, though specific city-by-city breakdowns are still pending official publication.',
      references: ['https://green-city-data.org/report-2024'],
      level: 'Reliable'
    },
    communityNotes: 'The 20% figure refers specifically to residential solar permits, not total energy production.'
  }
];

export const MOCK_TRENDS: Trend[] = [
  { id: 't1', name: 'AI Regulation', postCount: 25400, category: 'Technology' },
  { id: 't2', name: 'Global Summit 2024', postCount: 18200, category: 'Politics' },
  { id: 't3', name: 'XCalibre', postCount: 12500, category: 'Trending' },
  { id: 't4', name: 'GreenEnergy', postCount: 9400, category: 'Sustainability' },
  { id: 't5', name: 'Web3', postCount: 8100, category: 'Tech' },
];
