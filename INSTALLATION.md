# FauxIt Installation Guide

## Prerequisites

Before installing FauxIt, you need to enable Chrome's built-in AI features.

### Step 1: Enable Chrome AI Flags

1. Open Chrome and navigate to: `chrome://flags`

2. Search for and enable the following flags:
   - **Optimization Guide On Device Model**
     - Flag: `#optimization-guide-on-device-model`
     - Set to: **Enabled**

   - **Prompt API for Gemini Nano**
     - Flag: `#prompt-api-for-gemini-nano`
     - Set to: **Enabled**

3. Click **"Relaunch"** button at the bottom to restart Chrome

### Step 2: Verify AI Availability

1. After Chrome restarts, open DevTools (F12 or Right-click → Inspect)

2. Go to the **Console** tab

3. Type or paste this command:
   ```javascript
   await LanguageModel.availability()
   ```

4. Press Enter

5. You should see one of these responses:

   - **✅ Ready to use:**
     ```javascript
     "readily"
     ```
     Your AI is ready! Proceed to install FauxIt.

   - **⏳ Downloadable (not yet downloaded):**
     ```javascript
     "after-download"
     ```
     The AI model is not downloaded yet, but that's okay! FauxIt will automatically trigger the download when you first use it. You can proceed with installation.

   - **⏳ Downloading:**
     ```javascript
     "downloading"
     ```
     The AI model is currently downloading. Wait for it to complete or proceed with installation.

   - **❌ Not available:**
     ```javascript
     "no"
     ```
     Your device may not support the AI model. Make sure you're using Chrome 127+.

   - **❌ Error:**
     ```javascript
     Uncaught ReferenceError: LanguageModel is not defined
     ```
     The flags aren't enabled correctly. Go back to Step 1.

### Step 3: Install FauxIt Extension

#### Method 1: Load Unpacked (Development Mode)

1. Download or clone the FauxIt repository to your local machine

2. Open Chrome and navigate to: `chrome://extensions/`

3. Enable **"Developer mode"** (toggle switch in the top-right corner)

4. Click **"Load unpacked"** button

5. Navigate to and select the `FauxIt` folder (the one containing `manifest.json`)

6. The FauxIt extension should now appear in your extensions list

7. Make sure the extension is **enabled** (toggle switch is on)

#### Method 2: Chrome Web Store (When Available)

_This extension is not yet published to the Chrome Web Store. Use Method 1 for now._

### Step 4: Test the Extension

1. Open the included test file:
   - Open `test-form.html` in Chrome
   - Or navigate to any website with a form (e.g., Google Forms)

2. Right-click on any input field

3. You should see **"Populate with FauxIt"** in the context menu

4. Click it to generate fake data

5. **First Use**: If the AI model isn't downloaded yet, you'll see:
   - "AI model not found. Starting automatic download..."
   - A blue progress notification will appear
   - Wait 5-10 minutes for download to complete
   - Try again after the green success message appears

6. **Subsequent Uses**: The field fills with AI-generated data within 2-3 seconds

## Troubleshooting

### "Chrome AI API not available"

**Problem:** Extension shows error about AI not being available.

**Solutions:**
- Verify Chrome version: `chrome://version/` (needs 127+)
- Re-enable the flags from Step 1
- Restart Chrome completely (close all windows)
- Wait a few minutes for the AI model to download

### "AI model not found. Starting automatic download..."

**Problem:** Extension shows this message when you first try to use it.

**This is normal!** On first use, FauxIt automatically triggers the model download.

**What to expect:**
- A blue notification will appear showing **real-time download percentage**: "Downloading AI model... 45%"
- The download takes 5-10 minutes depending on your connection
- Progress updates continuously as the download proceeds
- You can check download status: `chrome://on-device-internals/`
- Once complete (100%), a green success notification will appear
- After that, try using FauxIt again - it will work immediately

**Solutions if download fails:**
- Make sure you have an active internet connection
- **Check available disk space (~22GB free storage needed)**
- Try visiting `chrome://on-device-internals/` and manually triggering download
- Restart Chrome and try again

### Context Menu Doesn't Appear

**Problem:** Right-clicking on fields doesn't show the FauxIt option.

**Solutions:**
- Verify the extension is enabled: `chrome://extensions/`
- Make sure you're right-clicking on an actual input field
- Try reloading the webpage (F5)
- Check the console for errors (F12)
- Reinstall the extension

### Extension Loads But Doesn't Work

**Problem:** Extension installed but nothing happens when clicking menu item.

**Solutions:**
- Open DevTools Console (F12) to see error messages
- Verify AI is available (see Step 2)
- Try on a different website
- Check that the content script loaded: Look for "FauxIt content script loaded" in console

### Generated Data Doesn't Fit Field

**Problem:** AI generates data that doesn't match the field type.

**Solutions:**
- Try again - AI results can vary
- The field type detection may be incorrect
- Check console to see what field type was inferred
- Some specialized fields may not be recognized

## Testing Checklist

After installation, test these scenarios:

- [ ] Context menu appears on text input
- [ ] Context menu appears on email input
- [ ] Context menu appears on textarea
- [ ] Generated email looks realistic
- [ ] Generated phone number is formatted correctly
- [ ] Generated name is realistic
- [ ] Field triggers change events (form validation works)
- [ ] Works on the test-form.html file
- [ ] Works on a real website (e.g., Google Forms)

## Uninstalling

To remove FauxIt:

1. Go to `chrome://extensions/`
2. Find FauxIt in the list
3. Click **"Remove"**
4. Confirm the removal

The Chrome AI flags will remain enabled (they don't affect anything else).

## Getting Help

If you encounter issues:

1. Check the console for error messages (F12)
2. Review the troubleshooting section above
3. Check the main README.md for additional information
4. Open an issue on the GitHub repository

## System Requirements

- **Browser:** Chrome 127+ or Chromium-based browser with AI support
- **OS:** Windows, macOS, or Linux
- **RAM:** Minimum 4GB (8GB+ recommended for better AI performance)
- **Storage:** ~22GB free storage required for AI model download
- **Internet:** Required for initial AI model download only

## Privacy Note

FauxIt processes everything locally on your device. The extension:
- ✅ Does NOT send data to external servers
- ✅ Does NOT collect or store your information
- ✅ Does NOT track your browsing
- ✅ Only uses Chrome's built-in AI (runs on your device)

The only internet requirement is for the initial one-time download of Chrome's AI model.

---

**Ready to go?** Start testing with the included `test-form.html` file!
