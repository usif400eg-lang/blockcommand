/**
 * BLOCKCOMMAND - Global Search Engine (Ctrl + K) - Bilingual AR/EN
 */

const Search = {
  searchIndex: [],
  selectedIndex: 0,

  init(dataHub) {
    this.buildIndex(dataHub);
    this.bindEvents();
  },

  buildIndex(dataHub) {
    this.searchIndex = [];

    // Commands
    (dataHub.commands || []).forEach(cmd => {
      this.searchIndex.push({
        type: I18n.currentLang === 'ar' ? 'أمر' : 'Command',
        title: `/${cmd.name}`,
        subtitle: cmd.description,
        category: cmd.category,
        route: `#commands/${cmd.name}`,
        tags: [cmd.name, ...(cmd.aliases || []), cmd.category, 'command', 'امر']
      });

      (cmd.subcommands || []).forEach(sub => {
        this.searchIndex.push({
          type: I18n.currentLang === 'ar' ? 'أمر فرعي' : 'Subcommand',
          title: `/${cmd.name} ${sub.name}`,
          subtitle: sub.description,
          category: cmd.category,
          route: `#commands/${cmd.name}`,
          tags: [cmd.name, sub.name, 'subcommand', 'فرعي']
        });
      });
    });

    // Selectors
    if (dataHub.selectors && dataHub.selectors.selectors) {
      dataHub.selectors.selectors.forEach(sel => {
        this.searchIndex.push({
          type: I18n.currentLang === 'ar' ? 'محدد هدف' : 'Selector',
          title: sel.selector,
          subtitle: `${sel.name} - ${sel.description}`,
          category: 'selectors',
          route: `#builders/selector`,
          tags: [sel.selector, sel.name, 'target selector', 'محدد']
        });
      });
    }

    // Gamerules
    (dataHub.gamerules || []).forEach(gr => {
      this.searchIndex.push({
        type: 'Gamerule',
        title: gr.name,
        subtitle: gr.description,
        category: 'gamerules',
        route: `#gamerules`,
        tags: [gr.name, 'gamerule', gr.type, 'قاعدة']
      });
    });

    // Effects
    (dataHub.effects || []).forEach(eff => {
      this.searchIndex.push({
        type: I18n.currentLang === 'ar' ? 'تأثير' : 'Effect',
        title: `${eff.icon || '✨'} ${eff.name} (${eff.id})`,
        subtitle: eff.description,
        category: 'effects',
        route: `#effects`,
        tags: [eff.id, eff.name, 'effect', 'potion', 'تاثير', 'جرعة']
      });
    });

    // Enchantments
    (dataHub.enchantments || []).forEach(ench => {
      this.searchIndex.push({
        type: I18n.currentLang === 'ar' ? 'تطوير' : 'Enchantment',
        title: `${ench.name} (${ench.id})`,
        subtitle: ench.description,
        category: 'enchantments',
        route: `#enchantments`,
        tags: [ench.id, ench.name, 'enchantment', 'تطوير']
      });
    });

    // Tools / Builders
    const tools = [
      { name: I18n.t('tool_give_title'), route: '#tools/give', cat: 'tools' },
      { name: I18n.t('tool_effect_title'), route: '#tools/effect', cat: 'tools' },
      { name: I18n.t('tool_teleport_title'), route: '#tools/teleport', cat: 'tools' },
      { name: I18n.t('tool_summon_title'), route: '#builders/summon', cat: 'builders' },
      { name: I18n.t('tool_execute_title'), route: '#builders/execute', cat: 'builders' },
      { name: I18n.t('tool_tellraw_title'), route: '#builders/tellraw', cat: 'builders' },
      { name: I18n.t('tool_scoreboard_title'), route: '#builders/scoreboard', cat: 'builders' },
      { name: I18n.t('tool_setblock_title'), route: '#tools/setblock', cat: 'tools' },
      { name: I18n.t('tool_fill_title'), route: '#tools/fill', cat: 'tools' },
      { name: I18n.t('bento_validator_title'), route: '#validator', cat: 'tools' }
    ];

    tools.forEach(t => {
      this.searchIndex.push({
        type: I18n.currentLang === 'ar' ? 'أداة ومولد' : 'Tool',
        title: t.name,
        subtitle: `${I18n.t('btn_open_builder')}: ${t.name}`,
        category: t.cat,
        route: t.route,
        tags: [t.name, 'generator', 'builder', 'tool', 'مولد', 'اداة']
      });
    });
  },

  bindEvents() {
    const input = document.getElementById('search-modal-input');
    const resultsContainer = document.getElementById('search-results-list');

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        Modal.open('search-modal');
      }
    });

    const triggerBtn = document.getElementById('search-trigger-btn');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => Modal.open('search-modal'));
    }

    if (input) {
      input.addEventListener('input', (e) => {
        this.renderResults(e.target.value);
      });

      input.addEventListener('keydown', (e) => {
        const items = resultsContainer.querySelectorAll('.search-result-item');
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.selectedIndex = Math.min(this.selectedIndex + 1, items.length - 1);
          this.updateSelection(items);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
          this.updateSelection(items);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (items[this.selectedIndex]) {
            items[this.selectedIndex].click();
          }
        }
      });
    }
  },

  query(searchTerm) {
    if (!searchTerm || !searchTerm.trim()) return this.searchIndex.slice(0, 10);
    const term = searchTerm.toLowerCase().trim();
    return this.searchIndex.filter(item => {
      return item.title.toLowerCase().includes(term) ||
             item.subtitle.toLowerCase().includes(term) ||
             item.tags.some(t => t.toLowerCase().includes(term));
    }).slice(0, 20);
  },

  renderResults(queryText) {
    const resultsContainer = document.getElementById('search-results-list');
    if (!resultsContainer) return;

    const results = this.query(queryText);
    this.selectedIndex = 0;

    if (results.length === 0) {
      resultsContainer.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: var(--text-muted);">
          ${I18n.currentLang === 'ar' ? `لا توجد نتائج تطابق "<strong style="color:#ffffff">${queryText}</strong>"` : `No commands or tools matching "<strong style="color:#ffffff">${queryText}</strong>"`}
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = results.map((res, i) => `
      <li class="search-result-item ${i === 0 ? 'selected' : ''}" data-route="${res.route}">
        <div class="result-main">
          <span class="result-name">${res.title}</span>
          <span class="result-desc">${res.subtitle}</span>
        </div>
        <span class="badge badge-emerald">${res.type}</span>
      </li>
    `).join('');

    resultsContainer.querySelectorAll('.search-result-item').forEach(el => {
      el.addEventListener('click', () => {
        const route = el.getAttribute('data-route');
        Modal.close('search-modal');
        if (route) window.location.hash = route;
      });
    });
  },

  updateSelection(items) {
    items.forEach((el, i) => {
      el.classList.toggle('selected', i === this.selectedIndex);
      if (i === this.selectedIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }
};

window.Search = Search;
