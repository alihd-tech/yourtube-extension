import React, { useState } from 'react';
import { Users, UserPlus, UserCheck, Search, MessageCircle } from 'lucide-react';
import { Friend } from '../types';

export function Friends() {
  const [activeTab, setActiveTab] = useState<'friends' | 'followers' | 'following'>('friends');
  const [searchQuery, setSearchQuery] = useState('');

  const sampleFriends: Friend[] = [
    {
      id: '1',
      username: 'techguru',
      displayName: 'Tech Guru',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: true,
      mutualFriends: 12
    },
    {
      id: '2',
      username: 'videocreator',
      displayName: 'Video Creator',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: false,
      mutualFriends: 8
    },
    {
      id: '3',
      username: 'musiclover',
      displayName: 'Music Lover',
      avatar: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      isFollowing: true,
      mutualFriends: 5
    }
  ];

  const tabs = [
    { id: 'friends', label: 'Friends', count: 24 },
    { id: 'followers', label: 'Followers', count: 156 },
    { id: 'following', label: 'Following', count: 89 }
  ];

  const filteredFriends = sampleFriends.filter(friend =>
    friend.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleFollow = (friendId: string) => {
    console.log('Toggle follow:', friendId);
  };

  return (
    <div className="p-4 space-y-5 animate-slide-up">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <Users size={20} className="text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Friends</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Connect with video enthusiasts</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-3.5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search friends..."
          className="w-full bg-gray-100 dark:bg-gray-700 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white dark:focus:bg-gray-600 smooth-transition font-medium"
        />
      </div>

      {/* Tabs */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-1">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl smooth-transition ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="font-medium text-sm">{tab.label}</span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Friends List */}
      <div className="space-y-3">
        {filteredFriends.map((friend) => (
          <div
            key={friend.id}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-4 hover-lift smooth-transition"
          >
            <div className="flex items-center space-x-3">
              <img
                src={friend.avatar}
                alt={friend.displayName}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-700"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {friend.displayName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  @{friend.username}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  {friend.mutualFriends} mutual friends
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition">
                  <MessageCircle size={16} className="text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={() => handleToggleFollow(friend.id)}
                  className={`px-4 py-2 rounded-xl font-medium text-sm smooth-transition hover:scale-105 active:scale-95 ${
                    friend.isFollowing
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
                      : 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25'
                  }`}
                >
                  {friend.isFollowing ? (
                    <>
                      <UserCheck size={14} className="inline mr-1" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus size={14} className="inline mr-1" />
                      Follow
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredFriends.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Users size={48} className="text-gray-400 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">No friends found</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Try searching with a different name or username
          </p>
        </div>
      )}
    </div>
  );
}