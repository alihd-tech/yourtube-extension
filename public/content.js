// Content script for YouTube integration
(function() {
  'use strict';

  let youtubeShareButton = null;
  let currentVideoData = null;

  // Extract video information from YouTube page
  function extractVideoInfo() {
    const videoId = new URLSearchParams(window.location.search).get('v');
    if (!videoId) return null;

    const titleElement = document.querySelector('h1.ytd-video-primary-info-renderer yt-formatted-string, h1.style-scope.ytd-video-primary-info-renderer');
    const channelElement = document.querySelector('#owner-name a, .ytd-channel-name a');
    const viewsElement = document.querySelector('.view-count, #info-text');
    const thumbnailElement = document.querySelector('video');

    return {
      id: videoId,
      url: window.location.href,
      title: titleElement ? titleElement.textContent.trim() : 'YouTube Video',
      channel: channelElement ? channelElement.textContent.trim() : 'Unknown Channel',
      views: viewsElement ? viewsElement.textContent.trim() : '0 views',
      thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      timestamp: Date.now()
    };
  }

  // Create Yourtube share button
  function createShareButton() {
    if (youtubeShareButton) return;

    const button = document.createElement('button');
    button.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="5,3 19,12 5,21 5,3"></polygon>
      </svg>
      <span>Share to Yourtube</span>
    `;
    button.style.cssText = `
      display: flex;
      align-items: center;
      gap: 8px;
      background: #ef4444;
      color: white;
      border: none;
      border-radius: 18px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      margin-left: 8px;
      z-index: 9999;
    `;

    button.addEventListener('mouseenter', () => {
      button.style.background = '#dc2626';
      button.style.transform = 'scale(1.05)';
    });

    button.addEventListener('mouseleave', () => {
      button.style.background = '#ef4444';
      button.style.transform = 'scale(1)';
    });

    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      shareToYourtube();
    });

    youtubeShareButton = button;
    return button;
  }

  // Add share button to YouTube interface
  function addShareButton() {
    // Try multiple selectors for different YouTube layouts
    const selectors = [
      '#actions-inner', // New layout
      '#menu-container #top-level-buttons-computed', // Old layout
      '.ytd-menu-renderer', // Alternative
      '#actions' // Fallback
    ];

    for (const selector of selectors) {
      const container = document.querySelector(selector);
      if (container && !container.querySelector('[data-yourtube-share]')) {
        const shareButton = createShareButton();
        shareButton.setAttribute('data-yourtube-share', 'true');
        container.appendChild(shareButton);
        break;
      }
    }
  }

  // Share video to Yourtube
  function shareToYourtube() {
    currentVideoData = extractVideoInfo();
    if (!currentVideoData) {
      alert('Could not extract video information');
      return;
    }

    // Store video data for the extension popup
    chrome.runtime.sendMessage({
      action: 'shareVideo',
      url: currentVideoData.url,
      title: currentVideoData.title,
      thumbnail: currentVideoData.thumbnail,
      channel: currentVideoData.channel,
      views: currentVideoData.views
    }, (response) => {
      if (response && response.success) {
        // Show success notification
        showNotification('Video ready to share! Open Yourtube extension.');
      }
    });
  }

  // Show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ef4444;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      z-index: 10000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
      style.remove();
    }, 3000);
  }

  // Initialize when page loads
  function initialize() {
    // Wait for YouTube to load
    const checkForElements = setInterval(() => {
      if (document.querySelector('#actions, #menu-container')) {
        addShareButton();
        clearInterval(checkForElements);
      }
    }, 1000);

    // Stop checking after 10 seconds
    setTimeout(() => clearInterval(checkForElements), 10000);
  }

  // Handle YouTube's dynamic navigation
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      youtubeShareButton = null;
      setTimeout(initialize, 1000); // Delay to let YouTube load
    }
  }).observe(document, { subtree: true, childList: true });

  // Initial load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getCurrentVideo') {
      sendResponse(extractVideoInfo());
    }
  });
})();