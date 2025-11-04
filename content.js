/**
 * FauxIt - Content Script
 * Handles field detection, AI data generation, and form population
 */

// Track the last right-clicked element
let lastContextMenuTarget = null;

// Track the parent form of the last right-clicked element
let lastContextMenuForm = null;

// AI session reference
let currentAISession = null;

/**
 * Capture right-click events to track the target element
 */
document.addEventListener('contextmenu', (event) => {
  const target = event.target;

  // Check if target is an editable field
  if (isEditableField(target)) {
    lastContextMenuTarget = target;
  } else {
    lastContextMenuTarget = null;
  }

  // Find parent form (if any)
  lastContextMenuForm = target.closest('form');
}, true);

/**
 * Check if element is an editable field
 */
function isEditableField(element) {
  if (!element) return false;

  const tagName = element.tagName.toLowerCase();

  // Check for input elements (excluding buttons, submit, etc.)
  if (tagName === 'input') {
    const type = element.type.toLowerCase();
    const nonEditableTypes = ['button', 'submit', 'reset', 'image', 'file', 'checkbox', 'radio'];
    return !nonEditableTypes.includes(type);
  }

  // Textarea is always editable
  if (tagName === 'textarea') {
    return true;
  }

  // Select elements
  if (tagName === 'select') {
    return true;
  }

  // Check for contenteditable
  if (element.isContentEditable) {
    return true;
  }

  return false;
}

/**
 * Extract field metadata for AI context
 */
function extractFieldMetadata(element) {
  const metadata = {
    tagName: element.tagName.toLowerCase(),
    type: element.type || 'text',
    name: element.name || '',
    id: element.id || '',
    placeholder: element.placeholder || '',
    value: element.value || '',
    maxLength: element.maxLength > 0 ? element.maxLength : null,
    pattern: element.pattern || '',
    min: element.min || '',
    max: element.max || '',
    required: element.required || false,
    ariaLabel: element.getAttribute('aria-label') || '',
    label: ''
  };

  // Try to find associated label
  metadata.label = findAssociatedLabel(element);

  // For select elements, get options
  if (metadata.tagName === 'select') {
    metadata.options = Array.from(element.options).map(opt => opt.value);
  }

  return metadata;
}

/**
 * Find associated label text for a form field
 */
function findAssociatedLabel(element) {
  // Try label[for] association
  if (element.id) {
    const label = document.querySelector(`label[for="${element.id}"]`);
    if (label) {
      return label.textContent.trim();
    }
  }

  // Try parent label
  const parentLabel = element.closest('label');
  if (parentLabel) {
    // Get label text excluding the input itself
    const clone = parentLabel.cloneNode(true);
    const inputs = clone.querySelectorAll('input, textarea, select');
    inputs.forEach(input => input.remove());
    return clone.textContent.trim();
  }

  // Try previous sibling
  let sibling = element.previousElementSibling;
  if (sibling && sibling.tagName === 'LABEL') {
    return sibling.textContent.trim();
  }

  // Try aria-labelledby
  const ariaLabelledBy = element.getAttribute('aria-labelledby');
  if (ariaLabelledBy) {
    const labelElement = document.getElementById(ariaLabelledBy);
    if (labelElement) {
      return labelElement.textContent.trim();
    }
  }

  return '';
}

/**
 * Infer field type from metadata
 */
function inferFieldType(metadata) {
  const { type, name, id, placeholder, label } = metadata;

  // Combine all text hints
  const hints = `${type} ${name} ${id} ${placeholder} ${label}`.toLowerCase();

  // Email detection
  if (type === 'email' || /email|e-mail/.test(hints)) {
    return 'email';
  }

  // Phone detection
  if (type === 'tel' || /phone|tel|mobile|cellular/.test(hints)) {
    return 'phone';
  }

  // URL detection
  if (type === 'url' || /url|website|link/.test(hints)) {
    return 'url';
  }

  // Date detection
  if (type === 'date' || /date|dob|birth/.test(hints)) {
    return 'date';
  }

  // Number detection
  if (type === 'number' || /age|quantity|amount|number|count/.test(hints)) {
    return 'number';
  }

  // Name detection
  if (/^(first|given)[\s_-]?name/i.test(hints)) {
    return 'firstName';
  }
  if (/^(last|sur|family)[\s_-]?name/i.test(hints)) {
    return 'lastName';
  }
  if (/full[\s_-]?name|name/.test(hints) && !/user|company/.test(hints)) {
    return 'fullName';
  }

  // Username detection
  if (/username|user[\s_-]?name|login/.test(hints)) {
    return 'username';
  }

  // Address detection
  if (/street|address[\s_-]?line|address1/.test(hints)) {
    return 'streetAddress';
  }
  if (/city/.test(hints)) {
    return 'city';
  }
  if (/state|province/.test(hints)) {
    return 'state';
  }
  if (/zip|postal[\s_-]?code/.test(hints)) {
    return 'zipCode';
  }
  if (/country/.test(hints)) {
    return 'country';
  }

  // Company detection
  if (/company|organization|employer/.test(hints)) {
    return 'company';
  }

  // Job title detection
  if (/job[\s_-]?title|position|occupation/.test(hints)) {
    return 'jobTitle';
  }

  // Password (we'll skip this for security reasons)
  if (type === 'password') {
    return 'password';
  }

  // Default to text
  return 'text';
}

/**
 * Generate AI prompt based on field type and metadata
 */
function generatePrompt(fieldType, metadata) {
  const baseContext = `Generate realistic fake data for a form field.

Context:
- Field type: ${fieldType}
- Field name: ${metadata.name || 'N/A'}
- Field label: ${metadata.label || 'N/A'}
- Placeholder: ${metadata.placeholder || 'N/A'}
${metadata.pattern ? `- Pattern requirement: ${metadata.pattern}` : ''}
${metadata.maxLength ? `- Max length: ${metadata.maxLength} characters` : ''}
${metadata.min || metadata.max ? `- Range: ${metadata.min || 'N/A'} to ${metadata.max || 'N/A'}` : ''}

Rules:
- Return ONLY the value, no explanations, no quotes, no extra text
- Make it realistic and contextually appropriate
- Follow format requirements strictly
`;

  const fieldSpecificRules = {
    email: `- Use realistic email format: firstname.lastname@domain.com
- Use common email providers (gmail.com, yahoo.com, outlook.com, example.com)
- Use only lowercase letters
- Example: john.smith@gmail.com

Generate a realistic email address:`,

    phone: `- Use US phone format: (555) 123-4567 or 555-123-4567
- Use realistic area codes (avoid 555 if possible, but it's acceptable)
- Only digits and standard separators
- Example: (415) 555-0123

Generate a realistic US phone number:`,

    url: `- Valid URL format starting with https://
- Realistic domain names
- Example: https://www.example-company.com

Generate a realistic website URL:`,

    firstName: `- Common first name
- Single word, properly capitalized
- Culturally diverse
- Example: Emma, James, Sofia, Chen

Generate a realistic first name:`,

    lastName: `- Common last name
- 1-2 words, properly capitalized
- Culturally diverse
- Example: Johnson, Garcia, Smith, Zhang

Generate a realistic last name:`,

    fullName: `- Realistic full name (first and last)
- Properly capitalized
- Culturally diverse
- Example: Sarah Johnson, Miguel Rodriguez

Generate a realistic full name:`,

    username: `- 6-20 characters
- Alphanumeric with optional underscore or dot
- No spaces, lowercase preferred
- Example: john_doe123, sarah.smith, mike_wilson

Generate a realistic username:`,

    streetAddress: `- Realistic street address with number
- Include street number and street name
- Example: 123 Main Street, 456 Oak Avenue

Generate a realistic street address:`,

    city: `- Real US city name
- Properly capitalized
- Example: San Francisco, New York, Austin

Generate a realistic US city name:`,

    state: `- US state name (full name, not abbreviation)
- Properly capitalized
- Example: California, Texas, New York

Generate a realistic US state name:`,

    zipCode: `- Valid 5-digit US zip code
- Should be a realistic zip code
- Example: 94103, 10001, 78701

Generate a realistic 5-digit US zip code:`,

    country: `- Country name in English
- Properly capitalized
- Example: United States, Canada, United Kingdom

Generate a realistic country name:`,

    company: `- Realistic company name
- Can include Inc., LLC, Corp., etc.
- Example: Acme Corporation, Tech Solutions Inc.

Generate a realistic company name:`,

    jobTitle: `- Realistic job title
- Properly capitalized
- Example: Software Engineer, Marketing Manager, Sales Director

Generate a realistic job title:`,

    date: `- Date format: MM/DD/YYYY
- Realistic date (not too far in past or future)
- Example: 03/15/1990, 07/22/1985

Generate a realistic date in MM/DD/YYYY format:`,

    number: `- Generate a realistic number
${metadata.min ? `- Minimum: ${metadata.min}` : ''}
${metadata.max ? `- Maximum: ${metadata.max}` : ''}
- Whole number only
- Example: 25, 100, 42

Generate a realistic number:`,

    password: `This is a password field. For security reasons, we should not auto-fill passwords.`,

    text: `- Generate contextually appropriate text based on field purpose
- Keep it realistic and concise
${metadata.maxLength ? `- Maximum ${metadata.maxLength} characters` : '- 5-50 characters recommended'}
- Example: based on context

Generate realistic text for this field:`
  };

  const specificRule = fieldSpecificRules[fieldType] || fieldSpecificRules.text;

  return baseContext + specificRule;
}

/**
 * Check if Chrome AI is available
 * Returns: { status: 'readily' | 'after-download' | 'downloading' | 'no', reason?: string }
 */
async function checkAIAvailability() {
  // Check for LanguageModel API
  if (typeof LanguageModel === 'undefined') {
    return {
      status: 'no',
      reason: 'Chrome AI API not available. Make sure you are using Chrome 127+ with AI features enabled.'
    };
  }

  try {
    // Use LanguageModel.availability() API
    const status = await LanguageModel.availability();

    if (status === 'no') {
      return {
        status: 'no',
        reason: 'AI model is not available on this device.'
      };
    }

    if (status === 'after-download') {
      return {
        status: 'after-download',
        reason: 'AI model needs to be downloaded. Starting download...'
      };
    }

    if (status === 'downloading') {
      return {
        status: 'downloading',
        reason: 'AI model is currently downloading...'
      };
    }

    return { status: 'readily' };
  } catch (error) {
    return {
      status: 'no',
      reason: `Error checking AI availability: ${error.message}`
    };
  }
}

/**
 * Trigger AI model download with progress monitoring
 * Returns a promise that resolves when download completes or fails
 */
async function triggerModelDownload() {
  console.log('FauxIt: Triggering AI model download...');

  // Show persistent notification
  const toast = showPersistentNotification('Downloading AI model... 0%', 'info');

  try {
    // Create session with download monitoring
    const session = await LanguageModel.create({
      temperature: 0.8,
      topK: 40,
      monitor(m) {
        m.addEventListener('downloadprogress', (e) => {
          // e.loaded is a decimal (0-1), convert to percentage
          const percent = Math.round(e.loaded * 100);
          console.log(`FauxIt: Download progress: ${percent}%`);

          // Update notification with real progress
          updatePersistentNotification(
            toast,
            `Downloading AI model... ${percent}%`,
            'info'
          );
        });
      }
    });

    // Download complete and session created successfully
    console.log('FauxIt: AI model downloaded and session created successfully');
    updatePersistentNotification(toast, 'AI model downloaded successfully! Try again now.', 'success');
    setTimeout(() => toast.remove(), 3000);

    // Clean up the session
    session.destroy();

    return { success: true, toast };
  } catch (error) {
    console.error('FauxIt: Error downloading model:', error);
    updatePersistentNotification(
      toast,
      `Download failed: ${error.message}. Check chrome://on-device-internals/`,
      'error'
    );
    setTimeout(() => toast.remove(), 5000);
    return { success: false, toast, error: error.message };
  }
}

/**
 * Show a persistent notification that can be updated
 */
function showPersistentNotification(message, type = 'info') {
  const colors = {
    info: '#3b82f6',
    success: '#10b981',
    error: '#ef4444'
  };

  const toast = document.createElement('div');
  toast.className = 'fauxit-persistent-toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: ${colors[type]};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 999999;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    max-width: 350px;
    animation: slideIn 0.3s ease-out;
  `;

  document.body.appendChild(toast);
  return toast;
}

/**
 * Update a persistent notification
 */
function updatePersistentNotification(toast, message, type = 'info') {
  if (!toast || !toast.parentElement) return;

  const colors = {
    info: '#3b82f6',
    success: '#10b981',
    error: '#ef4444'
  };

  toast.textContent = message;
  toast.style.background = colors[type];
}

/**
 * Create AI session
 */
async function createAISession() {
  try {
    const session = await LanguageModel.create({
      temperature: 0.8,
      topK: 40
    });
    return session;
  } catch (error) {
    throw new Error(`Failed to create AI session: ${error.message}`);
  }
}

/**
 * Generate fake data using AI
 */
async function generateFakeData(prompt, timeout = 5000) {
  const session = await createAISession();
  currentAISession = session;

  try {
    // Create a timeout promise
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('AI generation timed out')), timeout);
    });

    // Race between AI generation and timeout
    const result = await Promise.race([
      session.prompt(prompt),
      timeoutPromise
    ]);

    return result.trim();
  } finally {
    // Clean up session
    if (session) {
      session.destroy();
    }
    currentAISession = null;
  }
}

/**
 * Populate field with generated data
 */
function populateField(element, value) {
  if (!element) return;

  const tagName = element.tagName.toLowerCase();

  // Handle select elements
  if (tagName === 'select') {
    // Try to find a matching option
    const options = Array.from(element.options);
    const matchingOption = options.find(opt =>
      opt.value.toLowerCase().includes(value.toLowerCase()) ||
      opt.text.toLowerCase().includes(value.toLowerCase())
    );

    if (matchingOption) {
      element.value = matchingOption.value;
    } else if (options.length > 0) {
      // Pick a random option
      element.value = options[Math.floor(Math.random() * options.length)].value;
    }
  } else {
    // Regular input/textarea
    element.value = value;
  }

  // Trigger events to ensure frameworks detect the change
  triggerEvents(element);
}

/**
 * Trigger appropriate DOM events for framework compatibility
 */
function triggerEvents(element) {
  // Input event (React, Vue)
  const inputEvent = new Event('input', { bubbles: true, cancelable: true });
  element.dispatchEvent(inputEvent);

  // Change event (standard forms)
  const changeEvent = new Event('change', { bubbles: true, cancelable: true });
  element.dispatchEvent(changeEvent);

  // Blur event (some frameworks)
  const blurEvent = new Event('blur', { bubbles: true, cancelable: true });
  element.dispatchEvent(blurEvent);

  // Focus event (to ensure proper state)
  element.focus();
}

/**
 * Show notification to user
 */
function showNotification(message, isError = false) {
  // Log to console
  if (isError) {
    console.error('FauxIt:', message);
  } else {
    console.log('FauxIt:', message);
  }

  // Create a simple toast notification
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: ${isError ? '#ef4444' : '#10b981'};
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 999999;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    max-width: 300px;
    animation: slideIn 0.3s ease-out;
  `;

  document.body.appendChild(toast);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Main function to handle entire form population
 */
async function handlePopulateForm() {
  try {
    // Check if we have a form
    if (!lastContextMenuForm) {
      showNotification('No form found. Please right-click inside a form.', true);
      return;
    }

    const form = lastContextMenuForm;
    console.log('FauxIt: Starting form population...');

    // Find all fillable fields in the form
    const allElements = form.querySelectorAll('input, textarea, select');
    const fillableFields = Array.from(allElements).filter(element => {
      // Check if field is editable
      if (!isEditableField(element)) {
        return false;
      }

      // Extract metadata to check field type
      const metadata = extractFieldMetadata(element);
      const fieldType = inferFieldType(metadata);

      // Skip password fields for security
      if (fieldType === 'password') {
        console.log(`Skipping password field: ${metadata.name || metadata.id}`);
        return false;
      }

      return true;
    });

    if (fillableFields.length === 0) {
      showNotification('No fillable fields found in this form.', true);
      return;
    }

    console.log(`FauxIt: Found ${fillableFields.length} fillable fields`);

    // Check AI availability before starting
    const aiCheck = await checkAIAvailability();

    if (aiCheck.status === 'no') {
      showNotification(aiCheck.reason, true);
      return;
    }

    if (aiCheck.status === 'downloading') {
      showNotification('AI model is currently downloading. Please wait and try again.', false);
      return;
    }

    if (aiCheck.status === 'after-download') {
      showNotification('AI model not found. Starting automatic download...', false);
      const downloadResult = await triggerModelDownload();
      if (downloadResult.success) {
        showNotification('Download complete! Please try populating the form again.', false);
      }
      return;
    }

    // Track success/failure
    let successCount = 0;
    let skippedCount = 0;
    const failedFields = [];

    // Show initial progress notification
    const progressToast = showPersistentNotification(
      `Populating form: 0 of ${fillableFields.length} fields...`,
      'info'
    );

    // Populate fields sequentially
    for (let i = 0; i < fillableFields.length; i++) {
      const element = fillableFields[i];
      const fieldNumber = i + 1;

      try {
        // Update progress
        updatePersistentNotification(
          progressToast,
          `Populating field ${fieldNumber} of ${fillableFields.length}...`,
          'info'
        );

        // Extract metadata
        const metadata = extractFieldMetadata(element);
        const fieldType = inferFieldType(metadata);
        const fieldLabel = metadata.label || metadata.name || metadata.id || `field ${fieldNumber}`;

        console.log(`FauxIt: Populating field ${fieldNumber}/${fillableFields.length}: ${fieldLabel} (${fieldType})`);

        // Generate prompt
        const prompt = generatePrompt(fieldType, metadata);

        // Generate fake data
        const fakeData = await generateFakeData(prompt);

        // Populate field
        populateField(element, fakeData);

        successCount++;
        console.log(`FauxIt: Successfully populated ${fieldLabel}`);

      } catch (error) {
        console.error(`FauxIt: Error populating field ${fieldNumber}:`, error);
        skippedCount++;

        const metadata = extractFieldMetadata(element);
        const fieldLabel = metadata.label || metadata.name || metadata.id || `field ${fieldNumber}`;
        failedFields.push({ label: fieldLabel, error: error.message });
      }
    }

    // Show final summary
    const totalProcessed = successCount + skippedCount;
    let summaryMessage = `✓ Form populated! ${successCount} of ${fillableFields.length} fields filled`;

    if (skippedCount > 0) {
      summaryMessage += `, ${skippedCount} skipped`;
    }

    updatePersistentNotification(progressToast, summaryMessage, successCount > 0 ? 'success' : 'error');

    // Remove notification after 4 seconds
    setTimeout(() => progressToast.remove(), 4000);

    // Log failed fields for debugging
    if (failedFields.length > 0) {
      console.log('FauxIt: Failed fields:', failedFields);
    }

  } catch (error) {
    console.error('FauxIt form population error:', error);
    showNotification(`Error: ${error.message}`, true);

    // Send error to background script
    chrome.runtime.sendMessage({
      action: 'logError',
      error: error.message
    }).catch(() => {
      // Ignore messaging errors
    });
  }
}

/**
 * Main function to handle field population
 */
async function handlePopulateField() {
  try {
    // Check if we have a target element
    if (!lastContextMenuTarget) {
      showNotification('No field selected. Please right-click on a form field.', true);
      return;
    }

    const element = lastContextMenuTarget;

    // Extract metadata
    const metadata = extractFieldMetadata(element);
    console.log('Field metadata:', metadata);

    // Infer field type
    const fieldType = inferFieldType(metadata);
    console.log('Inferred field type:', fieldType);

    // Don't populate password fields
    if (fieldType === 'password') {
      showNotification('Password fields are not populated for security reasons.', true);
      return;
    }

    // Check AI availability
    const aiCheck = await checkAIAvailability();

    if (aiCheck.status === 'no') {
      showNotification(aiCheck.reason, true);
      return;
    }

    // If model is currently downloading, inform user
    if (aiCheck.status === 'downloading') {
      showNotification('AI model is currently downloading. Please wait and try again.', false);
      return;
    }

    // If model needs to be downloaded, trigger download with progress monitoring
    if (aiCheck.status === 'after-download') {
      showNotification('AI model not found. Starting automatic download...', false);

      // Trigger download - this will show progress in real-time
      const downloadResult = await triggerModelDownload();

      if (downloadResult.success) {
        showNotification('Download complete! Please try populating the field again.', false);
      }

      // Don't proceed with current request - user needs to try again
      return;
    }

    // Generate prompt
    const prompt = generatePrompt(fieldType, metadata);
    console.log('Generated prompt:', prompt);

    // Show loading state (optional)
    const originalValue = element.value;
    element.value = 'Generating...';
    element.disabled = true;

    try {
      // Generate fake data
      const fakeData = await generateFakeData(prompt);
      console.log('Generated data:', fakeData);

      // Populate field
      element.disabled = false;
      populateField(element, fakeData);

      // Success is silent - field just fills
      console.log('FauxIt: Field populated successfully');

    } catch (error) {
      // Restore original value on error
      element.disabled = false;
      element.value = originalValue;
      throw error;
    }

  } catch (error) {
    console.error('FauxIt error:', error);
    showNotification(`Error: ${error.message}`, true);

    // Send error to background script
    chrome.runtime.sendMessage({
      action: 'logError',
      error: error.message
    }).catch(() => {
      // Ignore messaging errors
    });
  }
}

/**
 * Listen for messages from background script
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'populateField') {
    handlePopulateField();
    sendResponse({ success: true });
  } else if (request.action === 'populateForm') {
    handlePopulateForm();
    sendResponse({ success: true });
  }
  return true;
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

console.log('FauxIt content script loaded');
