/**
 * BLOCKCOMMAND - Local Storage Manager
 * Handles persistent user data (Favorites, History, Custom Collections, Settings)
 */

const Storage = {
  KEYS: {
    FAVORITES: 'blockcommand_favorites',
    HISTORY: 'blockcommand_history',
    COLLECTIONS: 'blockcommand_collections',
    SETTINGS: 'blockcommand_settings'
  },

  // --- Favorites ---
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.FAVORITES)) || [];
    } catch (e) {
      return [];
    }
  },

  isFavorite(type, id) {
    const list = this.getFavorites();
    return list.some(item => item.type === type && item.id === id);
  },

  toggleFavorite(type, id, title) {
    let list = this.getFavorites();
    const index = list.findIndex(item => item.type === type && item.id === id);
    if (index > -1) {
      list.splice(index, 1);
      localStorage.setItem(this.KEYS.FAVORITES, JSON.stringify(list));
      return false; // Removed
    } else {
      list.push({ type, id, title, addedAt: new Date().toISOString() });
      localStorage.setItem(this.KEYS.FAVORITES, JSON.stringify(list));
      return true; // Added
    }
  },

  // --- History ---
  getHistory() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.HISTORY)) || [];
    } catch (e) {
      return [];
    }
  },

  addHistory(command, generatorName = 'Custom') {
    if (!command || !command.trim()) return;
    let history = this.getHistory();
    // Prepend and limit to 50 items
    history = [{
      id: Date.now().toString(),
      command: command.trim(),
      generator: generatorName,
      timestamp: new Date().toLocaleString()
    }, ...history.filter(h => h.command !== command.trim())].slice(0, 50);
    
    localStorage.setItem(this.KEYS.HISTORY, JSON.stringify(history));
  },

  deleteHistory(id) {
    let history = this.getHistory().filter(item => item.id !== id);
    localStorage.setItem(this.KEYS.HISTORY, JSON.stringify(history));
  },

  clearHistory() {
    localStorage.removeItem(this.KEYS.HISTORY);
  },

  // --- Collections ---
  getCollections() {
    try {
      const saved = localStorage.getItem(this.KEYS.COLLECTIONS);
      if (saved) return JSON.parse(saved);
      // Default starter collections
      const defaults = [
        {
          id: 'col_starter',
          name: 'Essential Server Commands',
          description: 'Helpful administration & utility commands',
          commands: [
            '/gamerule keepInventory true',
            '/gamerule doDaylightCycle false',
            '/gamerule commandBlockOutput false',
            '/difficulty hard'
          ],
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.KEYS.COLLECTIONS, JSON.stringify(defaults));
      return defaults;
    } catch (e) {
      return [];
    }
  },

  saveCollection(collection) {
    let list = this.getCollections();
    const index = list.findIndex(c => c.id === collection.id);
    if (index > -1) {
      list[index] = collection;
    } else {
      collection.id = 'col_' + Date.now();
      collection.createdAt = new Date().toISOString();
      list.push(collection);
    }
    localStorage.setItem(this.KEYS.COLLECTIONS, JSON.stringify(list));
    return collection;
  },

  deleteCollection(id) {
    let list = this.getCollections().filter(c => c.id !== id);
    localStorage.setItem(this.KEYS.COLLECTIONS, JSON.stringify(list));
  },

  // --- Settings ---
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.SETTINGS)) || {
        version: '1.21.x',
        edition: 'java',
        theme: 'dark'
      };
    } catch (e) {
      return { version: '1.21.x', edition: 'java', theme: 'dark' };
    }
  },

  saveSetting(key, val) {
    const settings = this.getSettings();
    settings[key] = val;
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
  }
};

window.Storage = Storage;
