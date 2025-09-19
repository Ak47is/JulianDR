# Julian D Rozario - Premium Portfolio & Blog Platform

A production-quality, premium portfolio and blog website for Julian D Rozario, Digital Marketer & Business Consultant specializing in licensing advisory services.

## ✨ Features

- **Cinematic Design**: Original purple gradient animations with Framer Motion
- **Professional Portfolio**: Premium layout with modern typography
- **Blog Platform**: Featured article showcase with mock content management
- **Firebase-Ready**: Complete structure prepared for Firebase integration
- **TypeScript**: Full TypeScript implementation for type safety
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: WCAG-compliant with keyboard navigation support
- **SEO Optimized**: Meta tags, semantic HTML, and performance optimized

## 🚀 Tech Stack

**Frontend:**
- React 19+ with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- Lucide React for icons

**Future Backend Integration:**
- Firebase Firestore (database)
- Firebase Storage (file uploads)
- Firebase Authentication (admin)

**Latest Stable Versions**: All packages use the latest stable versions available at install time.

## 📁 Project Structure

```
/app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/        # Header, Footer, Layout
│   │   │   ├── Hero/          # Hero section with animated background
│   │   │   └── Blog/          # Blog components (FeaturedStack)
│   │   ├── pages/             # React pages (Home, About)
│   │   ├── types/             # TypeScript interfaces
│   │   ├── data/              # Mock data (posts.json, author.json)
│   │   └── lib/               # API utilities (mockApi, firebaseStub)
│   └── public/                # Static assets
└── README.md
```

## 🛠 Local Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Environment setup (optional for mock mode):**
   ```bash
   cp .env.example .env
   ```
   Note: `.env` is optional for mock mode. Required only for Firebase integration.

5. **Start development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or for Create React App:
   npm start
   # or
   yarn start
   ```

6. **Open your browser:**
   ```
   http://localhost:3000
   ```

### Quick Start Commands
```bash
# Install dependencies and start development server
cd frontend && yarn install && yarn start

# Build for production
yarn build

# Preview production build locally
yarn build && npx serve -s build
```

## 🎯 Available Pages

- **Homepage** (`/`): Hero section with animated gradient background + featured blog previews
- **About** (`/about`): Professional biography, services, and achievements
- **Blogs** (`/blogs`): Blog listing page *(coming soon)*
- **Blog Detail** (`/blogs/[slug]`): Individual article pages *(coming soon)*
- **Admin** (`/admin`): Content management dashboard *(coming soon)*

## 🔧 Mock Data & Content Management

### Current Implementation
The application uses a mock API layer (`src/lib/mockApi.ts`) that:
- Stores data in localStorage for persistence
- Provides realistic blog content about digital marketing, licensing, and business consulting
- Simulates real API responses with loading states
- Supports CRUD operations for posts and comments

### Sample Content
- 5 featured blog articles covering Julian's expertise areas
- Author profile with social links
- Professional services and achievements data

## 🔥 Firebase Integration Guide

### Step 1: Install Firebase SDK
```bash
npm install firebase
```

### Step 2: Environment Variables
Create `.env.local` with your Firebase config:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### Step 3: Replace Mock API
In your components, replace:
```typescript
import { mockApi } from '../lib/mockApi';
```
with:
```typescript
import { firebaseApi } from '../lib/firebaseStub';
```

### Step 4: Firestore Collections Structure
```
posts/
├── {postId}/
│   ├── title: string
│   ├── slug: string
│   ├── content: string
│   ├── published: boolean
│   ├── featured: boolean
│   ├── tags: string[]
│   ├── publishedAt: timestamp
│   └── author: reference

comments/
├── {commentId}/
│   ├── postId: string
│   ├── author: string
│   ├── content: string
│   ├── createdAt: timestamp
│   └── parentId?: string

authors/
├── julian/
│   ├── name: string
│   ├── title: string
│   ├── bio: string
│   └── social: object
```

### Step 5: Uncomment Firebase Code
Uncomment the implementation in `src/lib/firebaseStub.ts` and follow the inline instructions.

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (#667eea to #764ba2 to #a855f7)
- **Accent**: Pink gradients (#ec4899)
- **Background**: White, Gray-50, Gray-900
- **Text**: Gray-900, Gray-600, White

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)  
- **Accents**: DM Sans (sans-serif)

## 🧪 Testing & Build

### Run Tests
```bash
npm test
# or
yarn test
```

### Create Production Build
```bash
npm run build
# or
yarn build
```

### Preview Production Build
```bash
npm run start
# or
yarn start
```

---

**Built with ❤️ for premium portfolio experiences**

For questions or support, contact: julian@rozario.consulting
