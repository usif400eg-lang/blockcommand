/**
 * BLOCKCOMMAND - Fill Volume Tool
 * Generates `/fill` commands with 3D coordinate bounds, modes, and replace filters
 */

const FillTool = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>Fill Volume Builder</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              Fill 3D regions with blocks, build hollow structures, outline arenas, or replace specific materials.
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <div class="generator-form">
            <label class="form-label" style="margin-bottom: 0.25rem;">Corner 1 Coordinates (From)</label>
            <div class="form-row-3">
              <div class="form-group"><input type="text" id="fl-x1" class="form-input" value="~-5" placeholder="X1"></div>
              <div class="form-group"><input type="text" id="fl-y1" class="form-input" value="~-1" placeholder="Y1"></div>
              <div class="form-group"><input type="text" id="fl-z1" class="form-input" value="~-5" placeholder="Z1"></div>
            </div>

            <label class="form-label" style="margin-bottom: 0.25rem;">Corner 2 Coordinates (To)</label>
            <div class="form-row-3">
              <div class="form-group"><input type="text" id="fl-x2" class="form-input" value="~5" placeholder="X2"></div>
              <div class="form-group"><input type="text" id="fl-y2" class="form-input" value="~-1" placeholder="Y2"></div>
              <div class="form-group"><input type="text" id="fl-z2" class="form-input" value="~5" placeholder="Z2"></div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Fill Block</label>
                <select id="fl-block" class="form-select">
                  <option value="minecraft:glass">Glass</option>
                  <option value="minecraft:stone">Stone</option>
                  <option value="minecraft:barrier">Barrier Block</option>
                  <option value="minecraft:air">Air (Clear volume)</option>
                  <option value="minecraft:water">Water</option>
                  <option value="minecraft:lava">Lava</option>
                  <option value="minecraft:diamond_block">Diamond Block</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Fill Mode</label>
                <select id="fl-mode" class="form-select">
                  <option value="replace" selected>replace (Standard overwrite)</option>
                  <option value="hollow">hollow (Hollow shell, inner air)</option>
                  <option value="outline">outline (Outline shell, keep inner)</option>
                  <option value="keep">keep (Only replace air blocks)</option>
                  <option value="destroy">destroy (Drop items/particles)</option>
                </select>
              </div>
            </div>

            <div class="form-group" id="fl-filter-wrap">
              <label class="form-label">Replace Filter Block (Optional)</label>
              <input type="text" id="fl-filter" class="form-input" placeholder="e.g. minecraft:water or minecraft:dirt">
            </div>
          </div>

          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1rem; color: var(--accent-cyan);">Generated /fill Command</h3>
            <div class="preview-output-box">
              <code id="fl-output-code" class="code-block"></code>
              <button id="copy-fl-btn" class="copy-btn"><span>Copy</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.9rem; margin-bottom: 0.4rem;">Java Fill Limit</h4>
              <p>Minecraft enforces a 32,768 block volume maximum per execution.</p>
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

    const copyBtn = container.querySelector('#copy-fl-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#fl-output-code').textContent;
        Clipboard.copy(code, 'Fill command copied!', 'Fill Tool');
      });
    }

    this.update(container);
  },

  update(container) {
    const x1 = container.querySelector('#fl-x1').value.trim() || '~';
    const y1 = container.querySelector('#fl-y1').value.trim() || '~';
    const z1 = container.querySelector('#fl-z1').value.trim() || '~';
    const x2 = container.querySelector('#fl-x2').value.trim() || '~';
    const y2 = container.querySelector('#fl-y2').value.trim() || '~';
    const z2 = container.querySelector('#fl-z2').value.trim() || '~';
    const block = container.querySelector('#fl-block').value;
    const mode = container.querySelector('#fl-mode').value;
    const filter = container.querySelector('#fl-filter').value.trim();

    let finalCmd = `/fill ${x1} ${y1} ${z1} ${x2} ${y2} ${z2} ${block}`;
    if (mode === 'replace' && filter) {
      finalCmd += ` replace ${filter}`;
    } else if (mode !== 'replace') {
      finalCmd += ` ${mode}`;
    }

    container.querySelector('#fl-output-code').textContent = finalCmd;
  }
};

window.FillTool = FillTool;
