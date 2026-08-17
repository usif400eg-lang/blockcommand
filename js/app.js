/**
 * BLOCKCOMMAND - Main Application Bootstrapper (Bilingual Arabic & English)
 */

const App = {
  data: {
    versions: null,
    commands: [],
    selectors: null,
    gamerules: [],
    effects: [],
    enchantments: [],
    items: [],
    entities: [],
    examples: []
  },

  terminalInterval: null,

  async init() {
    console.log('🚀 Bootstrapping BlockCommand bilingual application...');
    
    // Initialize i18n
    if (window.I18n) I18n.init();

    // Initialize Modal and Toast managers
    if (window.Modal) Modal.init();
    if (window.Toast) Toast.init();

    // Load data
    await this.loadAllData();

    // Initialize version manager
    if (window.VersionManager && this.data.versions) {
      VersionManager.init(this.data.versions);
    }

    // Initialize core modules
    if (window.Encyclopedia) Encyclopedia.init(this.data.commands);
    if (window.GiveTool) GiveTool.init(this.data.items, this.data.enchantments);
    if (window.SelectorBuilder) SelectorBuilder.init(this.data.selectors);
    if (window.Validator) Validator.init(this.data.commands);
    if (window.Search) Search.init(this.data);

    // Initialize Router
    if (window.Router) Router.init(this.data);

    // Setup global UI controls (Language switcher, Theme, Drawer)
    this.setupUIEvents();

    // Start typewriter terminal loop
    this.startTerminalAnimation();

    if (window.I18n) I18n.updateStaticUI();

    console.log('✨ BlockCommand ready.');
  },

  async loadAllData() {
    try {
      const fetchJSON = async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      };

      const [
        versions,
        cmdPlayer,
        cmdWorld,
        cmdEntity,
        cmdBlocks,
        cmdScoreboard,
        cmdData,
        cmdServer,
        cmdComm,
        selectors,
        gamerules,
        effects,
        enchantments,
        items,
        entities,
        examples
      ] = await Promise.all([
        fetchJSON('data/versions.json'),
        fetchJSON('data/commands/player.json'),
        fetchJSON('data/commands/world.json'),
        fetchJSON('data/commands/entity.json'),
        fetchJSON('data/commands/blocks.json'),
        fetchJSON('data/commands/scoreboard.json'),
        fetchJSON('data/commands/data.json'),
        fetchJSON('data/commands/server.json'),
        fetchJSON('data/commands/communication.json'),
        fetchJSON('data/selectors.json'),
        fetchJSON('data/gamerules.json'),
        fetchJSON('data/effects.json'),
        fetchJSON('data/enchantments.json'),
        fetchJSON('data/items.json'),
        fetchJSON('data/entities.json'),
        fetchJSON('data/examples.json')
      ]);

      this.data.versions = versions;
      this.data.commands = [
        ...cmdPlayer,
        ...cmdWorld,
        ...cmdEntity,
        ...cmdBlocks,
        ...cmdScoreboard,
        ...cmdData,
        ...cmdServer,
        ...cmdComm
      ];
      this.data.selectors = selectors;
      this.data.gamerules = gamerules;
      this.data.effects = effects;
      this.data.enchantments = enchantments;
      this.data.items = items;
      this.data.entities = entities;
      this.data.examples = examples;

    } catch (err) {
      console.warn('⚠️ Fetching JSON files directly failed. Loading fallback dataset.', err);
      this.loadFallbackData();
    }
  },

  loadFallbackData() {
    this.data.versions = {
      defaultVersion: '1.21.x',
      defaultEdition: 'java',
      editions: [{
        id: 'java',
        name: 'Java Edition',
        status: 'supported',
        versions: [
          { id: '1.21.x', name: '1.21 Tricky Trials', isLatest: true },
          { id: '1.20.x', name: '1.20 Trails & Tales', isLatest: false }
        ]
      }]
    };

    this.data.commands = [
      {
        name: 'give',
        category: 'player',
        minVersion: '1.13',
        description: 'Gives an item directly to one or more players with modern 1.20.5+ item components.',
        syntax: ['/give <targets> <item> [<count>]'],
        arguments: [
          { name: 'targets', type: 'Entity', required: true, description: 'Target player(s)' },
          { name: 'item', type: 'Item ID', required: true, description: 'Namespaced item ID & components' },
          { name: 'count', type: 'Integer', required: false, description: 'Stack count (1-64)' }
        ],
        examples: [
          { command: '/give @p minecraft:diamond 64', description: 'Gives 64 diamonds' },
          { command: '/give @p minecraft:netherite_sword[custom_name=\'"Soulrender"\',enchantments={levels:{"minecraft:sharpness":5}}] 1', description: 'Gives 1.21 custom sword' }
        ]
      },
      {
        name: 'execute',
        category: 'execution',
        minVersion: '1.13',
        description: 'Executes another command within a modified execution context.',
        syntax: ['/execute (as|at|positioned|if|unless|store) ... run <command>'],
        arguments: [
          { name: 'clauses', type: 'Chain', required: true, description: 'Modifier clauses' },
          { name: 'command', type: 'Command', required: true, description: 'Final command to run' }
        ],
        examples: [
          { command: '/execute as @a at @s if block ~ ~-1 ~ minecraft:diamond_block run effect give @s speed 5 1 true', description: 'Speed on diamond block' }
        ]
      },
      {
        name: 'summon',
        category: 'entity',
        minVersion: '1.13',
        description: 'Summons an entity with custom NBT data and coordinates.',
        syntax: ['/summon <entity> [<pos>] [<nbt>]'],
        examples: [
          { command: '/summon minecraft:zombie ~ ~ ~ {CustomName:\'"Boss"\',Health:100f}', description: 'Summons custom zombie' }
        ]
      },
      {
        name: 'scoreboard',
        category: 'scoreboard',
        minVersion: '1.13',
        description: 'Manages objectives, player scores, displays, and mathematical operations.',
        syntax: ['/scoreboard objectives ...', '/scoreboard players ...'],
        examples: [
          { command: '/scoreboard objectives add Kills playerKillCount "⚔ Kills"', description: 'Tracks kills' }
        ]
      },
      {
        name: 'tellraw',
        category: 'communication',
        minVersion: '1.13',
        description: 'Sends rich JSON chat messages with click and hover events.',
        syntax: ['/tellraw <targets> <message>'],
        examples: [
          { command: '/tellraw @a {"text":"[WARP SPAWN]","color":"gold","clickEvent":{"action":"run_command","value":"/tp @s 0 64 0"}}', description: 'Clickable teleport chat button' }
        ]
      },
      {
        name: 'effect',
        category: 'player',
        minVersion: '1.13',
        description: 'Applies or clears status effects from entities.',
        syntax: ['/effect give <targets> <effect> [<seconds>] [<amplifier>] [<hideParticles>]'],
        examples: [
          { command: '/effect give @a minecraft:night_vision infinite 0 true', description: 'Infinite night vision' }
        ]
      },
      {
        name: 'teleport',
        aliases: ['tp'],
        category: 'player',
        minVersion: '1.13',
        description: 'Teleports entities to coordinates or destinations.',
        syntax: ['/teleport <targets> <location>'],
        examples: [
          { command: '/tp @s ~ ~10 ~', description: 'Teleport 10 blocks up' }
        ]
      },
      {
        name: 'setblock',
        category: 'blocks',
        minVersion: '1.13',
        description: 'Places a block at coordinates.',
        syntax: ['/setblock <pos> <block> [destroy|keep|replace]'],
        examples: [
          { command: '/setblock ~ ~-1 ~ minecraft:redstone_block', description: 'Place redstone block' }
        ]
      },
      {
        name: 'fill',
        category: 'blocks',
        minVersion: '1.13',
        description: 'Fills a 3D cuboid volume with blocks.',
        syntax: ['/fill <from> <to> <block> [mode]'],
        examples: [
          { command: '/fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 minecraft:glass', description: 'Glass platform' }
        ]
      }
    ];

    this.data.gamerules = [
      { name: 'keepInventory', description: 'Whether players keep inventory on death.', type: 'boolean', default: 'false', acceptedValues: ['true', 'false'], example: '/gamerule keepInventory true' },
      { name: 'doDaylightCycle', description: 'Whether daytime advances.', type: 'boolean', default: 'true', acceptedValues: ['true', 'false'], example: '/gamerule doDaylightCycle false' }
    ];

    this.data.effects = [
      { id: 'minecraft:speed', name: 'Speed', category: 'beneficial', description: 'Increases movement speed.', icon: '⚡' },
      { id: 'minecraft:strength', name: 'Strength', category: 'beneficial', description: 'Increases attack damage.', icon: '💪' },
      { id: 'minecraft:wind_charged', name: 'Wind Charged (1.21)', category: 'beneficial', description: '1.21 wind burst on death.', icon: '💨' }
    ];

    this.data.enchantments = [
      { id: 'minecraft:sharpness', name: 'Sharpness', maxLevel: 5, compatible: ['sword', 'axe'], description: 'Increases melee damage.' },
      { id: 'minecraft:wind_burst', name: 'Wind Burst (1.21)', maxLevel: 3, compatible: ['mace'], description: '1.21 Mace upward burst.' }
    ];

    this.data.items = [
      { id: 'minecraft:netherite_sword', name: 'Netherite Sword', category: 'weapons' },
      { id: 'minecraft:mace', name: 'Mace (1.21)', category: 'weapons' },
      { id: 'minecraft:elytra', name: 'Elytra', category: 'armor' }
    ];

    this.data.entities = [
      { id: 'minecraft:zombie', name: 'Zombie', category: 'hostile', summonExample: '/summon minecraft:zombie ~ ~ ~' },
      { id: 'minecraft:breeze', name: 'Breeze (1.21)', category: 'hostile', summonExample: '/summon minecraft:breeze ~ ~ ~' }
    ];

    this.data.examples = [
      {
        id: 'pvp-kit',
        title: 'Complete 1.21 PvP Kit',
        difficulty: 'Intermediate',
        version: '1.21.x',
        description: 'Enchanted Netherite gear and 1.21 Mace.',
        commands: [
          '/give @p minecraft:netherite_sword[enchantments={levels:{"minecraft:sharpness":5}}] 1',
          '/give @p minecraft:mace[enchantments={levels:{"minecraft:wind_burst":3}}] 1'
        ],
        explanation: 'Uses official 1.20.5+ item component brackets.'
      }
    ];
  },

  setupUIEvents() {
    // Language Toggle
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        I18n.toggleLang();
      });
    }

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('theme-light');
        const isLight = document.body.classList.contains('theme-light');
        Storage.saveSetting('theme', isLight ? 'light' : 'dark');
        themeBtn.textContent = isLight ? '🌙' : '☀️';
        Toast.show(isLight ? I18n.t('toast_theme_light') : I18n.t('toast_theme_dark'));
      });
    }

    // Mobile Drawer Toggle
    const drawerToggle = document.getElementById('mobile-drawer-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (drawerToggle && mobileDrawer) {
      drawerToggle.addEventListener('click', () => {
        mobileDrawer.classList.toggle('open');
      });

      mobileDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('open');
        });
      });
    }
  },

  startTerminalAnimation() {
    if (this.terminalInterval) clearInterval(this.terminalInterval);

    const typewriter = document.getElementById('terminal-typewriter-text');
    const output = document.getElementById('terminal-typewriter-output');
    if (!typewriter || !output) return;

    const demos = [
      {
        cmd: '/execute as @a at @s run particle minecraft:flame ~ ~1 ~ 0.2 0.5 0.2 0.01 20',
        out: 'Spawning glowing particle ring around 1 player(s)...'
      },
      {
        cmd: '/give @p minecraft:mace[enchantments={levels:{"minecraft:wind_burst":3}}] 1',
        out: 'Gave 1 [Mace (Wind Burst III)] to Steve.'
      },
      {
        cmd: '/tellraw @a {"text":"[WARP ARENA]","color":"gold","bold":true}',
        out: 'Rendered interactive clickable chat action.'
      },
      {
        cmd: '/summon minecraft:breeze ~ ~ ~ {Health:30f}',
        out: 'Summoned 1.21 Trial Chamber Breeze entity.'
      }
    ];

    let demoIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tick = () => {
      const current = demos[demoIndex];
      const cmdText = current.cmd;

      if (!isDeleting) {
        charIndex++;
        typewriter.textContent = cmdText.slice(0, charIndex);
        if (charIndex === cmdText.length) {
          output.textContent = current.out;
          isDeleting = true;
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          typewriter.textContent = cmdText.slice(0, charIndex);
        } else {
          isDeleting = false;
          demoIndex = (demoIndex + 1) % demos.length;
          output.textContent = 'Executing pipeline...';
        }
      }
    };

    this.terminalInterval = setInterval(tick, 60);
  }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
