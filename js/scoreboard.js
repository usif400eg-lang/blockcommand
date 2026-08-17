/**
 * BLOCKCOMMAND - Scoreboard System Builder (Bilingual)
 */

const ScoreboardBuilder = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_scoreboard_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_scoreboard_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Mode and Form -->
          <div class="generator-form">
            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'نوع ونمط عملية السكوربورد' : 'Scoreboard Operation Mode'}</label>
              <select id="sb-mode" class="form-select">
                <option value="quick_setup">${I18n.currentLang === 'ar' ? 'إعداد نظام متكامل (سكربت متعدد الأوامر)' : 'Complete System Setup (Multi-line script)'}</option>
                <option value="obj_add">${I18n.currentLang === 'ar' ? 'إضافة هدف جديد (Add Objective)' : 'Add Objective'}</option>
                <option value="obj_display">${I18n.currentLang === 'ar' ? 'تحديد مكان العرض (Set Display Slot)' : 'Set Display Slot'}</option>
                <option value="players_add">${I18n.currentLang === 'ar' ? 'إضافة / تعيين نقاط للاعب (Player Score)' : 'Add/Set Player Score'}</option>
                <option value="players_operation">${I18n.currentLang === 'ar' ? 'العمليات الحسابية (=, +, -, *, /, %)' : 'Math Operation (=, +, -, *, /, %)'}</option>
                <option value="team_setup">${I18n.currentLang === 'ar' ? 'إعداد الفرق والضرب الودي (Teams)' : 'Team Setup (Color & Friendly Fire)'}</option>
              </select>
            </div>

            <!-- Dynamic Form Area -->
            <div id="sb-dynamic-fields"></div>
          </div>

          <!-- Right: Output Preview -->
          <div class="live-preview-panel glass-panel">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_generated_cmd')}</h3>
              <span id="sb-cmd-count-badge" class="badge badge-emerald">1 Command</span>
            </div>

            <div class="preview-output-box" style="min-height: 150px;">
              <pre id="scoreboard-output-code" class="code-block" style="white-space: pre-wrap; word-break: break-all;"></pre>
              <button id="copy-scoreboard-btn" class="copy-btn">
                <span>${I18n.currentLang === 'ar' ? 'نسخ السكربت بالكامل' : 'Copy Sequence'}</span>
              </button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.5rem;">${I18n.currentLang === 'ar' ? 'نصيحة السكوربورد:' : 'Scoreboard Tip:'}</h4>
              <p id="sb-tip-text">${I18n.currentLang === 'ar' ? 'يمكن نسخ الأوامر المتعددة ولصقها مباشرة في ملف .mcfunction داخل الداتاباك أو تنفيذها في كوماند بلوك متسلسل Chain.' : 'Multi-line scripts can be pasted directly into a .mcfunction file or executed in sequential command blocks.'}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    const modeSelect = container.querySelector('#sb-mode');
    modeSelect.addEventListener('change', () => {
      this.renderModeFields(container, modeSelect.value);
      this.update(container);
    });

    this.renderModeFields(container, modeSelect.value);
    this.update(container);

    const copyBtn = container.querySelector('#copy-scoreboard-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#scoreboard-output-code').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Scoreboard Builder');
      });
    }
  },

  renderModeFields(container, mode) {
    const fields = container.querySelector('#sb-dynamic-fields');
    if (mode === 'quick_setup') {
      fields.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'معرف الهدف (Objective ID)' : 'Objective ID'}</label>
            <input type="text" id="sb-obj-id" class="form-input font-mono" value="Kills" style="direction:ltr; text-align:left;">
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'معيار الحساب (Criteria)' : 'Criteria'}</label>
            <select id="sb-obj-criteria" class="form-select">
              <option value="dummy">dummy (${I18n.currentLang === 'ar' ? 'يدوي' : 'Manual'})</option>
              <option value="playerKillCount" selected>playerKillCount (${I18n.currentLang === 'ar' ? 'قتلات اللاعبين تلقائي' : 'Auto'})</option>
              <option value="deathCount">deathCount (${I18n.currentLang === 'ar' ? 'عدد الوفيات تلقائي' : 'Auto'})</option>
              <option value="totalKillCount">totalKillCount (${I18n.currentLang === 'ar' ? 'الوحوش واللاعبين' : 'Total Mobs & Players'})</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'عنوان اللوحة الظاهر' : 'Display Title'}</label>
            <input type="text" id="sb-obj-title" class="form-input" value='"⚔ Kills"'>
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'مكان الظهور (Display Slot)' : 'Display Slot'}</label>
            <select id="sb-obj-slot" class="form-select">
              <option value="sidebar" selected>sidebar (${I18n.currentLang === 'ar' ? 'اللوحة الجانبية' : 'Sidebar HUD'})</option>
              <option value="belowName">belowName (${I18n.currentLang === 'ar' ? 'تحت اسم اللاعب' : 'Under player name'})</option>
              <option value="list">list (${I18n.currentLang === 'ar' ? 'قائمة Tab' : 'Tab list'})</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">${I18n.currentLang === 'ar' ? 'القيمة الابتدائية لجميع اللاعبين' : 'Initial Default Score for All Players'}</label>
          <input type="number" id="sb-init-score" class="form-input" value="0">
        </div>
      `;
    } else if (mode === 'players_operation') {
      fields.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'الهدف المستقبل' : 'Target Entity/Player'}</label>
            <input type="text" id="sb-op-target" class="form-input" value="@p" style="direction:ltr; text-align:left;">
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'اسم هدف المستقبل' : 'Target Objective'}</label>
            <input type="text" id="sb-op-target-obj" class="form-input" value="Coins" style="direction:ltr; text-align:left;">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">${I18n.currentLang === 'ar' ? 'نوع العملية الحسابية' : 'Operation'}</label>
          <select id="sb-op-type" class="form-select">
            <option value="=">= (نسخ وتعيين / Assign)</option>
            <option value="+=">+= (جمع / Addition)</option>
            <option value="-=">-= (طرح / Subtraction)</option>
            <option value="*=">*= (ضرب / Multiplication)</option>
            <option value="/=">/= (قسمة / Division)</option>
            <option value="%=">%= (باقي القسمة / Modulo)</option>
            <option value="><">>< (تبديل القيم / Swap)</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'اللاعب / المتغير المصدر' : 'Source Entity'}</label>
            <input type="text" id="sb-op-source" class="form-input font-mono" value="#GLOBAL" style="direction:ltr; text-align:left;">
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'اسم هدف المصدر' : 'Source Objective'}</label>
            <input type="text" id="sb-op-source-obj" class="form-input font-mono" value="Multiplier" style="direction:ltr; text-align:left;">
          </div>
        </div>
      `;
    } else if (mode === 'team_setup') {
      fields.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'معرف الفريق' : 'Team ID'}</label>
            <input type="text" id="sb-team-id" class="form-input font-mono" value="Red" style="direction:ltr; text-align:left;">
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'اسم العرض' : 'Display Name'}</label>
            <input type="text" id="sb-team-name" class="form-input" value='"Red Team"'>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.t('lbl_color')}</label>
            <select id="sb-team-color" class="form-select">
              <option value="red" selected>Red (أحمر)</option>
              <option value="blue">Blue (أزرق)</option>
              <option value="green">Green (أخضر)</option>
              <option value="yellow">Yellow (أصفر)</option>
              <option value="gold">Gold (ذهبي)</option>
              <option value="aqua">Aqua (سماوي)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'الضرب الودي بين أعضاء الفريق' : 'Friendly Fire'}</label>
            <select id="sb-team-ff" class="form-select">
              <option value="false" selected>${I18n.currentLang === 'ar' ? 'معطل (حماية الفريق)' : 'Disabled'}</option>
              <option value="true">${I18n.currentLang === 'ar' ? 'مفعل (ضرر متبادل)' : 'Enabled'}</option>
            </select>
          </div>
        </div>
      `;
    } else {
      fields.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${I18n.t('lbl_target')}</label>
            <input type="text" id="sb-gen-target" class="form-input" value="@a" style="direction:ltr; text-align:left;">
          </div>
          <div class="form-group">
            <label class="form-label">${I18n.currentLang === 'ar' ? 'اسم الهدف' : 'Objective Name'}</label>
            <input type="text" id="sb-gen-obj" class="form-input" value="Coins" style="direction:ltr; text-align:left;">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">${I18n.currentLang === 'ar' ? 'القيمة الرقمية' : 'Score Value'}</label>
          <input type="number" id="sb-gen-val" class="form-input" value="10">
        </div>
      `;
    }

    fields.querySelectorAll('input, select').forEach(el => {
      el.addEventListener('input', () => this.update(container));
      el.addEventListener('change', () => this.update(container));
    });
  },

  update(container) {
    const mode = container.querySelector('#sb-mode').value;
    const output = container.querySelector('#scoreboard-output-code');
    const badge = container.querySelector('#sb-cmd-count-badge');
    const commands = [];

    if (mode === 'quick_setup') {
      const obj = container.querySelector('#sb-obj-id').value.trim() || 'Kills';
      const criteria = container.querySelector('#sb-obj-criteria').value;
      const title = container.querySelector('#sb-obj-title').value.trim() || `"${obj}"`;
      const slot = container.querySelector('#sb-obj-slot').value;
      const initScore = container.querySelector('#sb-init-score').value.trim();

      commands.push(`/scoreboard objectives add ${obj} ${criteria} ${title}`);
      commands.push(`/scoreboard objectives setdisplay ${slot} ${obj}`);
      if (initScore !== '') {
        commands.push(`/scoreboard players set @a ${obj} ${initScore}`);
      }
    } else if (mode === 'players_operation') {
      const target = container.querySelector('#sb-op-target').value.trim() || '@p';
      const targetObj = container.querySelector('#sb-op-target-obj').value.trim() || 'Coins';
      const op = container.querySelector('#sb-op-type').value;
      const source = container.querySelector('#sb-op-source').value.trim() || '#GLOBAL';
      const sourceObj = container.querySelector('#sb-op-source-obj').value.trim() || 'Multiplier';

      commands.push(`/scoreboard players operation ${target} ${targetObj} ${op} ${source} ${sourceObj}`);
    } else if (mode === 'team_setup') {
      const teamId = container.querySelector('#sb-team-id').value.trim() || 'Red';
      const teamName = container.querySelector('#sb-team-name').value.trim() || `"${teamId}"`;
      const color = container.querySelector('#sb-team-color').value;
      const ff = container.querySelector('#sb-team-ff').value;

      commands.push(`/team add ${teamId} ${teamName}`);
      commands.push(`/team modify ${teamId} color ${color}`);
      commands.push(`/team modify ${teamId} friendlyFire ${ff}`);
      commands.push(`/team join ${teamId} @p`);
    } else {
      const target = container.querySelector('#sb-gen-target').value.trim() || '@a';
      const obj = container.querySelector('#sb-gen-obj').value.trim() || 'Coins';
      const val = container.querySelector('#sb-gen-val').value.trim() || '0';
      commands.push(`/scoreboard players add ${target} ${obj} ${val}`);
    }

    badge.textContent = `${commands.length} ${I18n.currentLang === 'ar' ? 'أوامر' : 'Commands'}`;
    output.textContent = commands.join('\n');
  }
};

window.ScoreboardBuilder = ScoreboardBuilder;
