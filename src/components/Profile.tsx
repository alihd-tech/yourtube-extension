import React, { useState } from 'react';
import { CreditCard as Edit, Calendar, MapPin, Link as LinkIcon, Plus } from 'lucide-react';
import { User, Post } from '../types';
import { PostCard } from './PostCard';

interface ProfileProps {
  user: User;
  posts: Post[];
  onUpdateUser: (user: User) => void;
}

export function Profile({ user, posts, onUpdateUser }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    displayName: user.displayName,
    username: user.username,
    avatar: user.avatar
  });

  const userPosts = posts.filter(post => post.userId === user.id);

  const handleSave = () => {
    onUpdateUser({
      ...user,
      displayName: editForm.displayName,
      username: editForm.username,
      avatar: editForm.avatar
    });
    setIsEditing(false);
  };

  const sampleAvatars = [
    'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
  ];

  return (
    <div className="pb-4 animate-slide-up">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 h-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-primary-700/20"></div>
      </div>
      
      <div className="relative px-5 pb-5">
        <div className="flex items-end justify-between -mt-14">
          <img
            src={user.avatar}
            alt={user.displayName}
            className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-900 object-cover shadow-xl smooth-transition"
          />
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-5 py-2.5 rounded-xl font-semibold text-sm border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 smooth-transition flex items-center space-x-2 shadow-lg hover:scale-105 active:scale-95"
          >
            <Edit size={14} />
            <span>Edit Profile</span>
          </button>
        </div>

        {isEditing ? (
          <div className="mt-5 space-y-5 animate-scale-in">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">Display Name</label>
              <input
                type="text"
                value={editForm.displayName}
                onChange={(e) => setEditForm(prev => ({ ...prev, displayName: e.target.value }))}
                className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 smooth-transition font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">Username</label>
              <input
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 smooth-transition font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">Avatar</label>
              <div className="grid grid-cols-4 gap-3">
                {sampleAvatars.map((avatar, index) => (
                  <button
                    key={index}
                    onClick={() => setEditForm(prev => ({ ...prev, avatar }))}
                    className={`w-14 h-14 rounded-full overflow-hidden border-2 smooth-transition hover:scale-105 ${
                      editForm.avatar === avatar ? 'border-primary-500 shadow-lg' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 smooth-transition hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/25"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditForm({
                    displayName: user.displayName,
                    username: user.username,
                    avatar: user.avatar
                  });
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white py-3 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 smooth-transition hover:scale-105 active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.displayName}</h2>
            <p className="text-gray-600 dark:text-gray-400 font-medium">@{user.username}</p>
            
            <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Calendar size={14} />
                <span className="font-medium">Joined March 2024</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span className="font-medium">Earth</span>
              </div>
            </div>

            <div className="flex space-x-6 mt-5 text-sm">
              <div>
                <span className="font-bold text-gray-900 dark:text-white text-base">{user.following}</span>
                <span className="text-gray-600 dark:text-gray-400 ml-1 font-medium">Following</span>
              </div>
              <div>
                <span className="font-bold text-gray-900 dark:text-white text-base">{user.followers}</span>
                <span className="text-gray-600 dark:text-gray-400 ml-1 font-medium">Followers</span>
              </div>
              <div>
                <span className="font-bold text-gray-900 dark:text-white text-base">{user.posts}</span>
                <span className="text-gray-600 dark:text-gray-400 ml-1 font-medium">Posts</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Posts */}
      <div className="border-t border-gray-200/50 dark:border-gray-700/50 mt-8">
        <div className="p-5">
          <h3 className="font-semibold text-lg mb-5 text-gray-900 dark:text-white">Your Posts</h3>
          {userPosts.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Plus size={24} className="text-gray-400" />
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">No posts yet. Create your first post!</p>
            </div>
          ) : (
            <div className="space-y-4 animate-slide-up">
              {userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={() => {}}
                  onComment={() => {}}
                  currentUser={user}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}