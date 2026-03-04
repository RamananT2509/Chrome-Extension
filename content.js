// Content script to apply saved background color when page loads
(async () => {
  try {
    const domain = window.location.hostname;
    const result = await chrome.storage.local.get(domain);
    
    if (result[domain]) {
      const color = result[domain];
      applyBackgroundColor(color);
    }
  } catch (error) {
    console.log('Error loading saved color:', error);
  }
})();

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


