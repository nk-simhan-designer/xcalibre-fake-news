
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  isVerified?: boolean;
}

export type CredibilityLevel = 'Reliable' | 'Needs Context' | 'Potentially Misleading';

export interface Analysis {
  score: number; // 0-100
  bias: 'Left' | 'Center' | 'Right' | 'Hidden';
  clickbait: number; // 0-100
  explanation: string;
  references: string[];
  level: CredibilityLevel;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  createdAt: string;
  likes: number;
  reposts: number;
  replies: number;
  media?: string[];
  analysis?: Analysis;
  communityNotes?: string;
}

export interface Trend {
  id: string;
  name: string;
  postCount: number;
  category: string;
}
