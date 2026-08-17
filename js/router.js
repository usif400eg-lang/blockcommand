/**
 * BLOCKCOMMAND - Client-Side Router (Bilingual Arabic & English)
 */

const Router = {
  routes: {},
  appData: null,

  init(dataHub) {
    this.appData = dataHub;
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },

  handleRoute() {
    const hash = window.location.hash || '#home';
    const container = document.getElementById('main-content-view');
    if (!container) return;

    this.updateActiveLinks(hash);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (hash === '#home' || hash === '' || hash === '#') {
      this.renderHome(container);
    } else if (hash === '#commands') {
      Encyclopedia.render(container, 'all');
    } else if (hash.startsWith('#commands/')) {
      const cmdName = hash.replace('#commands/', '');
      Encyclopedia.renderDetail(container, cmdName);
    } else if (hash === '#generator') {
      GeneratorHub.render(container);
    } else if (hash === '#builders/selector') {
      SelectorBuilder.render(container);
    } else if (hash === '#builders/summon') {
      SummonBuilder.render(container);
    } else if (hash === '#builders/scoreboard') {
      ScoreboardBuilder.render(container);
    } else if (hash === '#builders/tellraw') {
      TellrawBuilder.render(container);
    } else if (hash === '#builders/execute') {
      ExecuteTool.render(container);
    } else if (hash === '#tools/give') {
      GiveTool.render(container);
    } else if (hash === '#tools/effect') {
      EffectTool.render(container);
    } else if (hash === '#tools/teleport') {
      TeleportTool.render(container);
    } else if (hash === '#tools/setblock') {
      SetblockTool.render(container);
    } else if (hash === '#tools/fill') {
      FillTool.render(container);
    } else if (hash === '#gamerules') {
      this.renderGamerules(container);
    } else if (hash === '#effects') {
      this.renderEffects(container);
    } else if (hash === '#enchantments') {
      this.renderEnchantments(container);
    } else if (hash === '#entities') {
      this.renderEntities(container);
    } else if (hash === '#examples') {
      this.renderExamples(container);
    } else if (hash === '#validator') {
      this.renderValidator(container);
    } else if (hash === '#favorites') {
      this.renderFavorites(container);
    } else if (hash === '#history') {
      this.renderHistory(container);
    } else if (hash === '#collections') {
      this.renderCollections(container);
    } else if (hash === '#about') {
      this.renderAbout(container);
    } else {
      this.renderHome(container);
    }
  },

  updateActiveLinks(hash) {
    document.querySelectorAll('.nav-link, .sidebar-item-btn, .mobile-nav-link').forEach(el => {
      const href = el.getAttribute('href');
      if (href && (hash === href || (href !== '#home' && hash.startsWith(href)))) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
  },

  renderHome(container) {
    const featuredCmds = (this.appData.commands || []).slice(0, 6);

    container.innerHTML = `
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <div class="hero-badge-group">
            <span class="badge badge-emerald">${I18n.t('hero_badge_ver')}</span>
            <span class="badge badge-cyan">${I18n.t('hero_badge_sub')}</span>
          </div>
          <h1 class="hero-title">
            ${I18n.t('hero_title')} <span class="hero-title-highlight">${I18n.t('hero_title_highlight')}</span>
          </h1>
          <p class="hero-subtitle">
            ${I18n.t('hero_subtitle')}
          </p>
          <div class="hero-actions">
            <a href="#commands" class="btn-primary">
              <span>${I18n.t('hero_btn_explore')}</span>
              <span>${I18n.currentLang === 'ar' ? '←' : '→'}</span>
            </a>
            <a href="#generator" class="btn-secondary">
              <span>${I18n.t('hero_btn_generator')}</span>
            </a>
            <a href="#examples" class="btn-secondary">
              <span>${I18n.t('hero_btn_examples')}</span>
            </a>
          </div>
        </div>

        <!-- Terminal Box -->
        <div class="terminal-window">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <span class="terminal-title">${I18n.t('hero_terminal_title')}</span>
            <span style="font-size: 0.75rem; color: var(--accent-emerald);">● ONLINE</span>
          </div>
          <div class="terminal-body" id="hero-terminal-body">
            <div class="terminal-line">
              <span class="terminal-prompt">&gt;</span>
              <span id="terminal-typewriter-text" style="color: #38bdf8;"></span>
              <span class="cursor-blink"></span>
            </div>
            <div class="terminal-output" id="terminal-typewriter-output">
              Initializing Minecraft 1.21 syntax database...
            </div>
          </div>
        </div>
      </section>

      <!-- Bento Grid Section -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.35rem;">
        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#builders/execute'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">⚡</span>
            <span class="badge badge-emerald">Execute Flow</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_execute_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_execute_desc')}
          </p>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#tools/give'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">🗡️</span>
            <span class="badge badge-cyan">Java 1.21 Item Components</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_give_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_give_desc')}
          </p>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#builders/tellraw'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">💬</span>
            <span class="badge badge-purple">Chat Preview</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_tellraw_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_tellraw_desc')}
          </p>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#builders/summon'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">🧟</span>
            <span class="badge badge-rose">Boss & AI</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_summon_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_summon_desc')}
          </p>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#builders/scoreboard'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">📊</span>
            <span class="badge badge-amber">Scoreboard & Teams</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_scoreboard_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_scoreboard_desc')}
          </p>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; cursor: pointer;" onclick="window.location.hash='#validator'">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.6rem;">
            <span style="font-size: 1.75rem;">✅</span>
            <span class="badge badge-emerald">Syntax Check</span>
          </div>
          <h3 style="font-size: 1.2rem; color:#ffffff; margin-bottom: 0.4rem;">${I18n.t('bento_validator_title')}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">
            ${I18n.t('bento_validator_desc')}
          </p>
        </div>
      </div>

      <!-- Featured Commands Grid -->
      <div>
        <div class="section-header">
          <div>
            <h2>${I18n.t('nav_commands')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">${I18n.t('hero_badge_ver')}</p>
          </div>
          <a href="#commands" class="btn-secondary" style="font-size: 0.88rem; padding: 0.45rem 1rem;">
            ${I18n.t('cat_all')} ${I18n.currentLang === 'ar' ? '←' : '→'}
          </a>
        </div>

        <div class="command-grid" style="margin-top: 1rem;">
          ${featuredCmds.map(cmd => `
            <div class="glass-panel command-card" onclick="window.location.hash='#commands/${cmd.name}'">
              <div class="card-top">
                <span class="card-command-name">/${cmd.name}</span>
                <span class="badge badge-cyan">${cmd.category}</span>
              </div>
              <p class="card-desc">${cmd.description}</p>
              <div class="card-syntax-preview">${cmd.syntax[0]}</div>
              <div class="card-footer">
                <span>Java ${cmd.minVersion}+</span>
                <span style="color: var(--accent-emerald); font-weight:700;">${I18n.t('btn_details')}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    if (window.App && window.App.startTerminalAnimation) {
      window.App.startTerminalAnimation();
    }
  },

  renderGamerules(container) {
    const rules = this.appData.gamerules || [];
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'قواعد بيانات الـ Gamerules' : 'Gamerules Database'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'البحث وتعديل قواعد عالم اللعبة مع نسخ الأوامر بضغطة واحدة.' : 'Search and configure world gameplay gamerules with live command generator.'}
          </p>
        </div>
      </div>

      <div class="command-grid" style="margin-top: 1rem;">
        ${rules.map(gr => `
          <div class="glass-panel" style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-family: var(--font-mono); font-size: 1.1rem; font-weight:700; color:#38bdf8; direction: ltr;">${gr.name}</span>
              <span class="badge badge-purple">${gr.type}</span>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">${gr.description}</p>
            <div style="font-size: 0.8rem; color: var(--text-muted);">
              ${I18n.currentLang === 'ar' ? 'القيمة الافتراضية' : 'Default'}: <strong style="color:#ffffff;">${gr.default}</strong>
            </div>
            <div class="syntax-box" style="padding: 0.55rem 0.85rem;">
              <code class="code-block" style="font-size: 0.82rem;">${gr.example}</code>
              <button class="copy-btn" onclick="Clipboard.copy('${gr.example}', '${I18n.t('toast_copied')}', 'Gamerule')">${I18n.t('btn_copy')}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderEffects(container) {
    const effects = this.appData.effects || [];
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'موسوعة تأثيرات الجرعات (Effects)' : 'Status Effects Encyclopedia'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'معرفات التأثيرات، الفئات، وتوليد أوامر التأثير الفورية.' : 'Status effects registry IDs, amplifiers, and one-click generator commands.'}
          </p>
        </div>
        <a href="#tools/effect" class="btn-primary">${I18n.t('tool_effect_title')}</a>
      </div>

      <div class="command-grid" style="margin-top: 1rem;">
        ${effects.map(eff => `
          <div class="glass-panel" style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-family: var(--font-mono); font-size: 1.1rem; font-weight:700; color:#38bdf8;">
                ${eff.icon || '✨'} ${eff.name}
              </span>
              <span class="badge ${eff.category === 'harmful' ? 'badge-rose' : 'badge-emerald'}">${eff.category}</span>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">${eff.description}</p>
            <div class="card-syntax-preview">${eff.id}</div>
            <div class="card-footer">
              <button class="btn-secondary" style="width: 100%; justify-content: center; font-size: 0.85rem;" 
                onclick="Clipboard.copy('/effect give @p ${eff.id} infinite 0 true', '${I18n.t('toast_copied')}', 'Effect')">
                ${I18n.t('btn_copy')} (/effect give)
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderEnchantments(container) {
    const enchantments = this.appData.enchantments || [];
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'موسوعة التطويرات (Enchantments)' : 'Enchantments Encyclopedia'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'المستويات القصوى، العناصر المتوافقة، وتطويرات أسلحة 1.21.' : 'Max levels, compatible equipment, and 1.21 weapon enchantments.'}
          </p>
        </div>
        <a href="#tools/give" class="btn-primary">${I18n.t('tool_give_title')}</a>
      </div>

      <div class="command-grid" style="margin-top: 1rem;">
        ${enchantments.map(ench => `
          <div class="glass-panel" style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-family: var(--font-mono); font-size: 1.1rem; font-weight:700; color:#38bdf8; direction:ltr;">${ench.name}</span>
              <span class="badge badge-cyan">${I18n.currentLang === 'ar' ? 'المستوى الأقصى' : 'Max Level'} ${ench.maxLevel}</span>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">${ench.description}</p>
            <div class="card-syntax-preview">${ench.id}</div>
            <div class="card-footer">
              <span>${ench.compatible.join(', ')}</span>
              <button class="copy-btn" style="position:static;" onclick="Clipboard.copy('/enchant @p ${ench.id} ${ench.maxLevel}', '${I18n.t('toast_copied')}', 'Enchantment')">${I18n.t('btn_copy')}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderEntities(container) {
    const entities = this.appData.entities || [];
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'قاعدة بيانات الكائنات والوحوش (Entities)' : 'Minecraft Entities Database'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'أنواع الوحوش، نقاط الحياة، وأمثلة الاستدعاء الفورية.' : 'Entity types, categories, health points, and summon commands.'}
          </p>
        </div>
        <a href="#builders/summon" class="btn-primary">${I18n.t('tool_summon_title')}</a>
      </div>

      <div class="command-grid" style="margin-top: 1rem;">
        ${entities.map(ent => `
          <div class="glass-panel" style="padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-family: var(--font-mono); font-size: 1.1rem; font-weight:700; color:#38bdf8; direction:ltr;">${ent.name}</span>
              <span class="badge badge-purple">${ent.category}</span>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">${ent.description}</p>
            <div class="syntax-box" style="padding: 0.55rem 0.85rem;">
              <code class="code-block" style="font-size: 0.8rem;">${ent.summonExample}</code>
              <button class="copy-btn" onclick="Clipboard.copy('${ent.summonExample}', '${I18n.t('toast_copied')}', '${ent.name}')">${I18n.t('btn_copy')}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderExamples(container) {
    const examples = this.appData.examples || [];
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.t('nav_examples')}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'أنظمة ألعاب كاملة، حقائب PvP، وزعماء بمؤثرات صوتية وشات تفاعلي.' : 'Production-ready command blocks systems, PvP kits, custom boss mobs, and clickable chat menus.'}
          </p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.5rem; margin-top: 1rem;">
        ${examples.map(ex => `
          <div class="glass-panel" style="padding: 1.5rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; flex-wrap:wrap; gap:0.5rem;">
              <div style="display: flex; align-items: center; gap: 0.6rem;">
                <h3 style="font-size: 1.25rem; color:#ffffff;">${ex.title}</h3>
                <span class="badge badge-emerald">${ex.difficulty}</span>
                <span class="badge badge-cyan">${ex.version}</span>
              </div>
              <button class="btn-primary" style="padding: 0.45rem 1rem; font-size: 0.85rem;" 
                onclick="Clipboard.copy(\`${ex.commands.join('\\n')}\`, '${I18n.t('toast_copied')}', '${ex.title}')">
                ${I18n.t('btn_copy_all')} (${ex.commands.length})
              </button>
            </div>
            <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 1rem;">${ex.description}</p>
            
            <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem;">
              ${ex.commands.map(cmd => `
                <div class="syntax-box" style="padding: 0.6rem 0.85rem;">
                  <code class="code-block" style="font-size: 0.85rem; color: #38bdf8;">${cmd}</code>
                  <button class="copy-btn" onclick="Clipboard.copy('${cmd}', '${I18n.t('toast_copied')}', '${ex.title}')">${I18n.t('btn_copy')}</button>
                </div>
              `).join('')}
            </div>

            <div style="font-size: 0.85rem; color: var(--text-muted); padding-top: 0.75rem; border-top: 1px solid var(--border-subtle);">
              <strong>${I18n.currentLang === 'ar' ? 'الشرح التقني:' : 'Technical Explanation:'}</strong> ${ex.explanation}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderValidator(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('nav_validator')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.currentLang === 'ar' ? 'الصق أي أمر لفحص بنائه، فلاتر الـ Selectors، الأقواس الناقصة والتوافق مع إصدار 1.21.' : 'Paste any Minecraft command to validate structure, selector arguments, unclosed brackets, and version requirements.'}
            </p>
          </div>
          <span class="badge badge-emerald">Java ${VersionManager.currentVersion}</span>
        </div>

        <div style="margin-top: 1.25rem;">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'نص الأمر المراد فحصه' : 'Command String to Validate'}</label>
            <textarea id="val-input" class="form-textarea font-mono" rows="4" placeholder="/give @p minecraft:diamond_sword[custom_name='&quot;Excalibur&quot;'] 1" style="direction:ltr; text-align:left;"></textarea>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <button id="val-run-btn" class="btn-primary">${I18n.t('btn_validate')}</button>
            <button id="val-clear-btn" class="btn-secondary">${I18n.t('btn_clear')}</button>
          </div>

          <div id="val-result-box"></div>
        </div>
      </div>
    `;

    const input = container.querySelector('#val-input');
    const runBtn = container.querySelector('#val-run-btn');
    const clearBtn = container.querySelector('#val-clear-btn');
    const resultBox = container.querySelector('#val-result-box');

    const executeValidation = () => {
      const result = Validator.validate(input.value);
      if (result.status === 'valid') {
        resultBox.innerHTML = `
          <div class="validator-status-box valid">
            <div style="display:flex; align-items:center; gap:0.5rem; font-weight:700;">
              <span>✓</span> <span>${I18n.currentLang === 'ar' ? 'الأمر صحيح وسليم!' : 'Valid Command Syntax'}</span>
            </div>
            <p>${result.message}</p>
          </div>
        `;
      } else if (result.status === 'warning') {
        resultBox.innerHTML = `
          <div class="validator-status-box" style="background: rgba(245, 158, 11, 0.12); border: 1px solid var(--accent-amber); color: #fbbf24;">
            <div style="display:flex; align-items:center; gap:0.5rem; font-weight:700;">
              <span>⚠️</span> <span>${I18n.currentLang === 'ar' ? 'تنبيه توافق أو نقص وسيط' : 'Warning / Incompatibility'}</span>
            </div>
            <p>${result.message}</p>
          </div>
        `;
      } else {
        resultBox.innerHTML = `
          <div class="validator-status-box invalid">
            <div style="display:flex; align-items:center; gap:0.5rem; font-weight:700;">
              <span>✕</span> <span>${I18n.currentLang === 'ar' ? 'خطأ في صياغة الأمر' : 'Invalid Syntax'}</span>
            </div>
            <p>${result.message}</p>
          </div>
        `;
      }
    };

    runBtn.addEventListener('click', executeValidation);
    input.addEventListener('input', executeValidation);
    clearBtn.addEventListener('click', () => {
      input.value = '';
      resultBox.innerHTML = '';
    });
  },

  renderFavorites(container) {
    const list = Storage.getFavorites();
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'الأوامر والمولدات المفضلة' : 'Favorited Commands & Tools'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'محفوظة محلياً في متصفحك للوصول إليها بسرعة.' : 'Saved locally in your browser for quick access across sessions.'}
          </p>
        </div>
      </div>

      ${list.length === 0 ? `
        <div class="glass-panel" style="padding: 3rem; text-align: center; color: var(--text-muted); margin-top: 1rem;">
          <h3>${I18n.currentLang === 'ar' ? 'لم تقم بحفظ أي أمر في المفضلة بعد' : 'No Favorites Saved Yet'}</h3>
          <p style="margin-top: 0.5rem; font-size: 0.9rem;">${I18n.currentLang === 'ar' ? 'اضغط على رمز النجمة (★) بجانب أي أمر لإضافته هنا.' : 'Click the star icon (★) on any command or tool card to pin it here.'}</p>
          <a href="#commands" class="btn-primary" style="margin-top: 1rem;">${I18n.t('nav_commands')}</a>
        </div>
      ` : `
        <div class="command-grid" style="margin-top: 1rem;">
          ${list.map(fav => `
            <div class="glass-panel command-card" onclick="window.location.hash='#commands/${fav.id}'">
              <div class="card-top">
                <span class="card-command-name">/${fav.id}</span>
                <span class="badge badge-amber">★ ${I18n.t('btn_favorited')}</span>
              </div>
              <p class="card-desc">${fav.title || '/' + fav.id}</p>
              <div class="card-footer">
                <span style="color: var(--accent-emerald); font-weight:700;">${I18n.t('btn_details')}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `;
  },

  renderHistory(container) {
    const list = Storage.getHistory();
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'سجل الأوامر المنسوخة مؤخراً' : 'Recently Copied Commands'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'تاريخ الأوامر التي قمت بتوليدها ونسخها (محفوظة محلياً 100%).' : 'History of commands generated and copied during your sessions (100% local).'}
          </p>
        </div>
        ${list.length > 0 ? `<button id="clear-history-btn" class="btn-secondary">${I18n.currentLang === 'ar' ? 'مسح السجل' : 'Clear History'}</button>` : ''}
      </div>

      ${list.length === 0 ? `
        <div class="glass-panel" style="padding: 3rem; text-align: center; color: var(--text-muted); margin-top: 1rem;">
          <h3>${I18n.currentLang === 'ar' ? 'لا يوجد سجل أوامر حتى الآن' : 'No Command History Yet'}</h3>
          <p style="margin-top: 0.5rem; font-size: 0.9rem;">${I18n.currentLang === 'ar' ? 'أي أمر تقوم بنسخه سيظهر هنا تلقائياً.' : 'Commands you copy will automatically appear here.'}</p>
        </div>
      ` : `
        <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-top: 1rem;">
          ${list.map(h => `
            <div class="glass-panel" style="padding: 1.1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap:wrap;">
              <div style="flex: 1; min-width: 0;">
                <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.35rem;">
                  <span class="badge badge-cyan">${h.generator}</span>
                  <span style="font-size: 0.78rem; color: var(--text-muted);">${h.timestamp}</span>
                </div>
                <code class="code-block" style="font-size: 0.88rem; color: #38bdf8; word-break: break-all;">${h.command}</code>
              </div>
              <div style="display: flex; gap: 0.4rem;">
                <button class="btn-secondary" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" 
                  onclick="Clipboard.copy('${h.command.replace(/'/g, "\\'")}', '${I18n.t('toast_copied')}', '${h.generator}')">${I18n.t('btn_copy')}</button>
                <button class="btn-icon" style="width: 32px; height: 32px;" onclick="Storage.deleteHistory('${h.id}'); Router.handleRoute();">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `;

    const clearBtn = container.querySelector('#clear-history-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        Storage.clearHistory();
        this.renderHistory(container);
        Toast.show(I18n.currentLang === 'ar' ? 'تم مسح السجل بنجاح' : 'Command history cleared.');
      });
    }
  },

  renderCollections(container) {
    const collections = Storage.getCollections();
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.currentLang === 'ar' ? 'مجموعات الأوامر المخصصة' : 'Custom Command Collections'}</h2>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            ${I18n.currentLang === 'ar' ? 'نظم أوامرك وأنظمة الكوماند بلوك في مجلدات ومجموعات مخصصة.' : 'Organize command blocks systems, loadouts, and server routines into custom folders.'}
          </p>
        </div>
        <button id="new-collection-btn" class="btn-primary">${I18n.t('btn_new_collection')}</button>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.5rem; margin-top: 1rem;">
        ${collections.map(col => `
          <div class="glass-panel" style="padding: 1.5rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem; flex-wrap:wrap; gap:0.5rem;">
              <h3 style="font-size: 1.25rem; color: #ffffff;">${col.name}</h3>
              <div style="display: flex; gap: 0.5rem;">
                <button class="btn-secondary" style="padding: 0.4rem 0.85rem; font-size: 0.82rem;" 
                  onclick="Clipboard.copy(\`${col.commands.join('\\n')}\`, '${I18n.t('toast_copied')}', '${col.name}')">
                  ${I18n.t('btn_copy_all')} (${col.commands.length})
                </button>
                <button class="btn-icon" style="width: 34px; height: 34px;" onclick="Storage.deleteCollection('${col.id}'); Router.handleRoute();">✕</button>
              </div>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">${col.description || 'Custom command list'}</p>
            
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              ${col.commands.map(cmd => `
                <div class="syntax-box" style="padding: 0.55rem 0.85rem;">
                  <code class="code-block" style="font-size: 0.85rem; color: #38bdf8;">${cmd}</code>
                  <button class="copy-btn" onclick="Clipboard.copy('${cmd}', '${I18n.t('toast_copied')}', '${col.name}')">${I18n.t('btn_copy')}</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const newBtn = container.querySelector('#new-collection-btn');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        const name = prompt(I18n.currentLang === 'ar' ? 'أدخل اسم المجموعة:' : 'Enter collection name:');
        if (!name) return;
        const desc = prompt(I18n.currentLang === 'ar' ? 'أدخل وصف المجموعة:' : 'Enter collection description:') || '';
        const cmdsRaw = prompt(I18n.currentLang === 'ar' ? 'أدخل الأوامر مفصولة بفاصلة منقوطة (;):' : 'Enter commands separated by semicolons (;):') || '';
        const cmds = cmdsRaw.split(/[;\n]/).map(c => c.trim()).filter(Boolean);
        
        Storage.saveCollection({
          name,
          description: desc,
          commands: cmds.length > 0 ? cmds : ['/gamerule keepInventory true']
        });
        Toast.show(`${name} ✓`);
        this.renderCollections(container);
      });
    }
  },

  renderAbout(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 2.5rem;">
        <div style="display: flex; align-items: center; gap: 1.25rem; margin-bottom: 1.5rem;">
          <img src="assets/logo.svg" alt="BlockCommand" style="width: 52px; height: 52px;">
          <div>
            <h1 style="font-size: 2.2rem;">${I18n.t('brand_name')}</h1>
            <p style="color: var(--accent-cyan); font-weight: 700; font-size: 1rem;">
              ${I18n.t('brand_tag')}
            </p>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.25rem; font-size: 0.98rem; color: var(--text-secondary); line-height: 1.8;">
          <p>
            ${I18n.currentLang === 'ar' 
              ? '<strong>بلوك كوماند (BLOCKCOMMAND)</strong> هي منصة وموسوعة عربية وإنجليزية متقدمة لمطوري وصناع أوامر ماينكرافت، مبنية بأحدث معايير الويب لتعمل بالكامل في المتصفح وتدعم مكونات ماينكرافت جافا 1.21 Tricky Trials الحديثة.'
              : '<strong>BLOCKCOMMAND</strong> is an open-source, production-grade Minecraft command encyclopedia, visual generator, syntax validator, and developer workbench designed primarily for Minecraft Java Edition 1.21.x.'}
          </p>

          <h3 style="color: #ffffff; margin-top: 0.5rem;">${I18n.currentLang === 'ar' ? 'المبادئ الأساسية' : 'Core Design Principles'}</h3>
          <ul style="padding-inline-start: 1.5rem; display: flex; flex-direction: column; gap: 0.4rem;">
            <li><strong>${I18n.currentLang === 'ar' ? 'دقة 100% بدون أوامر وهمية:' : 'Zero Fake Syntax:'}</strong> ${I18n.currentLang === 'ar' ? 'جميع الأوامر والتراكيب متوافقة مع توثيق جافا الرسمي.' : 'All commands and components strictly match official vanilla specifications.'}</li>
            <li><strong>${I18n.currentLang === 'ar' ? 'دعم مكونات العناصر الحديثة 1.20.5+ / 1.21:' : '1.20.5+ / 1.21 Item Components:'}</strong> ${I18n.currentLang === 'ar' ? 'توليد الأقواس المربعة [custom_name=...,enchantments={...}] الرسمية.' : 'Full support for structured item components syntax.'}</li>
            <li><strong>${I18n.currentLang === 'ar' ? 'ثنائية اللغة (عربي / إنجليزي):' : 'Bilingual Support:'}</strong> ${I18n.currentLang === 'ar' ? 'واجهة مرنة تدعم العربية والإنجليزية مع اتجاه RTL و LTR.' : 'Full Arabic & English support with RTL/LTR layouts.'}</li>
            <li><strong>${I18n.currentLang === 'ar' ? 'حفظ محلي وحماية الخصوصية:' : 'Privacy First:'}</strong> ${I18n.currentLang === 'ar' ? 'تخزين المفضلة والتاريخ داخل متصفحك بنسبة 100% بدون أي سيرفر خارجي.' : '100% client-side execution with local storage.'}</li>
          </ul>
        </div>
      </div>
    `;
  }
};

window.Router = Router;
