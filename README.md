# FauxIt - AI-Powered Fake Data Generator

> **⚠️ Maintenance Notice:** This extension is provided as-is and is **not actively maintained**. You are welcome to fork this repository and make your own improvements. Pull requests are accepted but may not be reviewed promptly. Feel free to adapt this code for your own needs!

> **✨ What's New in v1.1.0:** Auto-populate entire forms with a single click! See [CHANGELOG.md](CHANGELOG.md) for details.

A Chrome browser extension that uses Chrome's built-in AI (Gemini Nano) to generate realistic fake data for form input fields via right-click context menu.

## Demo

![Demo](./assets/demo.gif)

## Features

- **AI-Powered Generation**: Uses Chrome's built-in Gemini Nano AI to generate contextually appropriate fake data
- **Auto-Populate Entire Forms**: Fill all fields in a form with a single click
- **Context Menu Integration**: Simple right-click interface on any form field
- **Smart Field Detection**: Automatically detects field types from labels, names, placeholders, and attributes
- **Live Progress Tracking**: See real-time updates as forms are populated
- **Wide Field Support**: Handles 15+ field types including:
  - Names (first, last, full)
  - Email addresses
  - Phone numbers
  - Addresses (street, city, state, zip code)
  - URLs
  - Dates
  - Numbers
  - Usernames
  - Company names
  - Job titles
  - Generic text
- **Framework Compatible**: Works with React, Vue, Angular, and vanilla JavaScript forms
- **Privacy First**: All processing happens locally - no data collection, no external API calls
- **Error Handling**: Graceful error handling with user-friendly notifications

## Requirements

- **Chrome 127+** (or Chromium-based browser with AI support)
- **Gemini Nano AI Model**: Downloads automatically when you first use the extension (requires ~22GB free storage, one-time download)

### Enabling Chrome AI Features

Chrome's built-in AI is currently in preview. To enable it:

1. Open Chrome and go to `chrome://flags`
2. Search for and enable these flags:
   - `#optimization-guide-on-device-model`
   - `#prompt-api-for-gemini-nano`
3. Restart Chrome
4. When you first use FauxIt, it will trigger the AI model download automatically

To check if the AI is ready:
1. Open DevTools Console (F12)
2. Type: `await LanguageModel.availability()`
3. Check the result:
   - `"readily"` - Model is ready to use! ✓
   - `"after-download"` - Model is downloadable, will download automatically on first use
   - `"downloading"` - Model is currently downloading
   - `"no"` - AI not supported on this device

## Installation

### Load as Unpacked Extension (Development)

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `FauxIt` directory
6. The extension is now installed!

## Usage

### Populate Individual Fields

1. Navigate to any webpage with a form
2. Right-click on any input field (text, email, phone, etc.)
3. Select "Populate with FauxIt" from the context menu
4. Watch as AI generates and fills in realistic fake data!

### Auto-Populate Entire Form

1. Navigate to any webpage with a form
2. Right-click anywhere inside the form (on any field or label)
3. Select "Populate entire form with FauxIt" from the context menu
4. Watch as all fields are filled automatically with live progress updates!
5. See a summary notification when complete (e.g., "✓ Form populated! 10 of 12 fields filled")

### First Run

**⏱️ Note:** The very first time you use FauxIt, the AI model needs to be downloaded (~22GB). This is a one-time download that happens automatically:
- Download time varies by internet connection speed (typically 5-10 minutes on fast connections, longer on slower connections)
- You'll see a blue notification with real-time progress: "Downloading AI model... 45%"
- Once downloaded, the model persists and FauxIt works instantly on all future uses
- Make sure you have stable internet and ~22GB free storage before first use

### Example Websites to Test On

- Google Forms: https://forms.google.com
- Any signup/registration form
- Survey forms
- Contact forms

## How It Works

1. **Field Detection**: When you right-click on a field, FauxIt captures the element
2. **Metadata Extraction**: Extracts field type, name, label, placeholder, and other attributes
3. **Type Inference**: Intelligently determines what kind of data the field expects
4. **AI Prompt Generation**: Creates a contextual prompt for the AI based on field type
5. **Data Generation**: Chrome's Gemini Nano generates realistic fake data
6. **Form Population**: Inserts data and triggers proper events for framework compatibility

## Supported Field Types

| Field Type | Example Output |
|------------|----------------|
| First Name | Emma, James, Sofia |
| Last Name | Johnson, Garcia, Smith |
| Full Name | Sarah Johnson, Miguel Rodriguez |
| Email | john.smith@gmail.com |
| Phone | (415) 555-0123 |
| Street Address | 123 Main Street |
| City | San Francisco |
| State | California |
| Zip Code | 94103 |
| Country | United States |
| URL | https://www.example-company.com |
| Username | john_doe123 |
| Company | Acme Corporation |
| Job Title | Software Engineer |
| Date | 03/15/1990 |
| Number | 42 (respects min/max) |

## Framework Compatibility

FauxIt triggers multiple DOM events to ensure compatibility with popular JavaScript frameworks:

- **React**: `input` event with bubbling
- **Vue**: `input` and `change` events
- **Angular**: `input`, `change`, and `blur` events
- **Vanilla JS**: Standard `change` event

## Privacy & Security

- **No Data Collection**: FauxIt does not collect, store, or transmit any user data
- **No External APIs**: All AI processing happens locally using Chrome's built-in AI
- **No Tracking**: No analytics, no telemetry, no tracking
- **Password Protection**: Password fields are never auto-filled for security reasons
- **Open Source**: Code is open for inspection

## Troubleshooting

### "Chrome AI API not available"
- Make sure you're using Chrome 127 or later
- Enable the required flags (see Requirements section)
- Restart Chrome after enabling flags

### "AI model not found. Starting automatic download..."
- **First Use**: FauxIt automatically triggers the model download when you first use it
- The download happens in the background and can take 5-10 minutes
- A progress notification will show **real-time percentage**: "Downloading AI model... 45%"
- You can check download status at: `chrome://on-device-internals/`
- Once downloaded (notification shows 100%), try populating the field again
- **Note**: Requires ~22GB free storage. You only need to download once - the model persists across browser sessions

### "AI generation timed out"
- Try again - the first generation can be slow
- Check your internet connection (needed for initial model download)
- Restart Chrome if the issue persists

### Context menu doesn't appear
- Make sure you're right-clicking on an actual input field
- The extension only shows the menu on editable form elements
- Check that the extension is enabled in `chrome://extensions/`

### Generated data doesn't fit the field
- The AI tries its best but may occasionally generate data that doesn't match
- Right-click and try again for a different result
- Some highly specialized fields may not be recognized correctly

## Development

### Project Structure

```
FauxIt/
├── manifest.json          # Extension configuration
├── background.js          # Service worker (context menu setup)
├── content.js            # Main logic (AI, field detection, population)
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── CHANGELOG.md          # Release notes and version history
└── README.md            # This file
```

### Key Files

- **manifest.json**: Defines extension metadata, permissions, and components
- **background.js**: Handles context menu creation and messaging
- **content.js**: Core functionality including:
  - Field detection and tracking
  - Metadata extraction
  - Field type inference
  - AI prompt generation
  - Chrome AI API integration
  - Form population with event triggering

### Debugging

Open Chrome DevTools Console (F12) to see detailed logs:
- Field metadata extraction
- Inferred field types
- Generated prompts
- AI responses
- Errors and warnings

## Known Limitations

1. Requires Chrome 127+ with AI features enabled
2. AI model must be downloaded (happens automatically but requires internet once)
3. AI generation quality depends on Chrome's Gemini Nano model
4. May not work on heavily customized form widgets
5. No support for file upload fields or CAPTCHAs
6. Password fields are intentionally not supported

## Release Notes

See [CHANGELOG.md](CHANGELOG.md) for detailed release notes and version history.

## Future Enhancements

Potential features for future versions:
- Options page for customization (data locale, formats)
- Custom data templates
- Keyboard shortcuts
- Support for more complex fields
- History/favorites of generated data

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**Summary:** You are free to use, modify, distribute, and build upon this code for any purpose, commercial or non-commercial. The software is provided "as-is" without warranty.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Acknowledgments

- Built with Chrome's Built-in AI (Gemini Nano)
- Inspired by the need for realistic test data in web development

---

**Note**: This extension uses experimental Chrome AI features that are currently in preview. Functionality may change as Chrome's AI capabilities evolve.
