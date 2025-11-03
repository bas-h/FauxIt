# FauxIt - Quick Start Guide

Get up and running with FauxIt in 5 minutes!

## 🚀 Quick Setup (5 Steps)

### 1️⃣ Enable Chrome AI (One-time setup)

Open Chrome and paste this into the address bar:
```
chrome://flags
```

Enable these two flags:
- `optimization-guide-on-device-model` → **Enabled**
- `prompt-api-for-gemini-nano` → **Enabled**

Click "Relaunch" at the bottom.

### 2️⃣ Verify AI is Available (Optional)

Press **F12** to open DevTools, go to Console, and run:
```javascript
await LanguageModel.availability()
```

Check the result:
- `"readily"` ✅ - Model ready to use!
- `"after-download"` ⏳ - That's fine! FauxIt will download it automatically on first use
- `"downloading"` ⏳ - Currently downloading, wait or proceed with installation
- `"no"` ❌ - AI not supported on your device

**Note:** You can skip this step and just install the extension. If the model isn't downloaded, FauxIt will handle it automatically when you first use it.

### 3️⃣ Install Extension

1. Go to: `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the `FauxIt` folder
5. Done! ✅

### 4️⃣ Generate Icons (Optional but Recommended)

The extension needs 3 PNG icons. Easiest way:

1. Go to: https://cloudconvert.com/svg-to-png
2. Upload: `icons/icon.svg` (from this project)
3. Convert to PNG at sizes: 16×16, 48×48, 128×128
4. Save as: `icon16.png`, `icon48.png`, `icon128.png`
5. Put all three files in the `icons/` folder

> **Skip this?** The extension will still work, you just won't see an icon.

### 5️⃣ Test It Out

1. Open `test-form.html` in Chrome (included in this project)
2. Right-click on any input field
3. Click "Populate with FauxIt"
4. **First time?** If the AI model isn't downloaded:
   - You'll see: "AI model not found. Starting automatic download..."
   - A blue notification shows **real-time percentage**: "Downloading AI model... 45%"
   - Download takes ~5-10 min (requires ~22GB free storage)
   - Wait for 100% and the green "Download complete" message
   - Try again - now it works instantly! ✨
5. **After that:** Fields fill with data in 2-3 seconds

---

## 📋 Testing Checklist

Try these to make sure everything works:

- [ ] Right-click on the "First Name" field → Generate data
- [ ] Right-click on the "Email" field → Generate data
- [ ] Right-click on the "Phone" field → Generate data
- [ ] Go to a real website (like Google Forms) and test there

---

## 🎯 Common Use Cases

### For Web Developers
- Quickly fill out forms during development
- Test form validation with realistic data
- Populate staging/test databases

### For QA Testers
- Rapidly test form submissions
- Generate diverse test data
- Verify form behavior with different inputs

### For Designers
- Preview forms with realistic content
- Create mockups with believable data
- Demo forms to stakeholders

---

## 🐛 Troubleshooting

### Problem: "Chrome AI API not available"
**Fix:** Make sure you completed Step 1 and restarted Chrome.

### Problem: "AI model not found. Starting automatic download..."
**This is normal on first use!**
- A blue notification will show **real-time percentage** (e.g., "45%")
- Wait 5-10 minutes for the model to download (requires ~22GB free storage)
- You'll see "100%" then a green success message when done
- After that, FauxIt works instantly
- Check progress at: `chrome://on-device-internals/`

### Problem: Context menu doesn't appear
**Fix:**
- Make sure you're right-clicking on an input field (not just anywhere)
- Reload the page (F5)
- Check that extension is enabled in `chrome://extensions/`

### Problem: Generated data is wrong
**Fix:** Try again! AI results vary. Sometimes it takes 2-3 tries.

---

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [INSTALLATION.md](INSTALLATION.md) for advanced setup
- Review the code to customize behavior

---

## 💡 Pro Tips

1. **Automatic model download**: On first use, FauxIt automatically downloads the AI model (requires ~22GB free storage, one-time). You'll see a **real-time percentage** progress notification. This only happens once!

2. **First generation after download**: The very first AI generation can take 3-5 seconds. After that, it's much faster (1-2 seconds).

3. **Works with any framework**: Tested with React, Vue, Angular, and vanilla JS forms.

4. **Privacy first**: Everything runs locally. No data leaves your computer. The model download is also local to your device.

5. **Check the console**: Press F12 to see detailed logs of what FauxIt is doing (field detection, AI prompts, generated data).

6. **Customize prompts**: Edit `content.js` to adjust how data is generated for each field type.

7. **Storage requirement**: Make sure you have at least 22GB free on the volume containing your Chrome profile before first use.

---

## 🎉 You're Ready!

Start using FauxIt on any website with forms. Happy testing!

**Questions?** Check the [README.md](README.md) or [INSTALLATION.md](INSTALLATION.md) for more help.
