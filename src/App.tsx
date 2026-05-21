import React, { useState, useEffect, useCallback } from 'react';
import { Home, Plus, User, Search, Moon, Sun, Play, BookOpen, Users, LogOut } from 'lucide-react';
import { Feed } from './components/Feed';
import { CreatePost } from './components/CreatePost';
import { Profile } from './components/Profile';
import { Search as SearchComponent } from './components/Search';
import { Auth } from './components/Auth';
import { Library } from './components/Library';
import { Friends } from './components/Friends';
import { useLocalStorage } from './hooks/useLocalStorage';
import { authAPI } from './types/auth';
import { Post, User as UserType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'feed' | 'create' | 'profile' | 'search' | 'library' | 'friends'>('feed');
  const [posts, setPosts] = useLocalStorage<Post[]>('yourtube_posts', []);
  const [currentUser, setCurrentUser] = useLocalStorage<UserType | null>('yourtube_user', null);
  const [authToken, setAuthToken] = useLocalStorage<string | null>('yourtube_token', null);
  const [isDark, setIsDark] = useLocalStorage<boolean>('yourtube_theme', false);

  const toggleTheme = useCallback(() => {
    setIsDark(!isDark);
  }, [isDark, setIsDark]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
  }, [isDark]);

  const handleLogin = (user: UserType, token: string) => {
    setCurrentUser(user);
    setAuthToken(token);
  };

  const handleLogout = async () => {
    await authAPI.logout();
    setCurrentUser(null);
    setAuthToken(null);
    setCurrentView('feed');
  };

  // Show auth screen if not logged in
  if (!currentUser || !authToken) {
    return <Auth onLogin={handleLogin} />;
  }

  const handleCreatePost = (content: string, image?: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      userId: currentUser.id,
      username: currentUser.username,
      displayName: currentUser.displayName,
      avatar: currentUser.avatar,
      content,
      image,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: [],
      likedBy: []
    };
    
    setPosts([newPost, ...posts]);
    setCurrentUser(prev => ({ ...prev, posts: prev.posts + 1 }));
    setCurrentView('feed');
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedBy.includes(currentUser.id);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedBy: isLiked 
            ? post.likedBy.filter(id => id !== currentUser.id)
            : [...post.likedBy, currentUser.id]
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, content: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            id: Date.now().toString(),
            userId: currentUser.id,
            username: currentUser.username,
            displayName: currentUser.displayName,
            content,
            timestamp: new Date().toISOString()
          }]
        };
      }
      return post;
    }));
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return <CreatePost onCreatePost={handleCreatePost} currentUser={currentUser} />;
      case 'profile':
        return <Profile user={currentUser} posts={posts} onUpdateUser={setCurrentUser} />;
      case 'search':
        return <SearchComponent posts={posts} onLike={handleLike} onComment={handleComment} currentUser={currentUser} />;
      case 'library':
        return <Library />;
      case 'friends':
        return <Friends />;
      default:
        return <Feed posts={posts} onLike={handleLike} onComment={handleComment} currentUser={currentUser} />;
    }
  };

  return (
    <div className={`w-[400px] h-[600px] bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white smooth-transition ${isDark ? 'dark' : ''}`}>
      {/* Header */}
      <header className="glass-effect border-b border-gray-200/50 dark:border-gray-700/50 p-4 flex items-center justify-between sticky top-0 z-10 smooth-transition">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center smooth-transition">
            <Play size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
            Yourtube
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition hover:scale-105 active:scale-95"
          >
            {isDark ? (
              <Sun size={18} className="text-yellow-500" />
            ) : (
              <Moon size={18} className="text-gray-600" />
            )}
          </button>
          <button
            onClick={handleLogout}
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition hover:scale-105 active:scale-95"
          >
            <LogOut size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-16 animate-fade-in">
        {renderCurrentView()}
      </main>

      {/* Navigation */}
      <nav className="glass-effect border-t border-gray-200/50 dark:border-gray-700/50 p-2 grid grid-cols-6 gap-1 fixed bottom-0 w-[400px] smooth-transition">
        <button
          onClick={() => setCurrentView('feed')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'feed' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Home size={20} />
        </button>
        <button
          onClick={() => setCurrentView('library')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'library' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <BookOpen size={20} />
        </button>
        <button
          onClick={() => setCurrentView('search')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'search' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Search size={20} />
        </button>
        <button
          onClick={() => setCurrentView('create')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'create' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Plus size={20} />
        </button>
        <button
          onClick={() => setCurrentView('friends')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'friends' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Users size={20} />
        </button>
        <button
          onClick={() => setCurrentView('profile')}
          className={`p-3 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            currentView === 'profile' 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <User size={20} />
        </button>
      </nav>
    </div>
  );
}

export default App;