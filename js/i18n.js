/**
 * BLOCKCOMMAND - Internationalization (i18n) System
 * Complete Arabic (العربية) and English (EN) language support with RTL/LTR switching
 */

const I18n = {
  currentLang: 'ar', // Default to Arabic as requested by user, switchable to EN

  translations: {
    ar: {
      // Header & Navigation
      brand_name: "بلوك كوماند",
      brand_tag: "موسوعة ومولد أوامر ماينكرافت",
      nav_home: "الرئيسية",
      nav_commands: "موسوعة الأوامر",
      nav_generator: "مولد الأوامر",
      nav_builders: "المولدات المرئية",
      nav_databases: "قواعد البيانات",
      nav_examples: "أمثلة جاهزة",
      nav_validator: "فاحص الأوامر",
      nav_workbench: "المفضلة والتاريخ",
      nav_about: "عن المنصة",
      search_placeholder: "بحث سريع في الأوامر والمولدات...",
      search_btn: "بحث",
      version_select: "إصدار ماينكرافت",
      theme_toggle: "المظهر",
      lang_name: "English",

      // Sidebar & Categories
      cat_all: "جميع الأوامر",
      cat_player: "اللاعب (Player)",
      cat_world: "العالم والبيئة (World)",
      cat_entity: "الكائنات والوحوش (Entity)",
      cat_blocks: "البلوكات والبناء (Blocks)",
      cat_scoreboard: "لوحة النقاط (Scoreboard)",
      cat_data: "البيانات و NBT",
      cat_execution: "أوامر التنفيذ (Execute)",
      cat_communication: "المحادثة والرسائل",
      cat_server: "إدارة السيرفر",
      cat_technical: "التقنية والسكربتات",

      // Hero Section
      hero_badge_ver: "ماينكرافت جافا 1.21+",
      hero_badge_sub: "منصة احترافية لصناع الأوامر",
      hero_title: "احترف أوامر",
      hero_title_highlight: "ماينكرافت الاحترافية",
      hero_subtitle: "استكشف موسوعة الأوامر، افهم بناء الجملة بدقة، ولّد مكونات عناصر 1.21 الحديثة، وابنِ أنظمة Execute و Scoreboard معقدة بصرياً وبدون أي أخطاء.",
      hero_btn_explore: "تصفح موسوعة الأوامر",
      hero_btn_generator: "فتح مولد الأوامر",
      hero_btn_examples: "استعراض الأنظمة الجاهزة",
      hero_terminal_title: "وحدة الأوامر ~ bash (1.21.x)",

      // Bento Grid Sections
      bento_execute_title: "بناء سلاسل /execute المرئية",
      bento_execute_desc: "اصنع شروط التنفيذ as و at و if و unless مع مخطط بصري مباشر وسلس.",
      bento_give_title: "مولد أدوات وعناصر 1.21",
      bento_give_desc: "توليد أدوات وعصي وسلاح Mace بمكونات العناصر الرسمية [custom_name, enchantments].",
      bento_tellraw_title: "مصمم رسائل الشات التفاعلية",
      bento_tellraw_desc: "أزرار شات ملونة قابلة للضغط وإظهار تلميحات نصية مع محاكاة فورية لصندوق الشات.",
      bento_summon_title: "مولد الزعماء والوحوش",
      bento_summon_desc: "صناعة وحوش مخصصة، قلوب Max Health، دروع، أسلحة وخواص AI مجمدة أو صامتة.",
      bento_scoreboard_title: "نظام السكور بورد المتكامل",
      bento_scoreboard_desc: "إنشاء أهداف السكوربورد، لوحة الـ Sidebar، حساب العمليات الحسابية والفرق.",
      bento_validator_title: "فاحص الأخطاء والتوافق",
      bento_validator_desc: "افحص صحة أي أمر وتأكد من عدم وجود أقواس ناقصة أو أسماء أوامر خاطئة.",

      // Builders & Tools Titles
      tool_give_title: "مولد إعطاء العناصر (/give)",
      tool_give_desc: "توليد أوامر إعطاء العناصر والأسلحة والدروع مع دعم مكونات 1.20.5+ و 1.21.",
      tool_summon_title: "مولد استدعاء الكائنات (/summon)",
      tool_summon_desc: "صناعة وحوش مخصصة، زعماء بقلوب إضافية، وأسلحة ودروع مخصصة.",
      tool_execute_title: "مخطط أوامر التنفيذ (/execute)",
      tool_execute_desc: "بناء سلاسل شروط ومحددات سياق التنفيذ خطوة بخطوة مع شرح تدفق الأوامر.",
      tool_tellraw_title: "مصمم رسائل Tellraw التفاعلية",
      tool_tellraw_desc: "صناعة نصوص ملونة تفاعلية قابلة للنقر مع معاينة صندوق الشات المباشرة.",
      tool_scoreboard_title: "منشئ أنظمة Scoreboard & Teams",
      tool_scoreboard_desc: "إنشاء وتوليد سكربتات تتبع القتلات والعملات ولوحات العرض الجانبية.",
      tool_selector_title: "مصمم محددات الأهداف (Selectors)",
      tool_selector_desc: "بناء محددات @p و @a و @e مع فلاتر المسافة، النوع، الفرق والعلامات.",
      tool_effect_title: "مولد التأثيرات والجرعات (/effect)",
      tool_effect_desc: "إعطاء ومسح تأثيرات الجرعات مع التحكم في المدة اللانهائية وإخفاء الفقاعات.",
      tool_teleport_title: "أداة النقل الآني (/teleport)",
      tool_teleport_desc: "النقل إلى إحداثيات مطلقة أو نسبية أو التوجيه نحو نقطة محددة.",
      tool_setblock_title: "أداة وضع البلوكات (/setblock)",
      tool_setblock_desc: "وضع بلوك محدد مع الحالات والأنماط (replace / keep / destroy).",
      tool_fill_title: "أداة ملء المساحات (/fill)",
      tool_fill_desc: "ملء مجسمات ثلاثية الأبعاد، تفريغ الغرف، أو استبدال بلوكات محددة.",

      // Common Form Labels
      lbl_target: "الهدف (Target)",
      lbl_item: "العنصر (Item ID)",
      lbl_amount: "الكمية (Count)",
      lbl_custom_name: "الاسم المخصص",
      lbl_lore: "الوصف التعريفي (Lore)",
      lbl_enchantment: "التطوير (Enchantment)",
      lbl_level: "المستوى (Level)",
      lbl_unbreakable: "غير قابل للكسر (Unbreakable)",
      lbl_coords: "الإحداثيات (X Y Z)",
      lbl_health: "نقاط الحياة (HP)",
      lbl_weapon: "السلاح الرئيسي",
      lbl_armor: "نوع الدرع",
      lbl_no_ai: "تجميد الحركة (No AI)",
      lbl_silent: "صامت بدون أصوات (Silent)",
      lbl_glowing: "توهج مضيء (Glowing)",
      lbl_invulnerable: "غير قابل للموت (Invulnerable)",
      lbl_duration: "المدة الزمنية",
      lbl_amplifier: "قوة التأثير (Amplifier)",
      lbl_hide_particles: "إخفاء فقاعات التأثير",
      lbl_mode: "النمط (Mode)",
      lbl_action: "الإجراء",
      lbl_color: "اللون",
      lbl_generated_cmd: "الأمر المولد الجاهز",
      lbl_chat_preview: "المعاينة الحية داخل شات ماينكرافت",

      // Buttons & Actions
      btn_copy: "نسخ الأمر",
      btn_copy_json: "نسخ JSON",
      btn_copy_all: "نسخ جميع الأوامر",
      btn_favorite: "إضافة للمفضلة",
      btn_favorited: "في المفضلة",
      btn_open_generator: "فتح في المولد",
      btn_open_builder: "فتح الأداة",
      btn_validate: "فحص الأمر",
      btn_clear: "مسح",
      btn_add_step: "+ إضافة خطوة",
      btn_reset: "إعادة ضبط",
      btn_details: "تفاصيل الأمر ←",
      btn_back: "← العودة للقائمة",
      btn_new_collection: "+ إنشاء مجموعة جديدة",

      // Toasts & Messages
      toast_copied: "تم نسخ الأمر إلى الحافظة بنجاح!",
      toast_fav_added: "تمت الإضافة إلى المفضلة!",
      toast_fav_removed: "تمت الإزالة من المفضلة!",
      toast_ver_switched: "تم تغيير الإصدار بنجاح إلى",
      toast_theme_light: "تم التبديل إلى المظهر الفاتح",
      toast_theme_dark: "تم التبديل إلى المظهر الداكن"
    },

    en: {
      // Header & Navigation
      brand_name: "BLOCKCOMMAND",
      brand_tag: "MINECRAFT COMMAND ENCYCLOPEDIA & GENERATOR",
      nav_home: "Home",
      nav_commands: "Encyclopedia",
      nav_generator: "Generators Hub",
      nav_builders: "Visual Builders",
      nav_databases: "Databases",
      nav_examples: "Examples",
      nav_validator: "Validator",
      nav_workbench: "Workbench",
      nav_about: "About",
      search_placeholder: "Quick search commands, selectors, tools...",
      search_btn: "Search",
      version_select: "Minecraft Version",
      theme_toggle: "Theme",
      lang_name: "العربية",

      // Sidebar & Categories
      cat_all: "All Commands",
      cat_player: "Player",
      cat_world: "World",
      cat_entity: "Entity",
      cat_blocks: "Blocks",
      cat_scoreboard: "Scoreboard",
      cat_data: "Data & NBT",
      cat_execution: "Execution",
      cat_communication: "Communication",
      cat_server: "Server Admin",
      cat_technical: "Technical",

      // Hero Section
      hero_badge_ver: "Minecraft Java 1.21+",
      hero_badge_sub: "Professional Command Workbench",
      hero_title: "Master Minecraft",
      hero_title_highlight: "Commands.",
      hero_subtitle: "Explore command syntax trees, generate 1.21 item components, build complex execute & scoreboard systems with live visual feedback.",
      hero_btn_explore: "Explore Commands",
      hero_btn_generator: "Open Generator",
      hero_btn_examples: "Browse Examples",
      hero_terminal_title: "blockcommand ~ bash (1.21.x)",

      // Bento Grid Sections
      bento_execute_title: "Visual Execute Chain Builder",
      bento_execute_desc: "Build as, at, if, and unless context chains with an interactive live node diagram.",
      bento_give_title: "1.21 Item Components Generator",
      bento_give_desc: "Generate custom weapons, maces, and armor with official [custom_name, enchantments] components.",
      bento_tellraw_title: "Interactive Tellraw Chat Builder",
      bento_tellraw_desc: "Create clickable chat buttons and hover tooltips with simulated in-game chat box.",
      bento_summon_title: "Summon Mob & Boss Creator",
      bento_summon_desc: "Build custom mobs with max health attributes, custom equipment, and AI behavior tags.",
      bento_scoreboard_title: "Complete Scoreboard Systems",
      bento_scoreboard_desc: "Create multi-line objective scripts, sidebar trackers, math operations, and teams.",
      bento_validator_title: "Syntax Validator & Inspector",
      bento_validator_desc: "Inspect command strings for syntax errors, unclosed brackets, and version compatibility.",

      // Builders & Tools Titles
      tool_give_title: "Give Item Generator (/give)",
      tool_give_desc: "Generate /give commands supporting modern 1.20.5+ & 1.21 item components syntax.",
      tool_summon_title: "Summon Mob Builder (/summon)",
      tool_summon_desc: "Create custom boss mobs with attributes, armor, weapons, and AI tags.",
      tool_execute_title: "Visual Execute Chain Builder (/execute)",
      tool_execute_desc: "Construct execution modifier chains step-by-step with live visual flow diagram.",
      tool_tellraw_title: "Tellraw & Chat Component Builder (/tellraw)",
      tool_tellraw_desc: "Build interactive clickable and hoverable JSON text components with chat preview.",
      tool_scoreboard_title: "Scoreboard & Teams System Builder",
      tool_scoreboard_desc: "Generate multi-line setup sequences for kill counters, currencies, and sidebar slots.",
      tool_selector_title: "Target Selector Builder",
      tool_selector_desc: "Visual filter builder for @p, @a, @e, @r, @s, and @n with distance and type filters.",
      tool_effect_title: "Potion & Effect Generator (/effect)",
      tool_effect_desc: "Apply or clear status effects with infinite duration and particle toggles.",
      tool_teleport_title: "Teleport Builder (/teleport)",
      tool_teleport_desc: "Teleport entities with absolute, relative, or facing coordinate angles.",
      tool_setblock_title: "Setblock Builder (/setblock)",
      tool_setblock_desc: "Place single blocks with block states and destroy/keep/replace modes.",
      tool_fill_title: "Fill Volume Builder (/fill)",
      tool_fill_desc: "Fill 3D regions, construct hollow shells, or replace specific block types.",

      // Common Form Labels
      lbl_target: "Target Entity / Player",
      lbl_item: "Item ID",
      lbl_amount: "Amount / Count",
      lbl_custom_name: "Custom Display Name",
      lbl_lore: "Lore Line",
      lbl_enchantment: "Enchantment",
      lbl_level: "Level",
      lbl_unbreakable: "Unbreakable",
      lbl_coords: "Coordinates (X Y Z)",
      lbl_health: "Health (HP)",
      lbl_weapon: "Mainhand Weapon",
      lbl_armor: "Armor Tier",
      lbl_no_ai: "No AI (Frozen)",
      lbl_silent: "Silent (No Sounds)",
      lbl_glowing: "Glowing Outline",
      lbl_invulnerable: "Invulnerable",
      lbl_duration: "Duration",
      lbl_amplifier: "Amplifier Level",
      lbl_hide_particles: "Hide Swirl Particles",
      lbl_mode: "Mode",
      lbl_action: "Action",
      lbl_color: "Color",
      lbl_generated_cmd: "Generated Ready-to-Use Command",
      lbl_chat_preview: "In-Game Chat Visual Simulation",

      // Buttons & Actions
      btn_copy: "Copy Command",
      btn_copy_json: "Copy JSON",
      btn_copy_all: "Copy All Commands",
      btn_favorite: "Favorite",
      btn_favorited: "Favorited",
      btn_open_generator: "Open in Generator",
      btn_open_builder: "Open Tool",
      btn_validate: "Validate Command",
      btn_clear: "Clear",
      btn_add_step: "+ Add Step",
      btn_reset: "Reset",
      btn_details: "Explore Details →",
      btn_back: "← Back to List",
      btn_new_collection: "+ New Collection",

      // Toasts & Messages
      toast_copied: "Command copied to clipboard!",
      toast_fav_added: "Added to Favorites!",
      toast_fav_removed: "Removed from Favorites!",
      toast_ver_switched: "Switched version to",
      toast_theme_light: "Switched to Light Theme",
      toast_theme_dark: "Switched to Dark Theme"
    }
  },

  init() {
    const saved = localStorage.getItem('blockcommand_lang');
    if (saved && (saved === 'ar' || saved === 'en')) {
      this.currentLang = saved;
    } else {
      this.currentLang = 'ar'; // Default to Arabic
    }
    this.applyDirection();
  },

  t(key) {
    const dict = this.translations[this.currentLang] || this.translations['en'];
    return dict[key] || this.translations['en'][key] || key;
  },

  setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    this.currentLang = lang;
    localStorage.setItem('blockcommand_lang', lang);
    this.applyDirection();

    // Trigger re-render of active view
    if (window.Router) {
      Router.handleRoute();
    }
    this.updateStaticUI();
  },

  toggleLang() {
    this.setLang(this.currentLang === 'ar' ? 'en' : 'ar');
  },

  applyDirection() {
    const isRtl = this.currentLang === 'ar';
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', this.currentLang);
    document.body.classList.toggle('rtl-mode', isRtl);
  },

  updateStaticUI() {
    // Update static data-i18n elements across the page
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = this.t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', this.t(key));
      }
    });

    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      langToggleBtn.innerHTML = `<span>🌐</span> <span>${this.currentLang === 'ar' ? 'English' : 'العربية'}</span>`;
    }
  }
};

window.I18n = I18n;
