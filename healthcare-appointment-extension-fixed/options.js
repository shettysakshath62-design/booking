const area = document.getElementById('domains');
const status = document.getElementById('status');
chrome.storage.local.get(['healthDomains'], ({healthDomains}) => { area.value = (healthDomains || []).join('\n'); });
document.getElementById('save').addEventListener('click', () => {
  const domains = area.value.split(/\r?\n/).map(x => x.trim().toLowerCase()).filter(Boolean).map(x => x.replace(/^https?:\/\//, '').split('/')[0]);
  chrome.storage.local.set({healthDomains: [...new Set(domains)]}, () => { status.textContent = 'Saved. Reload an open supported website to test the assistant.'; });
});
