# Background Color Changer Chrome Extension

A Chrome extension that allows you to dynamically change the background color of any website.

## Features

- 🎨 Dynamic background color changer
- 🖱️ Easy-to-use color picker
- ⚡ Quick preset colors
- 💾 Saves color preference per website
- 🔄 Reset to original background color
- ✨ Beautiful modern UI

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top right)
3. Click "Load unpacked"
4. Select the `chrome-extension` folder
5. The extension icon will appear in your Chrome toolbar

## Usage

1. Navigate to any website
2. Click the extension icon in your toolbar
3. Choose a background color using the color picker or preset buttons
4. Click "Apply" to change the background color
5. The color will be saved for that specific website
6. Click "Reset" to remove the background color change

## Files Structure

- `manifest.json` - Extension configuration
- `popup.html` - Extension popup interface
- `popup.css` - Styling for the popup
- `popup.js` - Popup functionality and logic
- `content.js` - Content script to apply colors on page load

## Permissions

- `activeTab` - To access the current tab and inject scripts
- `scripting` - To inject CSS for background color changes

## Notes

- The extension works on most websites
- Some pages (like chrome:// pages) may not support color changes
- Colors are saved per domain and persist across sessions

