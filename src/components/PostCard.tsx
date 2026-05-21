import React, { useState } from 'react';
import { Heart, MessageCircle, Share, MoreVertical } from 'lucide-react';
import { Post, User } from '../types';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  currentUser: User;
}

export function PostCard({ post, onLike, onComment, currentUser }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const isLiked = post.likedBy.includes(currentUser.id);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(post.id, commentText.trim());
      setCommentText('');
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h`;
    return `${Math.floor(minutes / 1440)}d`;
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover-lift smooth-transition animate-scale-in">
      {/* Header */}
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src={post.avatar}
            alt={post.displayName}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-700 smooth-transition"
          />
          <div>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">{post.displayName}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">
              @{post.username} · {formatTimestamp(post.timestamp)}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition">
          <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 pb-4">
        <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200 font-medium">{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="Post content"
            className="mt-4 rounded-xl w-full h-48 object-cover smooth-transition hover:scale-[1.02]"
          />
        )}
      </div>

      {/* Actions */}
      <div className="px-5 py-4 border-t border-gray-100/50 dark:border-gray-700/50 flex items-center justify-between">
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl smooth-transition hover:scale-105 active:scale-95 ${
            isLiked
              ? 'text-red-500 bg-red-50 dark:bg-red-900/30'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Heart size={16} className={isLiked ? 'fill-current' : ''} />
          <span className="text-sm font-medium">{post.likes}</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 smooth-transition hover:scale-105 active:scale-95"
        >
          <MessageCircle size={16} />
          <span className="text-sm font-medium">{post.comments.length}</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 smooth-transition hover:scale-105 active:scale-95">
          <Share size={16} />
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="border-t border-gray-100/50 dark:border-gray-700/50 p-5 space-y-4 animate-slide-up">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex space-x-3">
              <div className="w-7 h-7 bg-gradient-to-br from-primary-400 to-primary-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-3 smooth-transition">
                  <p className="font-semibold text-xs text-gray-900 dark:text-white mb-1">
                    {comment.displayName}
                  </p>
                  <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{comment.content}</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
                  {formatTimestamp(comment.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          <form onSubmit={handleSubmitComment} className="flex space-x-3 mt-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="w-7 h-7 rounded-full object-cover flex-shrink-0 ring-2 ring-gray-100 dark:ring-gray-700"
            />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 smooth-transition"
            />
          </form>
        </div>
      )}
    </div>
  );
}