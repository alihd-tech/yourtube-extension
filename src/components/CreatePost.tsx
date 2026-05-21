import React, { useState } from 'react';
import { Image, Smile, MapPin, X } from 'lucide-react';
import { User } from '../types';
import { useYouTubeIntegration } from '../hooks/useYouTubeIntegration';

interface CreatePostProps {
  onCreatePost: (content: string, image?: string) => void;
  currentUser: User;
}

export function CreatePost({ onCreatePost, currentUser }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const { pendingVideo, clearPendingVideo, shareCurrentVideo, isOnYouTube } = useYouTubeIntegration();

  // Auto-fill content when there's a pending video
  React.useEffect(() => {
    if (pendingVideo && !content) {
      setContent(`Check out this amazing video: "${pendingVideo.title}" by ${pendingVideo.channel}`);
      setImageUrl(pendingVideo.thumbnail);
    }
  }, [pendingVideo, content]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onCreatePost(content.trim(), imageUrl || undefined);
      setContent('');
      setImageUrl('');
      setShowImageInput(false);
      clearPendingVideo();
    }
  };

  const handleShareFromYouTube = async () => {
    const video = await shareCurrentVideo();
    if (video) {
      setContent(`Check out this amazing video: "${video.title}" by ${video.channel}`);
      setImageUrl(video.thumbnail);
    }
  };
  const sampleImages = [
    'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1172253/pexels-photo-1172253.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1561020/pexels-photo-1561020.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'
  ];

  return (
    <div className="p-4 animate-slide-up">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 p-5 hover-lift">
        <div className="flex space-x-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.displayName}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0 ring-2 ring-gray-100 dark:ring-gray-700 smooth-transition"
          />
          <div className="flex-1">
            <form onSubmit={handleSubmit}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share a YouTube video or what's on your mind..."
                className="w-full resize-none border-none focus:outline-none bg-transparent text-lg placeholder-gray-500 dark:placeholder-gray-400 font-medium leading-relaxed"
                rows={4}
                maxLength={280}
              />
              
              {showImageInput && (
                <div className="mt-4 space-y-4 animate-slide-up">
                  <div className="flex items-center space-x-2">
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="Enter YouTube video URL or image URL..."
                      className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 smooth-transition"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setShowImageInput(false);
                        setImageUrl('');
                      }}
                      className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 font-medium">Or choose from samples:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {sampleImages.map((url, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setImageUrl(url)}
                          className="relative aspect-video rounded-xl overflow-hidden hover:opacity-80 smooth-transition hover:scale-105"
                        >
                          <img
                            src={url}
                            alt={`Sample ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {imageUrl && (
                    <div className="mt-4">
                      <img
                        src={imageUrl}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-xl smooth-transition"
                      />
                    </div>
                  )}
                </div>
              )}
              
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100/50 dark:border-gray-700/50">
                <div className="flex space-x-3">
                  {isOnYouTube && (
                    <button
                      type="button"
                      onClick={handleShareFromYouTube}
                      className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl smooth-transition hover:scale-105"
                      title="Share current YouTube video"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5,3 19,12 5,21 5,3"></polygon>
                      </svg>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowImageInput(!showImageInput)}
                    className="p-2.5 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl smooth-transition hover:scale-105"
                  >
                    <Image size={18} />
                  </button>
                  <button
                    type="button"
                    className="p-2.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition hover:scale-105"
                  >
                    <Smile size={18} />
                  </button>
                  <button
                    type="button"
                    className="p-2.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl smooth-transition hover:scale-105"
                  >
                    <MapPin size={18} />
                  </button>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                    {280 - content.length}
                  </span>
                  <button
                    type="submit"
                    disabled={!content.trim()}
                    className="bg-primary-500 text-white px-6 py-2 rounded-xl font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-600 smooth-transition hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/25"
                  >
                    Post
                  </button>
                </div>
              </div>
            </form>
            
            {pendingVideo && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                <div className="flex items-center space-x-2 text-red-600 dark:text-red-400 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21 5,3"></polygon>
                  </svg>
                  <span className="font-medium">YouTube video ready to share!</span>
                  <button
                    onClick={clearPendingVideo}
                    className="ml-auto text-red-500 hover:text-red-700"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}