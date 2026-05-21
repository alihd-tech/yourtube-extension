import React, { useState } from 'react';
import { BookOpen, Clock, Heart, Share2, Play, Trash2 } from 'lucide-react';
import { Video } from '../types';

export function Library() {
  const [activeTab, setActiveTab] = useState<'saved' | 'shared' | 'history'>('saved');

  const sampleVideos: Video[] = [
    {
      id: '1',
      title: 'How to Build a React App in 2024',
      thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://youtube.com/watch?v=example1',
      duration: '15:32',
      views: '1.2M',
      uploadedBy: 'TechGuru',
      savedAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'Amazing Nature Documentary',
      thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://youtube.com/watch?v=example2',
      duration: '42:18',
      views: '3.8M',
      uploadedBy: 'NatureChannel',
      savedAt: '2024-01-14'
    },
    {
      id: '3',
      title: 'Cooking Masterclass: Italian Pasta',
      thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://youtube.com/watch?v=example3',
      duration: '28:45',
      views: '892K',
      uploadedBy: 'ChefMario',
      savedAt: '2024-01-13'
    }
  ];

  const tabs = [
    { id: 'saved', label: 'Saved', icon: Heart, count: sampleVideos.length },
    { id: 'shared', label: 'Shared', icon: Share2, count: 12 },
    { id: 'history', label: 'History', icon: Clock, count: 45 }
  ];

  const handleRemoveVideo = (videoId: string) => {
    // Handle video removal
    console.log('Remove video:', videoId);
  };

  const handleOpenVideo = (url: string) => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url });
    } else {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="p-4 space-y-5 animate-slide-up">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <BookOpen size={20} className="text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Library</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Your saved and shared content</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-1">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl smooth-transition ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon size={16} />
                <span className="font-medium text-sm">{tab.label}</span>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'saved' && (
          <div className="space-y-3">
            {sampleVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-4 hover-lift smooth-transition"
              >
                <div className="flex space-x-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-20 h-14 rounded-lg object-cover"
                    />
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-2 leading-tight">
                      {video.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {video.uploadedBy} • {video.views} views
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Saved on {new Date(video.savedAt!).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg smooth-transition">
                      <Play 
                        size={14} 
                        className="text-primary-500" 
                        onClick={() => handleOpenVideo(video.url)}
                      />
                    </button>
                    <button
                      onClick={() => handleRemoveVideo(video.id)}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg smooth-transition"
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'shared' && (
          <div className="text-center py-12">
            <Share2 size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">No shared videos yet</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Videos you share with friends will appear here
            </p>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="text-center py-12">
            <Clock size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">No watch history</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Your viewing history will be saved here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}