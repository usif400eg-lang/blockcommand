/**
 * BLOCKCOMMAND - Execute Chain Builder Tool (Bilingual)
 */

const ExecuteTool = {
  nodes: [
    { type: 'as', value: '@a' },
    { type: 'at', value: '@s' },
    { type: 'if_block', value: '~ ~-1 ~ minecraft:diamond_block' },
    { type: 'run', value: 'effect give @s speed 5 1 true' }
  ],

  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>${I18n.t('tool_execute_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              ${I18n.t('tool_execute_desc')}
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <!-- Left: Flow Nodes -->
          <div class="generator-form">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
              <label class="form-label" style="margin:0;">${I18n.currentLang === 'ar' ? 'سلسلة خطوات شروط التنفيذ' : 'Execution Chain Steps'}</label>
              <div style="display: flex; gap: 0.4rem;">
                <button id="add-clause-btn" class="btn-secondary" style="padding: 0.4rem 0.85rem; font-size: 0.85rem;">
                  ${I18n.t('btn_add_step')}
                </button>
                <button id="reset-chain-btn" class="btn-secondary" style="padding: 0.4rem 0.85rem; font-size: 0.85rem;">
                  ${I18n.t('btn_reset')}
                </button>
              </div>
            </div>

            <div id="execute-nodes-list" class="execute-chain-flow"></div>
          </div>

          <!-- Right: Output Preview & Diagram Visualizer -->
          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1.05rem; color: var(--accent-cyan);">${I18n.t('lbl_generated_cmd')}</h3>
            <div class="preview-output-box">
              <code id="exec-output-code" class="code-block" style="word-break: break-all;"></code>
              <button id="copy-exec-btn" class="copy-btn"><span>${I18n.t('btn_copy')}</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.92rem; margin-bottom: 0.4rem;">${I18n.currentLang === 'ar' ? 'مخطط تدفق سياق الأمر (Context Flow):' : 'Context Flow Explanation:'}</h4>
              <div id="exec-flow-explanation" style="background: rgba(0,0,0,0.3); border-radius: var(--radius-md); padding: 0.9rem; display: flex; flex-direction: column; gap: 0.45rem;">
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    this.renderNodes(container);
    this.update(container);

    const addBtn = container.querySelector('#add-clause-btn');
    addBtn.addEventListener('click', () => {
      this.nodes.splice(this.nodes.length - 1, 0, { type: 'positioned', value: '~ ~1 ~' });
      this.renderNodes(container);
      this.update(container);
    });

    const resetBtn = container.querySelector('#reset-chain-btn');
    resetBtn.addEventListener('click', () => {
      this.nodes = [
        { type: 'as', value: '@a' },
        { type: 'at', value: '@s' },
        { type: 'if_block', value: '~ ~-1 ~ minecraft:diamond_block' },
        { type: 'run', value: 'effect give @s speed 5 1 true' }
      ];
      this.renderNodes(container);
      this.update(container);
    });

    const copyBtn = container.querySelector('#copy-exec-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#exec-output-code').textContent;
        Clipboard.copy(code, I18n.t('toast_copied'), 'Execute Builder');
      });
    }
  },

  renderNodes(container) {
    const list = container.querySelector('#execute-nodes-list');
    list.innerHTML = this.nodes.map((node, i) => `
      <div class="execute-node" data-index="${i}">
        <div style="display: flex; align-items: center; gap: 0.75rem; flex: 1;">
          <span class="badge ${node.type === 'run' ? 'badge-amber' : 'badge-cyan'}" style="min-width: 70px; justify-content: center; direction:ltr;">
            ${node.type.toUpperCase().replace('_', ' ')}
          </span>
          <input type="text" class="form-input node-val-input font-mono" value="${node.value}" style="flex: 1; direction:ltr; text-align:left;" placeholder="Clause arguments">
        </div>
        ${node.type !== 'run' ? `
          <button class="btn-icon delete-node-btn" style="width: 30px; height: 30px;" title="${I18n.currentLang === 'ar' ? 'حذف الخطوة' : 'Remove step'}">✕</button>
        ` : ''}
      </div>
      ${i < this.nodes.length - 1 ? '<div class="execute-node-connector">↓</div>' : ''}
    `).join('');

    list.querySelectorAll('.node-val-input').forEach((input, i) => {
      input.addEventListener('input', (e) => {
        this.nodes[i].value = e.target.value;
        this.update(container);
      });
    });

    list.querySelectorAll('.delete-node-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const nodeEl = e.target.closest('.execute-node');
        const idx = parseInt(nodeEl.getAttribute('data-index'), 10);
        this.nodes.splice(idx, 1);
        this.renderNodes(container);
        this.update(container);
      });
    });
  },

  update(container) {
    const parts = ['/execute'];
    const explList = [];

    this.nodes.forEach(node => {
      const type = node.type;
      const val = node.value.trim();

      if (type === 'as') {
        parts.push(`as ${val}`);
        explList.push(I18n.currentLang === 'ar' ? `1. تغيير الكائن المنفذ (<code>@s</code>) إلى <code>${val}</code>` : `1. Change executor entity (<code>@s</code>) to <code>${val}</code>`);
      } else if (type === 'at') {
        parts.push(`at ${val}`);
        explList.push(I18n.currentLang === 'ar' ? `2. تغيير إحداثيات الموقع والعالم إلى <code>${val}</code>` : `2. Change origin position & dimension to <code>${val}</code>`);
      } else if (type === 'positioned') {
        parts.push(`positioned ${val}`);
        explList.push(I18n.currentLang === 'ar' ? `3. نقل نقطة الإحداثيات إلى <code>${val}</code>` : `3. Move coordinates to <code>${val}</code>`);
      } else if (type === 'if_block') {
        parts.push(`if block ${val}`);
        explList.push(I18n.currentLang === 'ar' ? `4. فحص شرط وجود البلوك عند <code>${val}</code>` : `4. Check condition: block at <code>${val}</code>`);
      } else if (type === 'run') {
        parts.push(`run ${val}`);
        explList.push(I18n.currentLang === 'ar' ? `5. تنفيذ الأمر النهائي: <code>${val}</code>` : `5. Execute final command: <code>${val}</code>`);
      }
    });

    const finalCmd = parts.join(' ');
    container.querySelector('#exec-output-code').textContent = finalCmd;
    container.querySelector('#exec-flow-explanation').innerHTML = explList.map(e => `<div>${e}</div>`).join('');
  }
};

window.ExecuteTool = ExecuteTool;
