# FauxIt Icons

## Current Status

This directory contains a placeholder SVG icon (`icon.svg`). To use the extension, you need to convert this SVG to PNG files in three sizes.

## Required Icon Sizes

- **icon16.png** - 16x16 pixels (used in extension toolbar)
- **icon48.png** - 48x48 pixels (used in extension management page)
- **icon128.png** - 128x128 pixels (used in Chrome Web Store)

## How to Generate PNG Icons

### Method 1: Using Online Converter (Easiest)

1. Go to a site like:
   - https://cloudconvert.com/svg-to-png
   - https://convertio.co/svg-png/
   - https://svgtopng.com/

2. Upload `icon.svg`

3. Convert to PNG at these sizes:
   - 16x16 pixels → save as `icon16.png`
   - 48x48 pixels → save as `icon48.png`
   - 128x128 pixels → save as `icon128.png`

4. Place all three PNG files in this `icons/` directory

### Method 2: Using ImageMagick (Command Line)

If you have ImageMagick installed:

```bash
# Convert SVG to PNG at different sizes
convert icon.svg -resize 16x16 icon16.png
convert icon.svg -resize 48x48 icon48.png
convert icon.svg -resize 128x128 icon128.png
```

### Method 3: Using Inkscape (GUI)

1. Open `icon.svg` in Inkscape
2. Go to File → Export PNG Image
3. Set width/height to desired size
4. Export for each size (16, 48, 128)

### Method 4: Using GIMP

1. Open `icon.svg` in GIMP
2. When importing, set the size to 128x128
3. Export as PNG → `icon128.png`
4. Repeat for 48x48 and 16x16

### Method 5: Using Node.js (Automated)

If you have Node.js installed, you can use a package like `sharp`:

```bash
# Install sharp
npm install sharp-cli -g

# Generate icons
npx sharp -i icon.svg -o icon16.png resize 16 16
npx sharp -i icon.svg -o icon48.png resize 48 48
npx sharp -i icon.svg -o icon128.png resize 128 128
```

## Temporary Workaround

If you want to test the extension without creating proper icons:

1. Find any PNG images on your computer
2. Resize them to 16x16, 48x48, and 128x128 pixels
3. Name them `icon16.png`, `icon48.png`, `icon128.png`
4. Place them in this directory

The extension will work with any icons - they're just for visual identification.

## Customizing the Icon

Want to create your own icon? Edit `icon.svg` or create new PNG files from scratch:

- Use green (#4CAF50) as the primary color (matches the brand)
- Keep it simple and recognizable at small sizes
- Consider adding visual elements that suggest:
  - AI/automation (sparkles, circuits, brain)
  - Form filling (pencil, document, checkmark)
  - Fake data (mask, shuffle, random)

## Icon Design Tips

- **Simplicity**: Icons should be clear at 16x16 pixels
- **Contrast**: Use high contrast between foreground and background
- **Consistency**: Maintain visual consistency across all sizes
- **Testing**: Test how icons look in both light and dark browser themes

## Need Help?

If you're stuck, you can:
1. Use the placeholder SVG as-is (convert to PNG)
2. Ask a designer to create custom icons
3. Use free icon resources like:
   - https://www.flaticon.com
   - https://icons8.com
   - https://feathericons.com

Remember: Icons are just for visual identification. The extension works regardless of the icon design!
