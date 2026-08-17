/**
 * BLOCKCOMMAND - Version Manager & Compatibility Engine
 */

const VersionManager = {
  currentVersion: '1.21.x',
  currentEdition: 'java',
  versionsData: null,

  init(data) {
    this.versionsData = data;
    const settings = Storage.getSettings();
    this.currentVersion = settings.version || '1.21.x';
    this.currentEdition = settings.edition || 'java';

    this.renderVersionSelector();
  },

  renderVersionSelector() {
    const select = document.getElementById('global-version-select');
    if (!select || !this.versionsData) return;

    select.innerHTML = '';
    this.versionsData.editions.forEach(edition => {
      const optGroup = document.createElement('optgroup');
      optGroup.label = edition.name;
      
      edition.versions.forEach(ver => {
        const option = document.createElement('option');
        option.value = `${edition.id}:${ver.id}`;
        option.textContent = `${ver.name} ${ver.isLatest ? '(Latest)' : ''}`;
        if (edition.id === this.currentEdition && ver.id === this.currentVersion) {
          option.selected = true;
        }
        if (edition.status !== 'supported') {
          option.disabled = true;
        }
        optGroup.appendChild(option);
      });
      select.appendChild(optGroup);
    });

    select.addEventListener('change', (e) => {
      const [ed, ver] = e.target.value.split(':');
      this.setVersion(ed, ver);
    });
  },

  setVersion(edition, version) {
    this.currentEdition = edition;
    this.currentVersion = version;
    Storage.saveSetting('edition', edition);
    Storage.saveSetting('version', version);
    Toast.show(`Version switched to ${version} (${edition})`);

    // Broadcast version change to update active views
    window.dispatchEvent(new CustomEvent('versionChanged', { detail: { edition, version } }));
  },

  isCompatible(minVersion, maxVersion = 'latest') {
    // Simple semver comparator for Minecraft Java
    if (!minVersion) return true;
    const cleanCurrent = parseFloat(this.currentVersion.replace(/[^\d.]/g, ''));
    const cleanMin = parseFloat(minVersion.replace(/[^\d.]/g, ''));
    if (!isNaN(cleanMin) && cleanCurrent < cleanMin) return false;
    return true;
  }
};

window.VersionManager = VersionManager;
