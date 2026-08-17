/**
 * BLOCKCOMMAND - Target Selector Builder (Bilingual)
 */

const SelectorBuilder = {
  data: null,

  init(selectorsData) {
    this.data = selectorsData;
  },

  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_selector_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_selector_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Builder Controls -->
          <div class="generator-form">
            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'رمز محدد الهدف الأساسي' : 'Base Selector Variable'}</label>
              <select id="sel-base" class="form-select">
                <option value="@p">@p — ${I18n.currentLang === 'ar' ? 'أقرب لاعب (Nearest Player)' : 'Nearest Player'}</option>
                <option value="@a">@a — ${I18n.currentLang === 'ar' ? 'جميع اللاعبين (All Players)' : 'All Players'}</option>
                <option value="@e">@e — ${I18n.currentLang === 'ar' ? 'جميع الكائنات والوحوش (All Entities)' : 'All Entities'}</option>
                <option value="@r">@r — ${I18n.currentLang === 'ar' ? 'لاعب عشوائي (Random Player)' : 'Random Player'}</option>
                <option value="@s">@s — ${I18n.currentLang === 'ar' ? 'المنفذ الحالي للأمر (Executor)' : 'Current Executor'}</option>
                <option value="@n">@n — ${I18n.currentLang === 'ar' ? 'أقرب كائن من أي نوع (Nearest Entity 1.20+)' : 'Nearest Entity (1.20+)'}</option>
              </select>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'نوع الكائن (type=)' : 'Entity Type (type=)'}</label>
                <input type="text" id="sel-type" class="form-input" placeholder="e.g. minecraft:zombie or !player" style="direction:ltr; text-align:left;">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'نطاق المسافة بالبلوكات (distance=)' : 'Distance Range (distance=)'}</label>
                <input type="text" id="sel-distance" class="form-input" placeholder="e.g. ..20, 5..15, 10.." style="direction:ltr; text-align:left;">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'العلامة المخصصة (tag=)' : 'Entity Tag (tag=)'}</label>
                <input type="text" id="sel-tag" class="form-input" placeholder="e.g. vip or !boss" style="direction:ltr; text-align:left;">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'الفريق (team=)' : 'Scoreboard Team (team=)'}</label>
                <input type="text" id="sel-team" class="form-input" placeholder="e.g. Red or !Blue" style="direction:ltr; text-align:left;">
              </div>
            </div>

            <div class="form-row-3">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'الحد الأقصى للعدد (limit=)' : 'Limit Count (limit=)'}</label>
                <input type="number" id="sel-limit" class="form-input" placeholder="e.g. 1" min="1">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'ترتيب الفرز (sort=)' : 'Sort Order (sort=)'}</label>
                <select id="sel-sort" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'الافتراضي' : 'Default'}</option>
                  <option value="nearest">nearest (الأقرب)</option>
                  <option value="furthest">furthest (الأبعد)</option>
                  <option value="random">random (عشوائي)</option>
                  <option value="arbitrary">arbitrary (تلقائي)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'نمط اللعبة (gamemode=)' : 'Gamemode'}</label>
                <select id="sel-gamemode" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'الكل' : 'Any'}</option>
                  <option value="survival">survival</option>
                  <option value="creative">creative</option>
                  <option value="adventure">adventure</option>
                  <option value="spectator">spectator</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'فلتر النقاط (scores={...})' : 'Custom Scores Filter (scores={...})'}</label>
              <input type="text" id="sel-scores" class="form-input" placeholder="e.g. Coins=100..,Kills=5" style="direction:ltr; text-align:left;">
            </div>
          </div>

          <!-- Right: Live Output & Syntax Breakdown -->
          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_generated_cmd')}</h3>
            <div class="preview-output-box">
              <code id="selector-output-code" class="code-block" style="font-size: 1.15rem; color: #34d399;">@p</code>
              <button id="copy-selector-btn" class="copy-btn">
                <span>${I18n.t('btn_copy')}</span>
              </button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.5rem;">${I18n.currentLang === 'ar' ? 'تفسير ومعنى المحدد الناتج:' : 'Selector Explanation:'}</h4>
              <ul id="selector-explanation" style="padding-inline-start: 1.25rem; display: flex; flex-direction: column; gap: 0.35rem;">
                <li>Targets the single closest player to execution point.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindInputs(container);
  },

  bindInputs(container) {
    const inputs = container.querySelectorAll('input, select');
    inputs.forEach(input => {
      input.addEventListener('input', () => this.update(container));
      input.addEventListener('change', () => this.update(container));
    });

    const copyBtn = container.querySelector('#copy-selector-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#selector-output-code').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Selector Builder');
      });
    }

    this.update(container);
  },

  update(container) {
    const base = container.querySelector('#sel-base').value;
    const type = container.querySelector('#sel-type').value.trim();
    const distance = container.querySelector('#sel-distance').value.trim();
    const tag = container.querySelector('#sel-tag').value.trim();
    const team = container.querySelector('#sel-team').value.trim();
    const limit = container.querySelector('#sel-limit').value.trim();
    const sort = container.querySelector('#sel-sort').value;
    const gamemode = container.querySelector('#sel-gamemode').value;
    const scores = container.querySelector('#sel-scores').value.trim();

    const args = [];
    const explanations = [];

    if (type) {
      args.push(`type=${type}`);
      explanations.push(I18n.currentLang === 'ar' ? `فلترة حسب نوع الكائن <code>${type}</code>` : `Filters for entity type <code>${type}</code>`);
    }
    if (distance) {
      args.push(`distance=${distance}`);
      explanations.push(I18n.currentLang === 'ar' ? `ضمن نطاق المسافة <code>${distance}</code> بلوك` : `Within distance range <code>${distance}</code> blocks`);
    }
    if (tag) {
      args.push(`tag=${tag}`);
      explanations.push(I18n.currentLang === 'ar' ? `يجب أن يملك العلامة <code>${tag}</code>` : `Must have tag <code>${tag}</code>`);
    }
    if (team) {
      args.push(`team=${team}`);
      explanations.push(I18n.currentLang === 'ar' ? `عضو في فريق <code>${team}</code>` : `Member of team <code>${team}</code>`);
    }
    if (limit) {
      args.push(`limit=${limit}`);
      explanations.push(I18n.currentLang === 'ar' ? `تحديد العدد بحد أقصى <code>${limit}</code> كائن` : `Limit output to max <code>${limit}</code> target(s)`);
    }
    if (sort) {
      args.push(`sort=${sort}`);
      explanations.push(I18n.currentLang === 'ar' ? `الترتيب بالأولوية <code>${sort}</code>` : `Sorted by <code>${sort}</code> priority`);
    }
    if (gamemode) {
      args.push(`gamemode=${gamemode}`);
      explanations.push(I18n.currentLang === 'ar' ? `في نمط اللعبة <code>${gamemode}</code>` : `Currently in <code>${gamemode}</code> mode`);
    }
    if (scores) {
      args.push(`scores={${scores}}`);
      explanations.push(I18n.currentLang === 'ar' ? `مطابقة السكوربورد: <code>{${scores}}</code>` : `Scoreboard match: <code>{${scores}}</code>`);
    }

    const finalSelector = args.length > 0 ? `${base}[${args.join(',')}]` : base;
    container.querySelector('#selector-output-code').textContent = finalSelector;

    const explList = container.querySelector('#selector-explanation');
    if (explanations.length === 0) {
      explList.innerHTML = `<li>${I18n.currentLang === 'ar' ? 'محدد أساسي بدون شروط إضافية.' : 'Base selector with no additional argument filters.'}</li>`;
    } else {
      explList.innerHTML = explanations.map(e => `<li>${e}</li>`).join('');
    }
  }
};

window.SelectorBuilder = SelectorBuilder;
