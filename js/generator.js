/**
 * BLOCKCOMMAND - Unified Command Generator & Builders Hub (Bilingual)
 */

const GeneratorHub = {
  render(container) {
    const tools = [
      {
        id: 'give',
        titleKey: 'tool_give_title',
        descKey: 'tool_give_desc',
        category: I18n.currentLang === 'ar' ? 'اللاعب والعناصر' : 'Player & Items',
        route: '#tools/give',
        icon: '🗡️',
        badge: '1.21 Ready'
      },
      {
        id: 'summon',
        titleKey: 'tool_summon_title',
        descKey: 'tool_summon_desc',
        category: I18n.currentLang === 'ar' ? 'الوحوش والزعماء' : 'Entities & Mobs',
        route: '#builders/summon',
        icon: '🧟',
        badge: 'Advanced'
      },
      {
        id: 'selector',
        titleKey: 'tool_selector_title',
        descKey: 'tool_selector_desc',
        category: I18n.currentLang === 'ar' ? 'تحديد الأهداف' : 'Targeting',
        route: '#builders/selector',
        icon: '🎯',
        badge: 'Interactive'
      },
      {
        id: 'execute',
        titleKey: 'tool_execute_title',
        descKey: 'tool_execute_desc',
        category: I18n.currentLang === 'ar' ? 'المنطق والتنفيذ' : 'Logic & Flow',
        route: '#builders/execute',
        icon: '⚡',
        badge: 'Visual Flow'
      },
      {
        id: 'tellraw',
        titleKey: 'tool_tellraw_title',
        descKey: 'tool_tellraw_desc',
        category: I18n.currentLang === 'ar' ? 'المحادثة والشات' : 'Communication',
        route: '#builders/tellraw',
        icon: '💬',
        badge: 'Chat Live'
      },
      {
        id: 'scoreboard',
        titleKey: 'tool_scoreboard_title',
        descKey: 'tool_scoreboard_desc',
        category: I18n.currentLang === 'ar' ? 'الأنظمة والحسابات' : 'Systems & Teams',
        route: '#builders/scoreboard',
        icon: '📊',
        badge: 'Multi-line'
      },
      {
        id: 'effect',
        titleKey: 'tool_effect_title',
        descKey: 'tool_effect_desc',
        category: I18n.currentLang === 'ar' ? 'الجرعات والتأثيرات' : 'Potions & Buffs',
        route: '#tools/effect',
        icon: '🧪',
        badge: '1.21 Effects'
      },
      {
        id: 'teleport',
        titleKey: 'tool_teleport_title',
        descKey: 'tool_teleport_desc',
        category: I18n.currentLang === 'ar' ? 'النقل والإحداثيات' : 'Coordinates',
        route: '#tools/teleport',
        icon: '🌀',
        badge: 'Coords'
      },
      {
        id: 'setblock',
        titleKey: 'tool_setblock_title',
        descKey: 'tool_setblock_desc',
        category: I18n.currentLang === 'ar' ? 'البلوكات' : 'World & Blocks',
        route: '#tools/setblock',
        icon: '🧱',
        badge: 'Blocks'
      },
      {
        id: 'fill',
        titleKey: 'tool_fill_title',
        descKey: 'tool_fill_desc',
        category: I18n.currentLang === 'ar' ? 'المساحات ثلاثية الأبعاد' : '3D Volumes',
        route: '#tools/fill',
        icon: '📦',
        badge: '3D Volume'
      },
      {
        id: 'validator',
        titleKey: 'bento_validator_title',
        descKey: 'bento_validator_desc',
        category: I18n.currentLang === 'ar' ? 'فحص الأخطاء' : 'Quality & Debug',
        route: '#validator',
        icon: '✅',
        badge: 'Validator'
      }
    ];

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>${I18n.t('nav_generator')}</h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem; margin-top: 0.2rem;">
            ${I18n.currentLang === 'ar' ? 'اختر الأداة المناسبة لتوليد أوامر ماينكرافت جافا دقيقة وجاهزة للنسخ والاستخدام.' : 'Select a specialized builder to generate accurate, copy-ready Minecraft Java commands.'}
          </p>
        </div>
      </div>

      <div class="command-grid" style="margin-top: 1rem;">
        ${tools.map(t => `
          <div class="glass-panel command-card" onclick="window.location.hash='${t.route}'">
            <div class="card-top">
              <span style="font-size: 1.5rem;">${t.icon}</span>
              <span class="badge badge-emerald">${t.badge}</span>
            </div>
            <h3 style="font-size: 1.18rem; color: #38bdf8;">${I18n.t(t.titleKey)}</h3>
            <p class="card-desc">${I18n.t(t.descKey)}</p>
            <div class="card-footer">
              <span class="badge badge-purple">${t.category}</span>
              <span style="color: var(--accent-cyan); font-weight: 700;">${I18n.t('btn_open_builder')} ${I18n.currentLang === 'ar' ? '←' : '→'}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
};

window.GeneratorHub = GeneratorHub;
