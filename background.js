/**
 * FauxIt - Background Service Worker
 * Handles context menu creation and communication with content scripts
 */

// Context menu ID for easy reference
const CONTEXT_MENU_ID = 'fauxItPopulate';

/**
 * Initialize extension on installation
 */
chrome.runtime.onInstalled.addListener(() => {
  console.log('FauxIt extension installed');
  createContextMenu();
});

/**
 * Create context menu item for form fields
 */
function createContextMenu() {
  chrome.contextMenus.create({
    id: CONTEXT_MENU_ID,
    title: 'Populate with FauxIt',
    contexts: ['editable'],
    documentUrlPatterns: ['http://*/*', 'https://*/*', 'file:///*']
  }, () => {
    if (chrome.runtime.lastError) {
      console.error('Error creating context menu:', chrome.runtime.lastError);
    } else {
      console.log('FauxIt context menu created');
    }
  });
}

/**
 * Handle context menu clicks
 */
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_ID) {
    console.log('FauxIt context menu clicked on tab:', tab.id);

    // Send message to content script to generate and populate data
    chrome.tabs.sendMessage(tab.id, {
      action: 'populateField',
      frameId: info.frameId || 0
    }).catch(error => {
      console.error('Error sending message to content script:', error);
    });
  }
});

/**
 * Handle messages from content scripts
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'logError') {
    console.error('FauxIt Error from content script:', request.error);
  } else if (request.action === 'logInfo') {
    console.log('FauxIt Info from content script:', request.message);
  }
  return true;
});
