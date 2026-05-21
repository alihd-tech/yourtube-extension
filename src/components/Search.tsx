import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, TrendingUp } from 'lucide-react';
import { Post, User } from '../types';
import { PostCard } from './PostCard';

interface SearchProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  currentUser: User;
}

export function Search({ posts, onLike, onComment, currentUser }: SearchProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    
    const query = searchQuery.toLowerCase();
    return posts.filter(post => 
      post.content.toLowerCase().includes(query) ||
      post.displayName.toLowerCase().includes(query) ||
      post.username.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  const trendingTopics = [
    '#YouTubeVideos',
    '#TechReviews',
    '#Gaming',
    '#Music',
    '#Tutorials'
  ];

  return (
    <div className="p-4 space-y-5 animate-slide-up">
      {/* Search Bar */}
      <div className="relative">
        <SearchIcon size={18} className="absolute left-4 top-3.5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search posts and people..."
          className="w-full bg-gray-100 dark:bg-gray-700 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white dark:focus:bg-gray-600 smooth-transition font-medium"
        />
      </div>

      {/* Trending Topics */}
      {!searchQuery && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-5 hover-lift">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp size={18} className="text-primary-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Trending Topics</h3>
          </div>
          <div className="space-y-3">
            {trendingTopics.map((topic, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(topic)}
                className="block w-full text-left p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 smooth-transition hover:scale-[1.02]"
              >
                <div className="font-semibold text-primary-500">{topic}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {Math.floor(Math.random() * 1000)} posts
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {searchQuery && (
        <div>
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
            {filteredPosts.length} result{filteredPosts.length !== 1 ? 's' : ''} for "{searchQuery}"
          </h3>
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <SearchIcon size={24} className="text-gray-400" />
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">No posts found matching your search.</p>
            </div>
          ) : (
            <div className="space-y-4 animate-slide-up">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={onLike}
                  onComment={onComment}
                  currentUser={currentUser}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Default Feed */}
      {!searchQuery && posts.length > 0 && (
        <div>
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Recent Posts</h3>
          <div className="space-y-4 animate-slide-up">
            {posts.slice(0, 5).map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={onLike}
                onComment={onComment}
                currentUser={currentUser}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}