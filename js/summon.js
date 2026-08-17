/**
 * BLOCKCOMMAND - Summon Entity Builder (Bilingual)
 */

const SummonBuilder = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_summon_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_summon_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Controls -->
          <div class="generator-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'نوع الكائن / الوحش' : 'Entity Type'}</label>
                <select id="sum-entity" class="form-select">
                  <option value="minecraft:zombie">Zombie (زومبي)</option>
                  <option value="minecraft:skeleton">Skeleton (هيكل عظمي)</option>
                  <option value="minecraft:creeper">Creeper (كريبر)</option>
                  <option value="minecraft:breeze">Breeze (وحش البريز 1.21)</option>
                  <option value="minecraft:bogged">Bogged (بوغد 1.21)</option>
                  <option value="minecraft:warden">Warden (الوارردن)</option>
                  <option value="minecraft:iron_golem">Iron Golem (رجل الحديد)</option>
                  <option value="minecraft:villager">Villager (قروي)</option>
                  <option value="minecraft:armor_stand">Armor Stand (حامل الدروع)</option>
                  <option value="minecraft:text_display">Text Display (نص ثلاثي الأبعاد)</option>
                  <option value="minecraft:block_display">Block Display (بلوك ثلاثي الأبعاد)</option>
                  <option value="minecraft:lightning_bolt">Lightning Bolt (صاعقة برق)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_coords')}</label>
                <input type="text" id="sum-pos" class="form-input" value="~ ~ ~" placeholder="~ ~ ~" style="direction:ltr; text-align:left;">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_custom_name')}</label>
                <input type="text" id="sum-name" class="form-input" placeholder="e.g. Dungeon Boss">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_color')}</label>
                <select id="sum-name-color" class="form-select">
                  <option value="white">${I18n.currentLang === 'ar' ? 'أبيض (White)' : 'White'}</option>
                  <option value="red">${I18n.currentLang === 'ar' ? 'أحمر (Red)' : 'Red'}</option>
                  <option value="gold" selected>${I18n.currentLang === 'ar' ? 'ذهبي (Gold)' : 'Gold'}</option>
                  <option value="yellow">${I18n.currentLang === 'ar' ? 'أصفر (Yellow)' : 'Yellow'}</option>
                  <option value="green">${I18n.currentLang === 'ar' ? 'أخضر (Green)' : 'Green'}</option>
                  <option value="aqua">${I18n.currentLang === 'ar' ? 'سماوي (Aqua)' : 'Aqua'}</option>
                  <option value="light_purple">${I18n.currentLang === 'ar' ? 'بنفسجي (Purple)' : 'Purple'}</option>
                  <option value="dark_red">${I18n.currentLang === 'ar' ? 'أحمر داكن (Dark Red)' : 'Dark Red'}</option>
                </select>
              </div>
            </div>

            <div class="form-row-3">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_health')}</label>
                <input type="number" id="sum-health" class="form-input" placeholder="e.g. 100" min="1">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_weapon')}</label>
                <select id="sum-weapon" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'بدون' : 'None'}</option>
                  <option value="minecraft:netherite_sword">Netherite Sword</option>
                  <option value="minecraft:diamond_sword">Diamond Sword</option>
                  <option value="minecraft:mace">Mace (1.21)</option>
                  <option value="minecraft:bow">Bow</option>
                  <option value="minecraft:trident">Trident</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_armor')}</label>
                <select id="sum-armor" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'بدون' : 'None'}</option>
                  <option value="netherite">Full Netherite (نيذرايت)</option>
                  <option value="diamond">Full Diamond (دايموند)</option>
                  <option value="iron">Full Iron (حديد)</option>
                  <option value="leather">Full Leather (جلد)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'خواص وسلوك الذكاء الاصطناعي (AI Flags)' : 'Behavior & AI Flags'}</label>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-top: 0.25rem;">
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-noai">
                  <span>${I18n.t('lbl_no_ai')}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-silent">
                  <span>${I18n.t('lbl_silent')}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-glowing">
                  <span>${I18n.t('lbl_glowing')}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-invulnerable">
                  <span>${I18n.t('lbl_invulnerable')}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-nogravity">
                  <span>${I18n.currentLang === 'ar' ? 'بدون جاذبية (No Gravity)' : 'No Gravity'}</span>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="sum-persist">
                  <span>${I18n.currentLang === 'ar' ? 'منع الاختفاء (No Despawn)' : 'PersistenceRequired'}</span>
                </label>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'العلامات المخصصة (Tags - مفصولة بفاصلة)' : 'Custom Tags (comma separated)'}</label>
              <input type="text" id="sum-tags" class="form-input" placeholder="e.g. boss_mob, dungeon_1" style="direction:ltr; text-align:left;">
            </div>
          </div>

          <!-- Right: Output Preview -->
          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_generated_cmd')}</h3>
            <div class="preview-output-box">
              <code id="summon-output-code" class="code-block" style="word-break: break-all;">/summon minecraft:zombie ~ ~ ~</code>
              <button id="copy-summon-btn" class="copy-btn">
                <span>${I18n.t('btn_copy')}</span>
              </button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.5rem;">${I18n.currentLang === 'ar' ? 'نصائح استدعاء الزعماء:' : 'Syntax Tips:'}</h4>
              <p>${I18n.currentLang === 'ar' ? 'عند زيادة نقاط القلوب Health، يقوم المولد تلقائياً بتهيئة خاصية generic.max_health لمنع تقييد القلوب على 20 قلب افتراضي.' : 'In Java Edition, /summon accepts NBT compound tags directly. For high HP boss mobs, generic.max_health is automatically configured to match the requested HP.'}</p>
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

    const copyBtn = container.querySelector('#copy-summon-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#summon-output-code').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Summon Builder');
      });
    }

    this.update(container);
  },

  update(container) {
    const entity = container.querySelector('#sum-entity').value;
    const pos = container.querySelector('#sum-pos').value.trim() || '~ ~ ~';
    const name = container.querySelector('#sum-name').value.trim();
    const nameColor = container.querySelector('#sum-name-color').value;
    const health = container.querySelector('#sum-health').value.trim();
    const weapon = container.querySelector('#sum-weapon').value;
    const armorTier = container.querySelector('#sum-armor').value;
    const noAI = container.querySelector('#sum-noai').checked;
    const silent = container.querySelector('#sum-silent').checked;
    const glowing = container.querySelector('#sum-glowing').checked;
    const invulnerable = container.querySelector('#sum-invulnerable').checked;
    const noGravity = container.querySelector('#sum-nogravity').checked;
    const persist = container.querySelector('#sum-persist').checked;
    const tags = container.querySelector('#sum-tags').value.trim();

    const nbtParts = [];

    if (name) {
      nbtParts.push(`CustomName:'{"text":"${name}","color":"${nameColor}","bold":true}'`);
      nbtParts.push(`CustomNameVisible:1b`);
    }

    if (health) {
      const hp = parseFloat(health);
      nbtParts.push(`Health:${hp}f`);
      nbtParts.push(`Attributes:[{Name:"generic.max_health",Base:${hp}f}]`);
    }

    if (weapon) {
      nbtParts.push(`HandItems:[{id:"${weapon}",count:1},{}]`);
    }

    if (armorTier) {
      nbtParts.push(`ArmorItems:[{id:"minecraft:${armorTier}_boots",count:1},{id:"minecraft:${armorTier}_leggings",count:1},{id:"minecraft:${armorTier}_chestplate",count:1},{id:"minecraft:${armorTier}_helmet",count:1}]`);
    }

    if (noAI) nbtParts.push(`NoAI:1b`);
    if (silent) nbtParts.push(`Silent:1b`);
    if (glowing) nbtParts.push(`Glowing:1b`);
    if (invulnerable) nbtParts.push(`Invulnerable:1b`);
    if (noGravity) nbtParts.push(`NoGravity:1b`);
    if (persist) nbtParts.push(`PersistenceRequired:1b`);

    if (tags) {
      const tagList = tags.split(',').map(t => `"${t.trim()}"`).filter(t => t !== '""').join(',');
      if (tagList) nbtParts.push(`Tags:[${tagList}]`);
    }

    const nbtString = nbtParts.length > 0 ? ` {${nbtParts.join(',')}}` : '';
    const finalCommand = `/summon ${entity} ${pos}${nbtString}`;

    container.querySelector('#summon-output-code').textContent = finalCommand;
  }
};

window.SummonBuilder = SummonBuilder;
