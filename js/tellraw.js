/**
 * BLOCKCOMMAND - Tellraw & JSON Text Component Builder (Bilingual)
 */

const TellrawBuilder = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_tellraw_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_tellraw_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Controls -->
          <div class="generator-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_target')}</label>
                <input type="text" id="tr-target" class="form-input font-mono" value="@a" placeholder="@a" style="direction:ltr; text-align:left;">
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.t('lbl_color')}</label>
                <select id="tr-color" class="form-select">
                  <option value="white">White (أبيض)</option>
                  <option value="gold" selected>Gold (ذهبي)</option>
                  <option value="yellow">Yellow (أصفر)</option>
                  <option value="green">Green (أخضر)</option>
                  <option value="aqua">Aqua (سماوي)</option>
                  <option value="blue">Blue (أزرق)</option>
                  <option value="light_purple">Light Purple (بنفسجي)</option>
                  <option value="red">Red (أحمر)</option>
                  <option value="gray">Gray (رمادي)</option>
                  <option value="dark_gray">Dark Gray (رمادي داكن)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'نص الرسالة' : 'Message Content'}</label>
              <textarea id="tr-text" class="form-textarea" rows="2" placeholder="Enter text...">[اضغط هنا للنقل الفوري / CLICK TO WARP]</textarea>
            </div>

            <div class="form-group">
              <label class="form-label">${I18n.currentLang === 'ar' ? 'تنسيقات الخط' : 'Text Styles'}</label>
              <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <label class="checkbox-group">
                  <input type="checkbox" id="tr-bold" checked>
                  <strong>${I18n.currentLang === 'ar' ? 'عريض (Bold)' : 'Bold'}</strong>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="tr-italic">
                  <em>${I18n.currentLang === 'ar' ? 'مائل (Italic)' : 'Italic'}</em>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="tr-underlined">
                  <u>${I18n.currentLang === 'ar' ? 'مسطر (Underlined)' : 'Underlined'}</u>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="tr-strikethrough">
                  <s>${I18n.currentLang === 'ar' ? 'مشطوب (Strike)' : 'Strikethrough'}</s>
                </label>
                <label class="checkbox-group">
                  <input type="checkbox" id="tr-obfuscated">
                  <span>${I18n.currentLang === 'ar' ? 'مشفر (Obfuscated)' : 'Obfuscated'}</span>
                </label>
              </div>
            </div>

            <!-- Click Event -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'إجراء عند الضغط (Click Action)' : 'Click Action'}</label>
                <select id="tr-click-action" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'بدون' : 'None'}</option>
                  <option value="run_command" selected>Run Command (تنفيذ أمر)</option>
                  <option value="suggest_command">Suggest Command (لصق بالشات)</option>
                  <option value="open_url">Open URL (فتح رابط موقع)</option>
                  <option value="copy_to_clipboard">Copy to Clipboard (نسخ للحافظة)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'قيمة إجراء الضغط' : 'Click Action Value'}</label>
                <input type="text" id="tr-click-val" class="form-input font-mono" value="/tp @s 0 64 0" placeholder="e.g. /tp @s 0 64 0" style="direction:ltr; text-align:left;">
              </div>
            </div>

            <!-- Hover Event -->
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'إجراء عند التمرير (Hover Tooltip)' : 'Hover Action'}</label>
                <select id="tr-hover-action" class="form-select">
                  <option value="">${I18n.currentLang === 'ar' ? 'بدون' : 'None'}</option>
                  <option value="show_text" selected>Show Tooltip Text (إظهار تلميح نصي)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${I18n.currentLang === 'ar' ? 'نص التلميح' : 'Hover Tooltip Content'}</label>
                <input type="text" id="tr-hover-val" class="form-input" value="Click to teleport to spawn!">
              </div>
            </div>
          </div>

          <!-- Right: Live Preview -->
          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_chat_preview')}</h3>
            
            <div class="chat-preview-box">
              <span id="tr-chat-rendered"></span>
            </div>

            <div style="margin-top: 1rem;">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.4rem; color: var(--text-secondary);">${I18n.t('lbl_generated_cmd')}</h4>
              <div class="preview-output-box" style="min-height: 80px;">
                <code id="tr-cmd-output" class="code-block" style="font-size: 0.85rem;"></code>
                <button id="copy-tr-cmd-btn" class="copy-btn"><span>${I18n.t('btn_copy')}</span></button>
              </div>
            </div>

            <div style="margin-top: 1rem;">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.4rem; color: var(--text-secondary);">${I18n.currentLang === 'ar' ? 'مكون الـ JSON الخام' : 'Raw JSON Text Component'}</h4>
              <div class="preview-output-box" style="min-height: 80px;">
                <code id="tr-json-output" class="code-block" style="font-size: 0.85rem;"></code>
                <button id="copy-tr-json-btn" class="copy-btn"><span>${I18n.t('btn_copy_json')}</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindInputs(container);
  },

  bindInputs(container) {
    const inputs = container.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => this.update(container));
      input.addEventListener('change', () => this.update(container));
    });

    const copyCmdBtn = container.querySelector('#copy-tr-cmd-btn');
    if (copyCmdBtn) {
      copyCmdBtn.addEventListener('click', () => {
        const code = container.querySelector('#tr-cmd-output').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Tellraw Builder');
      });
    }

    const copyJsonBtn = container.querySelector('#copy-tr-json-btn');
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener('click', () => {
        const code = container.querySelector('#tr-json-output').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Tellraw Builder');
      });
    }

    this.update(container);
  },

  update(container) {
    const target = container.querySelector('#tr-target').value.trim() || '@a';
    const text = container.querySelector('#tr-text').value;
    const color = container.querySelector('#tr-color').value;
    const bold = container.querySelector('#tr-bold').checked;
    const italic = container.querySelector('#tr-italic').checked;
    const underlined = container.querySelector('#tr-underlined').checked;
    const strikethrough = container.querySelector('#tr-strikethrough').checked;
    const obfuscated = container.querySelector('#tr-obfuscated').checked;
    const clickAction = container.querySelector('#tr-click-action').value;
    const clickVal = container.querySelector('#tr-click-val').value.trim();
    const hoverAction = container.querySelector('#tr-hover-action').value;
    const hoverVal = container.querySelector('#tr-hover-val').value.trim();

    const jsonComp = {
      text: text,
      color: color
    };

    if (bold) jsonComp.bold = true;
    if (italic) jsonComp.italic = true;
    if (underlined) jsonComp.underlined = true;
    if (strikethrough) jsonComp.strikethrough = true;
    if (obfuscated) jsonComp.obfuscated = true;

    if (clickAction && clickVal) {
      jsonComp.clickEvent = {
        action: clickAction,
        value: clickVal
      };
    }

    if (hoverAction === 'show_text' && hoverVal) {
      jsonComp.hoverEvent = {
        action: 'show_text',
        contents: { text: hoverVal }
      };
    }

    const jsonString = JSON.stringify(jsonComp);
    const tellrawCmd = `/tellraw ${target} ${jsonString}`;

    container.querySelector('#tr-cmd-output').textContent = tellrawCmd;
    container.querySelector('#tr-json-output').textContent = JSON.stringify(jsonComp, null, 2);

    const renderedSpan = container.querySelector('#tr-chat-rendered');
    const colorMap = {
      white: '#ffffff',
      gold: '#ffaa00',
      yellow: '#ffff55',
      green: '#55ff55',
      aqua: '#55ffff',
      blue: '#5555ff',
      light_purple: '#ff55ff',
      red: '#ff5555',
      gray: '#aaaaaa',
      dark_gray: '#555555'
    };

    renderedSpan.textContent = text || '<empty>';
    renderedSpan.style.color = colorMap[color] || '#ffffff';
    renderedSpan.style.fontWeight = bold ? 'bold' : 'normal';
    renderedSpan.style.fontStyle = italic ? 'italic' : 'normal';
    renderedSpan.style.textDecoration = [
      underlined ? 'underline' : '',
      strikethrough ? 'line-through' : ''
    ].filter(Boolean).join(' ') || 'none';

    if (hoverVal) {
      renderedSpan.title = `[Tooltip]: ${hoverVal}`;
      renderedSpan.style.cursor = 'pointer';
    } else {
      renderedSpan.title = '';
    }
  }
};

window.TellrawBuilder = TellrawBuilder;
