// Background script for Yourtube extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Yourtube extension installed');
});

// Listen for tab updates to detect YouTube pages
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes('youtube.com')) {
    // Inject content script if needed
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    }).catch(err => {
      // Script might already be injected
      console.log('Content script injection skipped:', err.message);
    });
  }
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideoInfo') {
    // Process video information
    sendResponse({ success: true });
  } else if (request.action === 'shareVideo') {
    // Handle video sharing
    chrome.storage.local.set({
      pendingShare: {
        url: request.url,
        title: request.title,
        thumbnail: request.thumbnail,
        timestamp: Date.now()
      }
    });
    sendResponse({ success: true });
  }
});

// Context menu for sharing videos
chrome.contextMenus.create({
  id: 'shareToYourtube',
  title: 'Share to Yourtube',
  contexts: ['page', 'link'],
  documentUrlPatterns: ['https://www.youtube.com/*', 'https://youtube.com/*']
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'shareToYourtube') {
    // Open extension popup or handle sharing
    chrome.action.openPopup();
  }
});