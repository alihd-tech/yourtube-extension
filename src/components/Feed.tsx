import React from 'react';
import { Play } from 'lucide-react';
import { PostCard } from './PostCard';
import { Post, User } from '../types';

interface FeedProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  currentUser: User;
}

export function Feed({ posts, onLike, onComment, currentUser }: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="p-8 text-center animate-fade-in">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Play size={32} className="text-white" />
        </div>
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Welcome to Yourtube!</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
          Share your favorite YouTube videos and content with the community. Start by creating your first post.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 animate-slide-up">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onComment={onComment}
          currentUser={currentUser}
        />
      ))}
    </div>
  );
}