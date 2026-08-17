/**
 * BLOCKCOMMAND - Setblock Builder Tool
 * Generates `/setblock` commands with block states and placement modes
 */

const SetblockTool = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>Setblock Builder</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              Place single blocks at target coordinates with custom block states and modes (replace, keep, destroy).
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <div class="generator-form">
            <div class="form-row-3">
              <div class="form-group">
                <label class="form-label">X Pos</label>
                <input type="text" id="sbk-x" class="form-input" value="~">
              </div>
              <div class="form-group">
                <label class="form-label">Y Pos</label>
                <input type="text" id="sbk-y" class="form-input" value="~-1">
              </div>
              <div class="form-group">
                <label class="form-label">Z Pos</label>
                <input type="text" id="sbk-z" class="form-input" value="~">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Block ID</label>
                <select id="sbk-block" class="form-select">
                  <option value="minecraft:diamond_block">Diamond Block</option>
                  <option value="minecraft:redstone_block" selected>Redstone Block</option>
                  <option value="minecraft:command_block">Command Block</option>
                  <option value="minecraft:chain_command_block">Chain Command Block</option>
                  <option value="minecraft:repeating_command_block">Repeating Command Block</option>
                  <option value="minecraft:barrier">Barrier Block</option>
                  <option value="minecraft:light">Light Block</option>
                  <option value="minecraft:crafter">Crafter (1.21)</option>
                  <option value="minecraft:air">Air</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Mode</label>
                <select id="sbk-mode" class="form-select">
                  <option value="replace" selected>replace (Silently overwrite)</option>
                  <option value="keep">keep (Only place if air)</option>
                  <option value="destroy">destroy (Drop items & particles)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Block States (Optional)</label>
              <input type="text" id="sbk-states" class="form-input" placeholder="e.g. facing=north,lit=true">
            </div>
          </div>

          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1rem; color: var(--accent-cyan);">Generated /setblock Command</h3>
            <div class="preview-output-box">
              <code id="sbk-output-code" class="code-block"></code>
              <button id="copy-sbk-btn" class="copy-btn"><span>Copy</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.9rem; margin-bottom: 0.4rem;">Block States Notation</h4>
              <p>Block states are enclosed in square brackets immediately following the block ID (e.g. <code>minecraft:chest[facing=south]</code>).</p>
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

    const copyBtn = container.querySelector('#copy-sbk-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#sbk-output-code').textContent;
        Clipboard.copy(code, 'Setblock command copied!', 'Setblock Tool');
      });
    }

    this.update(container);
  },

  update(container) {
    const x = container.querySelector('#sbk-x').value.trim() || '~';
    const y = container.querySelector('#sbk-y').value.trim() || '~';
    const z = container.querySelector('#sbk-z').value.trim() || '~';
    const block = container.querySelector('#sbk-block').value;
    const mode = container.querySelector('#sbk-mode').value;
    const states = container.querySelector('#sbk-states').value.trim();

    const stateStr = states ? `[${states}]` : '';
    const modeStr = mode === 'replace' ? '' : ` ${mode}`;
    const finalCmd = `/setblock ${x} ${y} ${z} ${block}${stateStr}${modeStr}`;

    container.querySelector('#sbk-output-code').textContent = finalCmd;
  }
};

window.SetblockTool = SetblockTool;
