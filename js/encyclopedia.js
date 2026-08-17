/**
 * BLOCKCOMMAND - Command Encyclopedia (Bilingual AR/EN)
 */

const Encyclopedia = {
  commands: [],
  currentCategory: 'all',

  init(commands) {
    this.commands = commands;
  },

  render(container, initialFilter = 'all') {
    this.currentCategory = initialFilter;
    const categories = [
      { id: 'all', nameKey: 'cat_all' },
      { id: 'player', nameKey: 'cat_player' },
      { id: 'world', nameKey: 'cat_world' },
      { id: 'entity', nameKey: 'cat_entity' },
      { id: 'blocks', nameKey: 'cat_blocks' },
      { id: 'scoreboard', nameKey: 'cat_scoreboard' },
      { id: 'data', nameKey: 'cat_data' },
      { id: 'execution', nameKey: 'cat_execution' },
      { id: 'communication', nameKey: 'cat_communication' },
      { id: 'server', nameKey: 'cat_server' },
      { id: 'technical', nameKey: 'cat_technical' }
    ];

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">
            <span>${I18n.t('nav_commands')}</span>
          </h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem; margin-top: 0.2rem;">
            ${I18n.currentLang === 'ar' ? `استكشف صيغ وتراكيب الأوامر، الوسطاء، والأمثلة العملية لإصدار جافا ${VersionManager.currentVersion}.` : `Explore syntax, arguments, permissions, and examples for Java Edition ${VersionManager.currentVersion}.`}
          </p>
        </div>
        <div class="filter-bar" id="encyclopedia-filter-bar">
          ${categories.map(c => `
            <button class="filter-pill ${c.id === this.currentCategory ? 'active' : ''}" data-cat="${c.id}">
              ${I18n.t(c.nameKey)}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Quick Search Bar -->
      <div class="glass-panel" style="padding: 0.85rem 1.15rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem;">
        <span style="color: var(--accent-emerald); font-size: 1.1rem;">🔍</span>
        <input type="text" id="encyclopedia-search-input" class="form-input" style="border:none; padding:0; background:transparent;" placeholder="${I18n.t('search_placeholder')}">
      </div>

      <div class="command-grid" id="encyclopedia-grid"></div>
    `;

    this.bindEvents(container);
    this.renderGrid(container);
  },

  bindEvents(container) {
    const filterBar = container.querySelector('#encyclopedia-filter-bar');
    filterBar.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentCategory = btn.getAttribute('data-cat');
        this.renderGrid(container);
      });
    });

    const searchInput = container.querySelector('#encyclopedia-search-input');
    searchInput.addEventListener('input', () => {
      this.renderGrid(container, searchInput.value.trim().toLowerCase());
    });
  },

  renderGrid(container, query = '') {
    const grid = container.querySelector('#encyclopedia-grid');
    let list = this.commands;

    if (this.currentCategory !== 'all') {
      list = list.filter(c => c.category === this.currentCategory);
    }

    if (query) {
      list = list.filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.description.toLowerCase().includes(query) ||
        (c.aliases && c.aliases.some(a => a.toLowerCase().includes(query)))
      );
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 3rem; text-align: center; color: var(--text-muted);">
          <h3>${I18n.currentLang === 'ar' ? 'لم يتم العثور على أي أوامر مطابقة' : 'No matching commands found'}</h3>
          <p style="margin-top: 0.5rem; font-size: 0.9rem;">${I18n.currentLang === 'ar' ? 'جرب تغيير التصنيف أو كلمة البحث.' : 'Try a different category filter or search keyword.'}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(cmd => {
      const isFav = Storage.isFavorite('command', cmd.name);
      return `
        <div class="glass-panel command-card" data-cmd="${cmd.name}">
          <div class="card-top">
            <span class="card-command-name">/${cmd.name}</span>
            <div style="display: flex; gap: 0.4rem; align-items: center;">
              <span class="badge badge-cyan">${cmd.category}</span>
              <button class="btn-icon favorite-btn" data-type="command" data-id="${cmd.name}" data-title="/${cmd.name}" style="width: 30px; height: 30px;" title="${I18n.t('btn_favorite')}">
                ${isFav ? '★' : '☆'}
              </button>
            </div>
          </div>
          <p class="card-desc">${cmd.description}</p>
          <div class="card-syntax-preview">${cmd.syntax[0] || `/${cmd.name}`}</div>
          <div class="card-footer">
            <span>Java ${cmd.minVersion || '1.13'}+</span>
            <span style="color: var(--accent-emerald); font-weight: 700;">${I18n.t('btn_details')}</span>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.command-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.favorite-btn')) return;
        const cmdName = card.getAttribute('data-cmd');
        window.location.hash = `#commands/${cmdName}`;
      });
    });

    grid.querySelectorAll('.favorite-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const type = btn.getAttribute('data-type');
        const id = btn.getAttribute('data-id');
        const title = btn.getAttribute('data-title');
        const added = Storage.toggleFavorite(type, id, title);
        btn.textContent = added ? '★' : '☆';
        btn.style.color = added ? 'var(--accent-amber)' : 'inherit';
        Toast.show(added ? I18n.t('toast_fav_added') : I18n.t('toast_fav_removed'));
      });
    });
  },

  renderDetail(container, commandName) {
    const cmd = this.commands.find(c => c.name.toLowerCase() === commandName.toLowerCase());
    if (!cmd) {
      container.innerHTML = `
        <div class="glass-panel" style="padding: 2.5rem; text-align: center;">
          <h2>${I18n.currentLang === 'ar' ? 'الأمر غير موجود' : 'Command not found'}</h2>
          <p style="margin: 1rem 0; color: var(--text-secondary);">${I18n.currentLang === 'ar' ? `الأمر '/${commandName}' غير موجود في قاعدة بيانات ${VersionManager.currentVersion}.` : `The command '/${commandName}' does not exist in the ${VersionManager.currentVersion} dataset.`}</p>
          <a href="#commands" class="btn-primary">${I18n.t('btn_back')}</a>
        </div>
      `;
      return;
    }

    const isFav = Storage.isFavorite('command', cmd.name);

    container.innerHTML = `
      <div class="glass-panel" style="padding: 2rem;">
        <div class="detail-header">
          <div class="detail-title-group">
            <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap:wrap;">
              <h1 class="detail-cmd-title" style="direction:ltr;">/${cmd.name}</h1>
              <span class="badge badge-emerald">${cmd.category}</span>
              <span class="badge badge-cyan">Java ${cmd.minVersion}+</span>
              <span class="badge badge-purple">${I18n.currentLang === 'ar' ? 'مستوى الصلاحية:' : 'Perm Level:'} ${cmd.permissionLevel ?? 2}</span>
            </div>
            <p style="font-size: 1.05rem; color: var(--text-secondary); max-width: 800px; margin-top: 0.4rem; line-height: 1.6;">
              ${cmd.description}
            </p>
          </div>

          <div class="detail-actions" style="margin-top: 0.5rem;">
            <button id="detail-fav-btn" class="btn-secondary">
              <span>${isFav ? '★ ' + I18n.t('btn_favorited') : '☆ ' + I18n.t('btn_favorite')}</span>
            </button>
            <a href="#generator" class="btn-primary">
              <span>${I18n.t('btn_open_generator')}</span>
            </a>
          </div>
        </div>

        <!-- Syntax Section -->
        <div style="margin-top: 1.5rem;">
          <h3 style="margin-bottom: 0.6rem; font-size: 1.15rem; color: var(--accent-cyan);">${I18n.currentLang === 'ar' ? 'صيغ بناء الأمر (Syntax)' : 'Syntax Variations'}</h3>
          ${cmd.syntax.map(syn => `
            <div class="syntax-box" style="margin-bottom: 0.65rem;">
              <code class="code-block">${syn}</code>
              <button class="copy-btn" onclick="Clipboard.copy('${syn}', '${I18n.t('toast_copied')}', '/${cmd.name}')">
                <span>${I18n.t('btn_copy')}</span>
              </button>
            </div>
          `).join('')}
        </div>

        <!-- Arguments Table -->
        ${cmd.arguments && cmd.arguments.length > 0 ? `
          <div style="margin-top: 1.5rem;">
            <h3 style="margin-bottom: 0.6rem; font-size: 1.15rem; color: var(--accent-cyan);">${I18n.currentLang === 'ar' ? 'تفاصيل ومعاملات الأمر (Arguments)' : 'Arguments Breakdown'}</h3>
            <table class="arg-table glass-panel">
              <thead>
                <tr>
                  <th>${I18n.currentLang === 'ar' ? 'المعامل' : 'Argument'}</th>
                  <th>${I18n.currentLang === 'ar' ? 'النوع' : 'Type'}</th>
                  <th>${I18n.currentLang === 'ar' ? 'الحالة' : 'Status'}</th>
                  <th>${I18n.currentLang === 'ar' ? 'الوصف' : 'Description'}</th>
                </tr>
              </thead>
              <tbody>
                ${cmd.arguments.map(arg => `
                  <tr>
                    <td><code style="color: var(--accent-emerald); direction:ltr; display:inline-block;">&lt;${arg.name}&gt;</code></td>
                    <td><span class="badge badge-purple">${arg.type}</span></td>
                    <td>${arg.required ? `<span style="color: var(--accent-rose)">${I18n.currentLang === 'ar' ? 'إجباري' : 'Required'}</span>` : `<span style="color: var(--text-muted)">${I18n.currentLang === 'ar' ? 'اختياري' : 'Optional'}</span>`}</td>
                    <td>${arg.description}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        <!-- Examples Section -->
        ${cmd.examples && cmd.examples.length > 0 ? `
          <div style="margin-top: 1.75rem;">
            <h3 style="margin-bottom: 0.6rem; font-size: 1.15rem; color: var(--accent-cyan);">${I18n.currentLang === 'ar' ? 'أمثلة عملية وتطبيقية' : 'Working Examples'}</h3>
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${cmd.examples.map(ex => `
                <div class="glass-panel" style="padding: 1rem; background: var(--bg-card-hover);">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem; flex-wrap:wrap; gap:0.5rem;">
                    <span style="font-size: 0.95rem; font-weight: 600; color: #ffffff;">${ex.description}</span>
                    <button class="copy-btn" style="position: static;" onclick="Clipboard.copy('${ex.command}', '${I18n.t('toast_copied')}', '/${cmd.name}')">${I18n.t('btn_copy')}</button>
                  </div>
                  <div class="syntax-box" style="background: #020617; padding: 0.65rem 0.9rem;">
                    <code class="code-block" style="font-size: 0.88rem; color: #38bdf8;">${ex.command}</code>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Notes & Pitfalls -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 1.75rem;">
          ${cmd.notes && cmd.notes.length > 0 ? `
            <div class="glass-panel" style="padding: 1.25rem;">
              <h4 style="color: var(--accent-emerald); margin-bottom: 0.5rem;">${I18n.currentLang === 'ar' ? 'ملاحظات هامة' : 'Important Notes'}</h4>
              <ul style="padding-inline-start: 1.25rem; font-size: 0.9rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.35rem;">
                ${cmd.notes.map(n => `<li>${n}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${cmd.commonMistakes && cmd.commonMistakes.length > 0 ? `
            <div class="glass-panel" style="padding: 1.25rem;">
              <h4 style="color: var(--accent-rose); margin-bottom: 0.5rem;">${I18n.currentLang === 'ar' ? 'أخطاء شائعة يجب تجنبها' : 'Common Pitfalls & Mistakes'}</h4>
              <ul style="padding-inline-start: 1.25rem; font-size: 0.9rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.35rem;">
                ${cmd.commonMistakes.map(m => `<li>${m}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <a href="#commands" class="btn-secondary">${I18n.t('btn_back')}</a>
          ${cmd.related && cmd.related.length > 0 ? `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 0.88rem; color: var(--text-muted);">${I18n.currentLang === 'ar' ? 'أوامر ذات صلة:' : 'Related Commands:'}</span>
              ${cmd.related.map(r => `<a href="#commands/${r}" class="badge badge-emerald" style="direction:ltr;">/${r}</a>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    const favBtn = container.querySelector('#detail-fav-btn');
    if (favBtn) {
      favBtn.addEventListener('click', () => {
        const added = Storage.toggleFavorite('command', cmd.name, `/${cmd.name}`);
        favBtn.innerHTML = `<span>${added ? '★ ' + I18n.t('btn_favorited') : '☆ ' + I18n.t('btn_favorite')}</span>`;
        Toast.show(added ? I18n.t('toast_fav_added') : I18n.t('toast_fav_removed'));
      });
    }
  }
};

window.Encyclopedia = Encyclopedia;
