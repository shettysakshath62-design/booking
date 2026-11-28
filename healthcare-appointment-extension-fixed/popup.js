const status = document.getElementById('status');
chrome.storage.local.get(['platformLoggedIn'], ({platformLoggedIn}) => {
  status.textContent = platformLoggedIn ? 'Connected to your platform (demo state).' : 'Not connected. Sign in to your platform to link your account.';
});
document.getElementById('login').addEventListener('click', () => {
  // Replace with your deployed login URL. This demo stores only a local flag; it does not authenticate users.
  const loginUrl = 'https://your-platform.example/login';
  chrome.tabs.create({url: loginUrl});
});
