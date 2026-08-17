/**
 * BLOCKCOMMAND - Effect Generator Tool
 * Generates `/effect give` and `/effect clear` commands
 */

const EffectTool = {
  render(container) {
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.5rem;">
        <div class="section-header">
          <div>
            <h2>Effect Generator</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
              Apply or clear status effects with custom duration, amplifier level, and particle visibility.
            </p>
          </div>
          <span class="badge badge-emerald">Java 1.21</span>
        </div>

        <div class="generator-layout" style="margin-top: 1.25rem;">
          <div class="generator-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Action</label>
                <select id="eff-action" class="form-select">
                  <option value="give" selected>give (Apply status effect)</option>
                  <option value="clear">clear (Remove status effect)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Target Entity</label>
                <input type="text" id="eff-target" class="form-input" value="@p">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Status Effect</label>
              <select id="eff-type" class="form-select">
                <option value="minecraft:speed">⚡ Speed</option>
                <option value="minecraft:strength" selected>💪 Strength</option>
                <option value="minecraft:haste">⛏️ Haste</option>
                <option value="minecraft:regeneration">❤️ Regeneration</option>
                <option value="minecraft:resistance">🛡️ Resistance</option>
                <option value="minecraft:fire_resistance">🔥 Fire Resistance</option>
                <option value="minecraft:water_breathing">🫧 Water Breathing</option>
                <option value="minecraft:invisibility">👻 Invisibility</option>
                <option value="minecraft:night_vision">👁️ Night Vision</option>
                <option value="minecraft:glowing">✨ Glowing</option>
                <option value="minecraft:slow_falling">🪶 Slow Falling</option>
                <option value="minecraft:wind_charged">💨 Wind Charged (1.21)</option>
                <option value="minecraft:weaving">🕸️ Weaving (1.21)</option>
                <option value="minecraft:slowness">🐌 Slowness</option>
                <option value="minecraft:poison">🧪 Poison</option>
                <option value="minecraft:wither">💀 Wither</option>
                <option value="minecraft:darkness">🌑 Darkness</option>
              </select>
            </div>

            <div id="eff-give-fields">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Duration</label>
                  <select id="eff-duration-mode" class="form-select">
                    <option value="infinite" selected>Infinite (Permanent)</option>
                    <option value="60">60 Seconds</option>
                    <option value="300">5 Minutes (300s)</option>
                    <option value="custom">Custom Seconds</option>
                  </select>
                </div>
                <div class="form-group" id="eff-custom-dur-wrap" style="display:none;">
                  <label class="form-label">Custom Duration (seconds)</label>
                  <input type="number" id="eff-custom-dur" class="form-input" value="30" min="1">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Amplifier Level (e.g. 0 = Level I, 1 = Level II)</label>
                  <input type="number" id="eff-amp" class="form-input" value="1" min="0" max="255">
                </div>
                <div class="form-group">
                  <label class="form-label">Hide Swirl Particles</label>
                  <label class="checkbox-group" style="margin-top: 0.6rem;">
                    <input type="checkbox" id="eff-hide-particles" checked>
                    <span>Hide potion bubble particles</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="live-preview-panel glass-panel">
            <h3 style="font-size: 1rem; color: var(--accent-cyan);">Generated /effect Command</h3>
            <div class="preview-output-box">
              <code id="eff-output-code" class="code-block"></code>
              <button id="copy-eff-btn" class="copy-btn"><span>Copy</span></button>
            </div>

            <div style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-secondary);">
              <h4 style="font-size: 0.9rem; margin-bottom: 0.4rem;">Amplifier Explanation</h4>
              <p>In Minecraft, potion amplifier 0 is Level 1, amplifier 1 is Level 2, and so forth. In 1.19.4+, <code>infinite</code> can be passed as duration to apply permanent effects.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container);
  },

  bindEvents(container) {
    const inputs = container.querySelectorAll('input, select');
    const durMode = container.querySelector('#eff-duration-mode');
    const durWrap = container.querySelector('#eff-custom-dur-wrap');
    const actionSelect = container.querySelector('#eff-action');
    const giveFields = container.querySelector('#eff-give-fields');

    durMode.addEventListener('change', () => {
      durWrap.style.display = durMode.value === 'custom' ? 'block' : 'none';
      this.update(container);
    });

    actionSelect.addEventListener('change', () => {
      giveFields.style.display = actionSelect.value === 'give' ? 'block' : 'none';
      this.update(container);
    });

    inputs.forEach(input => {
      input.addEventListener('input', () => this.update(container));
      input.addEventListener('change', () => this.update(container));
    });

    const copyBtn = container.querySelector('#copy-eff-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = container.querySelector('#eff-output-code').textContent;
        Clipboard.copy(code, 'Effect command copied!', 'Effect Generator');
      });
    }

    this.update(container);
  },

  update(container) {
    const action = container.querySelector('#eff-action').value;
    const target = container.querySelector('#eff-target').value.trim() || '@p';
    const effect = container.querySelector('#eff-type').value;

    let finalCmd = '';

    if (action === 'clear') {
      finalCmd = `/effect clear ${target} ${effect}`;
    } else {
      const durMode = container.querySelector('#eff-duration-mode').value;
      const duration = durMode === 'custom' 
        ? (container.querySelector('#eff-custom-dur').value.trim() || '30') 
        : durMode;
      const amp = container.querySelector('#eff-amp').value.trim() || '0';
      const hideParticles = container.querySelector('#eff-hide-particles').checked;

      finalCmd = `/effect give ${target} ${effect} ${duration} ${amp} ${hideParticles}`;
    }

    container.querySelector('#eff-output-code').textContent = finalCmd;
  }
};

window.EffectTool = EffectTool;
