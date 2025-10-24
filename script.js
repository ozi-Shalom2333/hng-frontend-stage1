document.addEventListener('DOMContentLoaded', () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  if (!timeElement) {
    console.warn('Time element not found. Check your HTML structure or selector.');
    return;
  }

  function updateTime() {
    const now = new Date();
    timeElement.textContent = now.toLocaleTimeString('en-NG', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  updateTime();
  setInterval(updateTime, 1000);
});