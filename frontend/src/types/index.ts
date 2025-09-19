export interface Author {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar?: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
    website?: string;
  };
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  featured: boolean;
  published: boolean;
  publishedAt: string;
  readTime: number;
  tags: string[];
  author: Author;
  views?: number;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  email: string;
  content: string;
  createdAt: string;
  parentId?: string;
  replies?: Comment[];
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export interface BlogFilters {
  search?: string;
  tags?: string[];
  year?: number;
}

// Firebase readiness types
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface FirebasePost extends Omit<Post, 'id'> {
  createdAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
}

export interface FirebaseComment extends Omit<Comment, 'id'> {
  createdAt: any; // Firestore Timestamp
}