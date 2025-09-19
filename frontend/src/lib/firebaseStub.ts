// Firebase configuration and setup stub
// This file contains the structure for Firebase integration
// Replace mockApi with these Firebase functions when ready

/*
// 1. Install Firebase SDK
// npm install firebase

// 2. Set up environment variables in .env.local
// NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
// NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
// NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
// NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
// NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
// NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

// 3. Firebase initialization
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// 4. Firestore API implementations
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs, 
  doc, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Post, Comment, Author, BlogFilters, Tag } from '../types';

export const firebaseApi = {
  // Posts operations
  async listPosts(filters?: BlogFilters): Promise<Post[]> {
    let q = query(
      collection(db, 'posts'),
      where('published', '==', true),
      orderBy('publishedAt', 'desc')
    );

    if (filters?.tags && filters.tags.length > 0) {
      q = query(q, where('tags', 'array-contains-any', filters.tags));
    }

    const snapshot = await getDocs(q);
    let posts = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data(),
      publishedAt: doc.data().publishedAt?.toDate?.()?.toISOString() || doc.data().publishedAt
    } as Post));

    // Client-side filtering for search and year (since Firestore has limited query capabilities)
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      posts = posts.filter(post =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters?.year) {
      posts = posts.filter(post => {
        const postYear = new Date(post.publishedAt).getFullYear();
        return postYear === filters.year;
      });
    }

    return posts;
  },

  async getFeaturedPosts(): Promise<Post[]> {
    const q = query(
      collection(db, 'posts'),
      where('published', '==', true),
      where('featured', '==', true),
      orderBy('publishedAt', 'desc'),
      limit(5)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data(),
      publishedAt: doc.data().publishedAt?.toDate?.()?.toISOString() || doc.data().publishedAt
    } as Post));
  },

  async getPost(slug: string): Promise<Post | null> {
    const q = query(
      collection(db, 'posts'),
      where('slug', '==', slug),
      where('published', '==', true)
    );

    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;

    const postDoc = snapshot.docs[0];
    const post = { 
      id: postDoc.id, 
      ...postDoc.data(),
      publishedAt: postDoc.data().publishedAt?.toDate?.()?.toISOString() || postDoc.data().publishedAt
    } as Post;

    // Increment view count
    await updateDoc(postDoc.ref, {
      views: increment(1)
    });

    return post;
  },

  async savePost(post: Partial<Post>): Promise<Post> {
    const postData = {
      ...post,
      publishedAt: post.publishedAt ? new Date(post.publishedAt) : serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    if (post.id) {
      // Update existing post
      await updateDoc(doc(db, 'posts', post.id), postData);
      return { ...post } as Post;
    } else {
      // Create new post
      const docRef = await addDoc(collection(db, 'posts'), {
        ...postData,
        createdAt: serverTimestamp()
      });
      return { id: docRef.id, ...post } as Post;
    }
  },

  async deletePost(id: string): Promise<boolean> {
    try {
      await deleteDoc(doc(db, 'posts', id));
      return true;
    } catch (error) {
      console.error('Error deleting post:', error);
      return false;
    }
  },

  // Comments operations
  async getComments(postId: string): Promise<Comment[]> {
    const q = query(
      collection(db, 'comments'),
      where('postId', '==', postId),
      orderBy('createdAt', 'desc')
    );

    const snapshot = await getDocs(q);
    const comments = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    } as Comment));

    // Build threaded structure
    const topLevelComments = comments.filter(c => !c.parentId);
    const replies = comments.filter(c => c.parentId);

    return topLevelComments.map(comment => ({
      ...comment,
      replies: replies.filter(reply => reply.parentId === comment.id)
    }));
  },

  async saveComment(comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> {
    const docRef = await addDoc(collection(db, 'comments'), {
      ...comment,
      createdAt: serverTimestamp()
    });

    return {
      id: docRef.id,
      ...comment,
      createdAt: new Date().toISOString()
    };
  },

  // File upload helper
  async uploadImage(file: File, path: string): Promise<string> {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  },

  // Tags operations
  async getTags(): Promise<Tag[]> {
    // This would typically be maintained as a separate collection
    // or computed on the backend via Cloud Functions
    const q = query(
      collection(db, 'posts'),
      where('published', '==', true)
    );

    const snapshot = await getDocs(q);
    const tagCounts: { [key: string]: number } = {};

    snapshot.docs.forEach(doc => {
      const post = doc.data() as Post;
      post.tags?.forEach(tag => {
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

  // Author operations
  async getAuthor(): Promise<Author> {
    const docSnap = await getDoc(doc(db, 'authors', 'julian'));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Author;
    }
    throw new Error('Author not found');
  }
};

// 5. Authentication helpers (if needed)
import { signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';

export const authHelpers = {
  async signIn(email: string, password: string) {
    return await signInWithEmailAndPassword(auth, email, password);
  },

  async signOut() {
    return await firebaseSignOut(auth);
  }
};
*/

// For now, this is just a stub file
// Remove the comments above and implement when ready to connect to Firebase
export const firebaseStub = {
  message: 'Firebase integration ready - uncomment and configure when needed'
};