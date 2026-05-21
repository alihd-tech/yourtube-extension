import { useState, useEffect } from 'react';

interface YouTubeVideo {
  id: string;
  url: string;
  title: string;
  channel: string;
  views: string;
  thumbnail: string;
  timestamp: number;
}

export function useYouTubeIntegration() {
  const [pendingVideo, setPendingVideo] = useState<YouTubeVideo | null>(null);
  const [isOnYouTube, setIsOnYouTube] = useState(false);

  useEffect(() => {
    // Check if we're on YouTube
    const checkCurrentTab = async () => {
      if (typeof chrome !== 'undefined' && chrome.tabs) {
        try {
          const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
          setIsOnYouTube(tab.url?.includes('youtube.com') || false);
        } catch (error) {
          console.log('Not in extension context');
        }
      }
    };

    // Check for pending shared video
    const checkPendingShare = async () => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        try {
          const result = await chrome.storage.local.get('pendingShare');
          if (result.pendingShare) {
            setPendingVideo(result.pendingShare);
          }
        } catch (error) {
          console.log('Storage not available');
        }
      }
    };

    checkCurrentTab();
    checkPendingShare();

    // Listen for storage changes
    if (typeof chrome !== 'undefined' && chrome.storage) {
      const handleStorageChange = (changes: any) => {
        if (changes.pendingShare) {
          setPendingVideo(changes.pendingShare.newValue || null);
        }
      };

      chrome.storage.onChanged.addListener(handleStorageChange);
      return () => chrome.storage.onChanged.removeListener(handleStorageChange);
    }
  }, []);

  const getCurrentVideo = async (): Promise<YouTubeVideo | null> => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab.id && tab.url?.includes('youtube.com')) {
          const response = await chrome.tabs.sendMessage(tab.id, { action: 'getCurrentVideo' });
          return response;
        }
      } catch (error) {
        console.log('Could not get current video:', error);
      }
    }
    return null;
  };

  const clearPendingVideo = async () => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      try {
        await chrome.storage.local.remove('pendingShare');
        setPendingVideo(null);
      } catch (error) {
        console.log('Could not clear pending video');
      }
    }
  };

  const shareCurrentVideo = async () => {
    const video = await getCurrentVideo();
    if (video) {
      setPendingVideo(video);
      return video;
    }
    return null;
  };

  return {
    pendingVideo,
    isOnYouTube,
    getCurrentVideo,
    clearPendingVideo,
    shareCurrentVideo
  };
}