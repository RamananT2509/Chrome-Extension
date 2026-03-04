// Get DOM elements
const colorPicker = document.getElementById('colorPicker');
const colorText = document.getElementById('colorText');
const applyBtn = document.getElementById('applyBtn');
const resetBtn = document.getElementById('resetBtn');
const presetButtons = document.querySelectorAll('.preset-btn');

// Sync color picker and text input
colorPicker.addEventListener('input', (e) => {
  colorText.value = e.target.value.toUpperCase();
});

colorText.addEventListener('input', (e) => {
  const color = e.target.value;
  if (/^#[0-9A-F]{6}$/i.test(color)) {
    colorPicker.value = color;
  }
});

// Handle preset color buttons
presetButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    colorPicker.value = color;
    colorText.value = color.toUpperCase();
  });
});

// Apply background color
applyBtn.addEventListener('click', async () => {
  const color = colorPicker.value;
  
  try {
    // Get the current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Inject the color change script
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: applyBackgroundColor,
      args: [color]
    });
    
    // Save the color for this website
    const url = new URL(tab.url);
    const domain = url.hostname;
    await chrome.storage.local.set({ [domain]: color });
    
    // Show success feedback
    applyBtn.textContent = 'Applied!';
    applyBtn.style.background = '#2e7d32';
    setTimeout(() => {
      applyBtn.textContent = 'Apply';
      applyBtn.style.background = '#4CAF50';
    }, 1500);
  } catch (error) {
    console.error('Error applying color:', error);
    alert('Error applying color. Please try again.');
  }
});

// Reset background color
resetBtn.addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Remove the background color
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: resetBackgroundColor
    });
    
    // Remove saved color for this website
    const url = new URL(tab.url);
    const domain = url.hostname;
    await chrome.storage.local.remove(domain);
    
    // Show feedback
    resetBtn.textContent = 'Reset!';
    resetBtn.style.background = '#c62828';
    setTimeout(() => {
      resetBtn.textContent = 'Reset';
      resetBtn.style.background = '#f44336';
    }, 1500);
  } catch (error) {
    console.error('Error resetting color:', error);
    alert('Error resetting color. Please try again.');
  }
});

// Load saved color for current website
chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
  if (tabs[0]) {
    try {
      const url = new URL(tabs[0].url);
      const domain = url.hostname;
      const result = await chrome.storage.local.get(domain);
      if (result[domain]) {
        colorPicker.value = result[domain];
        colorText.value = result[domain].toUpperCase();
      }
    } catch (error) {
      // Invalid URL (e.g., chrome:// pages)
      console.log('Cannot access this page');
    }
  }
});

// Function to apply background color (injected into page)
function applyBackgroundColor(color) {
  // Remove existing style if any
  const existingStyle = document.getElementById('bg-color-changer-style');
  if (existingStyle) {
    existingStyle.remove();
  }
  
  // Create new style element
  const style = document.createElement('style');
  style.id = 'bg-color-changer-style';
  style.textContent = `
    body {
      background-color: ${color} !important;
    }
    html {
      background-color: ${color} !important;
    }
  `;
  
  document.head.appendChild(style);
}

// Function to reset background color (injected into page)
function resetBackgroundColor() {
  const existingStyle = document.getElementById('bg-color-changer-style');
  if (existingStyle) {
    existingStyle.remove();
  }
}


