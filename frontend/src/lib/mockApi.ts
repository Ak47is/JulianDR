import { Post, Comment, Author, BlogFilters, Tag } from '../types';
import postsData from '../data/posts.json';
import authorData from '../data/author.json';

// In-memory storage for posts and comments (simulates database)
let posts: Post[] = postsData as Post[];
let comments: Comment[] = [];
let nextCommentId = 1;

// Local storage helpers
const STORAGE_KEYS = {
  POSTS: 'blog_posts',
  COMMENTS: 'blog_comments',
  NEXT_COMMENT_ID: 'next_comment_id'
};

// Initialize from localStorage if available
const initializeFromStorage = () => {
  try {
    const storedPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
    const storedComments = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const storedNextId = localStorage.getItem(STORAGE_KEYS.NEXT_COMMENT_ID);

    if (storedPosts) {
      posts = JSON.parse(storedPosts);
    }
    if (storedComments) {
      comments = JSON.parse(storedComments);
    }
    if (storedNextId) {
      nextCommentId = parseInt(storedNextId, 10);
    }
  } catch (error) {
    console.error('Error initializing from localStorage:', error);
  }
};

// Save to localStorage
const saveToStorage = () => {
  try {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(comments));
    localStorage.setItem(STORAGE_KEYS.NEXT_COMMENT_ID, nextCommentId.toString());
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Initialize on load
initializeFromStorage();

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Posts API
  async listPosts(filters?: BlogFilters): Promise<Post[]> {
    await delay(300);
    
    let filteredPosts = [...posts.filter(post => post.published)];

    // Apply filters
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.content.toLowerCase().includes(searchTerm) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters?.tags && filters.tags.length > 0) {
      filteredPosts = filteredPosts.filter(post =>
        filters.tags!.some(tag => post.tags.includes(tag))
      );
    }

    if (filters?.year) {
      filteredPosts = filteredPosts.filter(post => {
        const postYear = new Date(post.publishedAt).getFullYear();
        return postYear === filters.year;
      });
    }

    // Sort by published date (newest first)
    return filteredPosts.sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  },

  async getFeaturedPosts(): Promise<Post[]> {
    await delay(200);
    return posts
      .filter(post => post.published && post.featured)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 5);
  },

  async getPost(slug: string): Promise<Post | null> {
    await delay(250);
    const post = posts.find(p => p.slug === slug && p.published);
    
    if (post) {
      // Increment view count
      post.views = (post.views || 0) + 1;
      saveToStorage();
    }
    
    return post || null;
  },

  async savePost(post: Partial<Post>): Promise<Post> {
    await delay(400);
    
    if (post.id) {
      // Update existing post
      const index = posts.findIndex(p => p.id === post.id);
      if (index !== -1) {
        posts[index] = { ...posts[index], ...post } as Post;
        saveToStorage();
        return posts[index];
      }
    }

    // Create new post
    const newPost: Post = {
      id: Date.now().toString(),
      slug: post.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '',
      title: post.title || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      coverImage: post.coverImage || '',
      featured: post.featured || false,
      published: post.published || false,
      publishedAt: post.publishedAt || new Date().toISOString(),
      readTime: post.readTime || Math.ceil((post.content?.split(' ').length || 0) / 200),
      tags: post.tags || [],
      author: authorData as Author,
      views: 0
    };

    posts.push(newPost);
    saveToStorage();
    return newPost;
  },

  async deletePost(id: string): Promise<boolean> {
    await delay(200);
    const index = posts.findIndex(p => p.id === id);
    if (index !== -1) {
      posts.splice(index, 1);
      saveToStorage();
      return true;
    }
    return false;
  },

  // Comments API
  async getComments(postId: string): Promise<Comment[]> {
    await delay(200);
    const postComments = comments.filter(c => c.postId === postId);
    
    // Build threaded structure
    const topLevelComments = postComments.filter(c => !c.parentId);
    const replies = postComments.filter(c => c.parentId);

    return topLevelComments.map(comment => ({
      ...comment,
      replies: replies.filter(reply => reply.parentId === comment.id)
    })).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async saveComment(comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> {
    await delay(300);
    
    const newComment: Comment = {
      ...comment,
      id: nextCommentId.toString(),
      createdAt: new Date().toISOString()
    };

    comments.push(newComment);
    nextCommentId++;
    saveToStorage();
    
    return newComment;
  },

  // Tags API
  async getTags(): Promise<Tag[]> {
    await delay(150);
    const tagCounts: { [key: string]: number } = {};
    
    posts.filter(post => post.published).forEach(post => {
      post.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });

    return Object.entries(tagCounts).map(([name, count]) => ({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      count
    })).sort((a, b) => b.count - a.count);
  },

  // Author API
  async getAuthor(): Promise<Author> {
    await delay(100);
    return authorData as Author;
  },

  // Search API
  async searchPosts(query: string): Promise<Post[]> {
    return this.listPosts({ search: query });
  }
};

// FIREBASE HOOKS: Replace mockApi calls with Firebase operations
// TODO: Implement Firebase Firestore integration
// Example Firebase implementation points:
/*
import { collection, query, where, orderBy, limit, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

export const firebaseApi = {
  async listPosts(filters?: BlogFilters): Promise<Post[]> {
    let q = query(
      collection(db, 'posts'),
      where('published', '==', true),
      orderBy('publishedAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
  },
  
  async savePost(post: Partial<Post>): Promise<Post> {
    if (post.id) {
      await updateDoc(doc(db, 'posts', post.id), post);
      return { ...post } as Post;
    } else {
      const docRef = await addDoc(collection(db, 'posts'), post);
      return { id: docRef.id, ...post } as Post;
    }
  }
  // ... other Firebase implementations
};
*/