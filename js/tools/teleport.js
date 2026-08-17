/**
 * BLOCKCOMMAND - Teleport Generator Tool
 * Generates `/teleport` & `/tp` commands with absolute, relative, or facing coordinates
 */

const TeleportTool = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>Teleport Builder</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              Build teleportation commands with absolute/relative coordinates, destinations, and facing angles.
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <div class="generator-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Target Entity/Player</label>
                <input type="text" id="tp-target" class="form-input" value="@s" placeholder="@s">
              </div>
              <div class="form-group">
                <label class="form-label">Teleport Mode</label>
                <select id="tp-mode" class="form-select">
                  <option value="coords" selected>Coordinates (X Y Z)</option>
                  <option value="entity">To Entity Destination</option>
                  <option value="facing_coords">Coordinates with Facing Point</option>
                </select>
              </div>
            </div>

            <div id="tp-coords-fields">
              <div class="form-row-3">
                <div class="form-group">
                  <label class="form-label">X Coordinate</label>
                  <input type="text" id="tp-x" class="form-input" value="~">
                </div>
                <div class="form-group">
                  <label class="form-label">Y Coordinate</label>
                  <input type="text" id="tp-y" class="form-input" value="~10">
                </div>
                <div class="form-group">
                  <label class="form-label">Z Coordinate</label>
                  <input type="text" id="tp-z" class="form-input" value="~">
                </div>
              </div>
            </div>

            <div id="tp-entity-fields" style="display:none;">
              <div class="form-group">
                <label class="form-label">Destination Entity</label>
                <input type="text" id="tp-dest-entity" class="form-input" value="@p" placeholder="e.g. @p or @e[tag=spawn,limit=1]">
              </div>
            </div>

            <div id="tp-facing-fields" style="display:none;">
              <div class="form-row-3">
                <div class="form-group">
                  <label class="form-label">Facing X</label>
                  <input type="text" id="tp-fx" class="form-input" value="0">
                </div>
                <div class="form-group">
                  <label class="form-label">Facing Y</label>
                  <input type="text" id="tp-fy" class="form-input" value="64">
                </div>
                <div class="form-group">
                  <label class="form-label">Facing Z</label>
                  <input type="text" id="tp-fz" class="form-input" value="0">
                </div>
              </div>
            </div>
          </div>

          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1rem; color: var(--accent-cyan);">Generated /tp Command</h3>
            <div class="preview-output-box">
              <code id="tp-output-code" class="code-block"></code>
              <button id="copy-tp-btn" class="copy-btn"><span>Copy</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.9rem; margin-bottom: 0.4rem;">Coordinate Notation</h4>
              <ul style="padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.25rem;">
                <li><code>100 64 200</code> — Exact absolute world coordinates</li>
                <li><code>~ ~10 ~</code> — Relative to entity's current position</li>
                <li><code>^ ^ ^5</code> — Local coordinates relative to look direction</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    const inputs = container.querySelectorAll('input, select');
    const modeSelect = container.querySelector('#tp-mode');
    const coordsFields = container.querySelector('#tp-coords-fields');
    const entityFields = container.querySelector('#tp-entity-fields');
    const facingFields = container.querySelector('#tp-facing-fields');

    modeSelect.addEventListener('change', () => {
      const mode = modeSelect.value;
      coordsFields.style.display = mode === 'entity' ? 'none' : 'block';
      entityFields.style.display = mode === 'entity' ? 'block' : 'none';
      facingFields.style.display = mode === 'facing_coords' ? 'block' : 'none';
      this.update(container);
    });

    inputs.forEach(input => {
      input.addEventListener('input', () => this.update(container));
      input.addEventListener('change', () => this.update(container));
    });

    const copyBtn = container.querySelector('#copy-tp-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#tp-output-code').textContent;
        Clipboard.copy(code, 'Teleport command copied!', 'Teleport Tool');
      });
    }

    this.update(container);
  },

  update(container) {
    const target = container.querySelector('#tp-target').value.trim() || '@s';
    const mode = container.querySelector('#tp-mode').value;
    let finalCmd = '';

    if (mode === 'entity') {
      const dest = container.querySelector('#tp-dest-entity').value.trim() || '@p';
      finalCmd = `/tp ${target} ${dest}`;
    } else if (mode === 'facing_coords') {
      const x = container.querySelector('#tp-x').value.trim() || '~';
      const y = container.querySelector('#tp-y').value.trim() || '~';
      const z = container.querySelector('#tp-z').value.trim() || '~';
      const fx = container.querySelector('#tp-fx').value.trim() || '0';
      const fy = container.querySelector('#tp-fy').value.trim() || '64';
      const fz = container.querySelector('#tp-fz').value.trim() || '0';
      finalCmd = `/tp ${target} ${x} ${y} ${z} facing ${fx} ${fy} ${fz}`;
    } else {
      const x = container.querySelector('#tp-x').value.trim() || '~';
      const y = container.querySelector('#tp-y').value.trim() || '~';
      const z = container.querySelector('#tp-z').value.trim() || '~';
      finalCmd = `/tp ${target} ${x} ${y} ${z}`;
    }

    container.querySelector('#tp-output-code').textContent = finalCmd;
  }
};

window.TeleportTool = TeleportTool;
