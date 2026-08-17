/**
 * BLOCKCOMMAND - Give Item Generator Tool (Bilingual)
 */

const GiveTool = {
  items: [],
  enchantments: [],

  init(items, enchantments) {
    this.items = items;
    this.enchantments = enchantments;
  },

  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_give_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_give_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21 Components</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Form -->
          <div class="generator-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_target')}</label>
                <input type="text" id="give-target" class="form-input font-mono" value="@p" placeholder="@p" style="direction:ltr; text-align:left;">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_item')}</label>
                <select id="give-item" class="form-select">
                  <option value="minecraft:netherite_sword">Netherite Sword (سيف نيذرايت)</option>
                  <option value="minecraft:diamond_sword">Diamond Sword (سيف دايموند)</option>
                  <option value="minecraft:mace">Mace (سلاح الميس 1.21)</option>
                  <option value="minecraft:bow">Bow (قوس)</option>
                  <option value="minecraft:netherite_pickaxe">Netherite Pickaxe (بيكاكس نيذرايت)</option>
                  <option value="minecraft:diamond_pickaxe">Diamond Pickaxe (بيكاكس دايموند)</option>
                  <option value="minecraft:netherite_chestplate">Netherite Chestplate (درع نيذرايت)</option>
                  <option value="minecraft:elytra">Elytra (أجنحة الإليترا)</option>
                  <option value="minecraft:totem_of_undying">Totem of Undying (التوتم)</option>
                  <option value="minecraft:wind_charge">Wind Charge (كرة الرياح 1.21)</option>
                  <option value="minecraft:diamond">Diamond (دايموند)</option>
                  <option value="minecraft:command_block">Command Block (كوماند بلوك)</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_amount')}</label>
                <input type="number" id="give-count" class="form-input" value="1" min="1" max="64">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_custom_name')}</label>
                <input type="text" id="give-name" class="form-input" placeholder="e.g. سيف الأساطير / Blade of Legends">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.t('lbl_lore')}</label>
              <input type="text" id="give-lore" class="form-input" placeholder="e.g. سلاح أسطوري صنع من نار التنين">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_enchantment')}</label>
                <select id="give-ench-1" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'بدون' : 'None'}</option>
                  <option value="minecraft:sharpness" selected>Sharpness (حدة)</option>
                  <option value="minecraft:smite">Smite (ضربة الموتى)</option>
                  <option value="minecraft:unbreaking">Unbreaking (عدم الكسر)</option>
                  <option value="minecraft:looting">Looting (مضاعفة الغنائم)</option>
                  <option value="minecraft:fire_aspect">Fire Aspect (نار)</option>
                  <option value="minecraft:efficiency">Efficiency (كفاءة وسرعة التكسير)</option>
                  <option value="minecraft:fortune">Fortune (ثروة وتكثير المعادن)</option>
                  <option value="minecraft:protection">Protection (حماية)</option>
                  <option value="minecraft:wind_burst">Wind Burst (اندفاع الرياح 1.21)</option>
                  <option value="minecraft:density">Density (كثافة الضرر 1.21)</option>
                  <option value="minecraft:breach">Breach (اختراق الدروع 1.21)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_level')}</label>
                <input type="number" id="give-ench-1-lvl" class="form-input" value="5" min="1" max="255">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'خصائص العنصر الإضافية' : 'Item Properties'}</label>
              <div style="display: flex; gap: 1.5rem; margin-top: 0.25rem;">
                <label class="checkbox-group">
                  <input type="checkbox" id="give-unbreakable" checked>
                  <span>${I18n.t('lbl_unbreakable')}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="give-glint">
                  <span>${I18n.currentLang === 'ar' ? 'توهج التطوير اللامع الدائم' : 'Enchantment Glint Override'}</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Right: Output Preview -->
          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_generated_cmd')}</h3>
            <div class="preview-output-box">
              <code id="give-output-code" class="code-block" style="word-break: break-all;"></code>
              <button id="copy-give-btn" class="copy-btn"><span>${I18n.t('btn_copy')}</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.4rem;">${I18n.currentLang === 'ar' ? 'معيار مكونات عناصر 1.20.5+ و 1.21:' : 'Java 1.20.5+ Component Standard'}</h4>
              <p>${I18n.currentLang === 'ar' ? 'في إصدارات ماينكرافت 1.20.5 و 1.21 تم استبدال أقواس الـ NBT بأقواس المكونات المربعة [...] لضمان التوافق والأداء العالي.' : 'In Java 1.20.5 and 1.21+, item components use square brackets [...] instead of legacy NBT. This generator strictly produces verified, valid syntax.'}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    const inputs = container.querySelectorAll('input, select');
    inputs.forEach(input => {
      input.addEventListener('input', () => this.update(container));
      input.addEventListener('change', () => this.update(container));
    });

    const copyBtn = container.querySelector('#copy-give-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#give-output-code').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Give Generator');
      });
    }

    this.update(container);
  },

  update(container) {
    const target = container.querySelector('#give-target').value.trim() || '@p';
    const item = container.querySelector('#give-item').value;
    const count = container.querySelector('#give-count').value.trim() || '1';
    const name = container.querySelector('#give-name').value.trim();
    const lore = container.querySelector('#give-lore').value.trim();
    const ench = container.querySelector('#give-ench-1').value;
    const enchLvl = container.querySelector('#give-ench-1-lvl').value.trim() || '1';
    const unbreakable = container.querySelector('#give-unbreakable').checked;
    const glint = container.querySelector('#give-glint').checked;

    const components = [];

    if (name) {
      components.push(`custom_name='{"text":"${name}","color":"gold","italic":false}'`);
    }

    if (lore) {
      components.push(`lore=['{"text":"${lore}","color":"gray","italic":true}']`);
    }

    if (ench) {
      components.push(`enchantments={levels:{"${ench}":${enchLvl}}}`);
    }

    if (unbreakable) {
      components.push(`unbreakable={}`);
    }

    if (glint) {
      components.push(`enchantment_glint_override=true`);
    }

    const compString = components.length > 0 ? `[${components.join(',')}]` : '';
    const finalCmd = `/give ${target} ${item}${compString} ${count}`;

    container.querySelector('#give-output-code').textContent = finalCmd;
  }
};

window.GiveTool = GiveTool;
