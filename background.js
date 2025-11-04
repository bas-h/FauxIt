/**
 * FauxIt - Background Service Worker
 * Handles context menu creation and communication with content scripts
 */

// Context menu IDs for easy reference
const CONTEXT_MENU_ID = 'fauxItPopulate';
const CONTEXT_MENU_FORM_ID = 'fauxItPopulateForm';

/**
 * Initialize extension on installation
 */
chrome.runtime.onInstalled.addListener(() => {
  console.log('FauxIt extension installed');
  createContextMenu();
});

/**
 * Create context menu items for form fields
 */
function createContextMenu() {
  // Menu item for individual field
  chrome.contextMenus.create({
    id: CONTEXT_MENU_ID,
    title: 'Populate with FauxIt',
    contexts: ['editable'],
    documentUrlPatterns: ['http://*/*', 'https://*/*', 'file:///*']
  }, () => {
    if (chrome.runtime.lastError) {
      console.error('Error creating field context menu:', chrome.runtime.lastError);
    } else {
      console.log('FauxIt field context menu created');
    }
  });

  // Menu item for entire form
  chrome.contextMenus.create({
    id: CONTEXT_MENU_FORM_ID,
    title: 'Populate entire form with FauxIt',
    contexts: ['page', 'editable'],
    documentUrlPatterns: ['http://*/*', 'https://*/*', 'file:///*']
  }, () => {
    if (chrome.runtime.lastError) {
      console.error('Error creating form context menu:', chrome.runtime.lastError);
    } else {
      console.log('FauxIt form context menu created');
    }
  });
}

/**
 * Handle context menu clicks
 */
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_ID) {
    console.log('FauxIt field context menu clicked on tab:', tab.id);

    // Send message to content script to generate and populate data
    chrome.tabs.sendMessage(tab.id, {
      action: 'populateField',
      frameId: info.frameId || 0
    }).catch(error => {
      console.error('Error sending message to content script:', error);
    });
  } else if (info.menuItemId === CONTEXT_MENU_FORM_ID) {
    console.log('FauxIt form context menu clicked on tab:', tab.id);

    // Send message to content script to populate entire form
    chrome.tabs.sendMessage(tab.id, {
      action: 'populateForm',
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
