// Theme Toggle Functionality with sessionStorage

// Get the current theme from sessionStorage or default to 'light'
function getCurrentTheme() {
  return sessionStorage.getItem('theme') || 'light';
}

// Set theme on the HTML element
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  sessionStorage.setItem('theme', theme);
}

// Toggle between light and dark themes
function toggleTheme() {
  const currentTheme = getCurrentTheme();
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
  // Set initial theme from sessionStorage
  const savedTheme = getCurrentTheme();
  setTheme(savedTheme);
  
  // Add click event to toggle button
  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleTheme);
  }
});