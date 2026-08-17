/**
 * BLOCKCOMMAND - Clipboard & Copy Manager
 */

const Clipboard = {
  copy(text, successMsg = 'Command copied to clipboard!', generatorName = 'Custom') {
    if (!text || !text.trim()) return;

    navigator.clipboard.writeText(text.trim()).then(() => {
      Toast.show(successMsg);
      // Auto-save into History
      if (window.Storage) {
        Storage.addHistory(text.trim(), generatorName);
      }
    }).catch(err => {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text.trim();
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      Toast.show(successMsg);
    });
  }
};

window.Clipboard = Clipboard;
