// nebuff — a tiny KDE Plasma desktop with an editor-style portfolio.
// No build step, no framework. Files live in the sidebar, open as tabs,
// and render as syntax-coloured markdown or JSON.
(function () {
  'use strict';

  /* ------------------------------------------------------------
     Content
     ------------------------------------------------------------ */

  var README_MD = [
    '# About',
    '',
    "Hi! I'm Nebuff (also Rumi / Asumi). I make silly things for the internet.",
    '',
    "I'm a programmer who writes Rust, Go, and JavaScript, and I like frontend design. I used to use C and Python a lot.",
    '',
    '## Currently building',
    '',
    '- Napture — a fast, lightweight browser for being silly on the internet.',
    '- Grimoire — a handwriting notebook for the jailbroken Kindle Scribe, with Gantan1998.',
    '',
    '## Elsewhere',
    '',
    '- GitHub: https://github.com/nebuff',
    '- Bluesky: https://bsky.app/profile/nebuff.bsky.social',
    '- Last.fm: https://www.last.fm/user/nebuff',
    '- pronouns.page: https://en.pronouns.page/@nebuff',
    '- Email: nebuff@proton.me',
    '',
    '---',
    '// Wallpaper: Scarlet Tree by axo1otl (CC BY-SA 4.0).'
  ].join('\n');

  var SKILLS_JSON = [
    '{',
    '  "top_skills": [',
    '    "Rust",',
    '    "Go",',
    '    "JavaScript",',
    '    "Linux",',
    '    "Frontend design"',
    '  ],',
    '  "languages": [',
    '    "Rust",',
    '    "Go",',
    '    "JavaScript",',
    '    "Python",',
    '    "C",',
    '    "HTML",',
    '    "CSS"',
    '  ],',
    '  "tools": [',
    '    "Node.js",',
    '    "Electron",',
    '    "Git",',
    '    "Docker",',
    '    "PostgreSQL",',
    '    "Lavalink"',
    '  ],',
    '  "interests": [',
    '    "Browsers",',
    '    "E-ink",',
    '    "UI design",',
    '    "Discord bots"',
    '  ]',
    '}'
  ].join('\n');

  var PROJECTS = [
    {
      slug: 'napture',
      title: 'Napture',
      file: 'napture.md',
      repo: 'https://github.com/nebuff/Napture',
      website: 'https://napture.xyz/',
      summary: 'A fast, lightweight, privacy-focused browser built for being silly on the internet.',
      markdown: [
        '# Napture',
        '',
        'A fast, lightweight, privacy-focused browser built for being silly on the internet.',
        '',
        '**Language:** JavaScript (Electron + Chromium)',
        '**Author:** Nebuff',
        '**Website:** https://napture.xyz/',
        '**Source:** https://github.com/nebuff/Napture',
        '',
        '## What it does',
        '',
        '- Fast browsing with a clean, customizable interface',
        '- Built-in tracker protection and ad blocking',
        '- Reader mode, tabs, and a YouTube downloader',
        '- Themes and an extensible architecture',
        '',
        '## Status',
        '',
        'Actively maintained. Bug reports, ideas, and pull requests are welcome.'
      ].join('\n')
    },
    {
      slug: 'grimoire-scribe',
      title: 'Grimoire Scribe',
      file: 'grimoire-scribe.md',
      repo: 'https://github.com/grimoire-notes/grimoire-scribe',
      with: 'Gantan1998',
      summary: 'A handwriting notebook for the jailbroken Kindle Scribe.',
      markdown: [
        '# Grimoire Scribe',
        '',
        'A handwriting notebook for the jailbroken Kindle Scribe. Not affiliated with Amazon.',
        '',
        '**Language:** Rust',
        '**Built with:** Gantan1998',
        '**Source:** https://github.com/grimoire-notes/grimoire-scribe',
        '',
        '## What it does',
        '',
        '- Lined, dotted, graph, and Cornell paper',
        '- Sheet music and guitar or bass tab',
        "- Nine pens tuned to the Scribe's pressure and tilt",
        '- Folders, PDF/PNG export, and local-first notebooks',
        '',
        '## Notes',
        '',
        'Free software under GPL-3.0. Also runs on Supernote Manta and Nomad.'
      ].join('\n')
    },
    {
      slug: 'gri-calc',
      title: 'Gri Calc',
      file: 'gri-calc.md',
      repo: 'https://github.com/grimoire-notes/gri-calc',
      summary: 'A calculator widget for Grimoire.',
      markdown: [
        '# Gri Calc',
        '',
        'A calculator widget for Grimoire.',
        '',
        '**Language:** Rust',
        '**Part of:** Grimoire Notes',
        '**Source:** https://github.com/grimoire-notes/gri-calc',
        '',
        '## What it does',
        '',
        '- A small calculator widget for Grimoire',
        '- Built for the Grimoire widget system'
      ].join('\n')
    },
    {
      slug: 'nebot',
      title: 'NEBOT',
      file: 'nebot.md',
      repo: 'https://github.com/nebuff/NEBOT',
      summary: 'A Discord bot with moderation, music, and other toys.',
      markdown: [
        '# NEBOT',
        '',
        'A Discord bot by Nebuff.',
        '',
        '**Language:** Python',
        '**Source:** https://github.com/nebuff/NEBOT',
        '',
        '## What it does',
        '',
        '- AutoMod, role management, and verification',
        '- Moderation tracking and warning ladders',
        '- Music playback with Lavalink v4',
        '- Plurality support, games, and server analytics',
        '',
        '## Stack',
        '',
        'Python, discord.py, Wavelink, PostgreSQL, Docker'
      ].join('\n')
    }
  ];

  var LINKS = [
    {
      id: 'github',
      label: 'GitHub',
      file: 'github.png',
      handle: '@nebuff',
      href: 'https://github.com/nebuff',
      favicon: '/assets/links/github.png',
      brand: '#e6edf3',
      brandBg: '#2d333b',
      brandBorder: '#454d57',
      external: true
    },
    {
      id: 'bluesky',
      label: 'Bluesky',
      file: 'bluesky.png',
      handle: '@nebuff.bsky.social',
      href: 'https://bsky.app/profile/nebuff.bsky.social',
      favicon: '/assets/links/bluesky.png',
      brand: '#5aa9f8',
      brandBg: '#182b40',
      brandBorder: '#2a4a6b',
      external: true
    },
    {
      id: 'lastfm',
      label: 'Last.fm',
      file: 'lastfm.png',
      handle: '/user/nebuff',
      href: 'https://www.last.fm/user/nebuff',
      favicon: '/assets/links/lastfm.png',
      brand: '#f05a5a',
      brandBg: '#3a1e21',
      brandBorder: '#5c2d32',
      external: true
    },
    {
      id: 'pronouns',
      label: 'pronouns.page',
      file: 'pronouns.png',
      handle: '/@nebuff',
      href: 'https://en.pronouns.page/@nebuff',
      favicon: '/assets/links/pronouns.png',
      brand: '#d95aa5',
      brandBg: '#2a2340',
      brandBorder: '#463a6b',
      external: true
    },
    {
      id: 'email',
      label: 'Email',
      file: 'email.png',
      handle: 'nebuff@proton.me',
      href: 'mailto:nebuff@proton.me',
      favicon: '/assets/links/email.png',
      brand: '#7c6cf5',
      brandBg: '#23233f',
      brandBorder: '#3c3a68',
      external: false
    }
  ];

  var NAV = [
    { id: 'projects', label: 'Projects', icon: 'folder', route: '/projects' },
    { id: 'skills', label: 'Skills', icon: 'code', route: '/skills' },
    { id: 'readme', label: 'About', icon: 'user', route: '/readme' },
    { id: 'links', label: 'Links', icon: 'globe', route: '/links/github' }
  ];

  /* ------------------------------------------------------------
     DOM handles + state
     ------------------------------------------------------------ */

  var desktop = document.getElementById('desktop');
  var winEl = document.getElementById('window');
  var titlebar = document.getElementById('titlebar');
  var activitybar = document.getElementById('activitybar');
  var sidebar = document.getElementById('sidebar');
  var sidebarBody = document.getElementById('sidebar-body');
  var sidebarScrim = document.getElementById('sidebar-scrim');
  var menuToggle = document.getElementById('menu-toggle');
  var tabstrip = document.getElementById('tabstrip');
  var editorContent = document.getElementById('editor-content');
  var editorAction = document.getElementById('editor-action');
  var statusFile = document.getElementById('status-file');
  var statusLang = document.getElementById('status-lang');
  var panelClock = document.getElementById('panel-clock');
  var panelLauncher = document.querySelector('.panel-launcher');
  var panelTask = document.getElementById('panel-task');
  var restorePill = document.getElementById('restore-pill');
  var winMin = document.getElementById('win-min');
  var winMax = document.getElementById('win-max');
  var winClose = document.getElementById('win-close');
  var panelTerminal = document.getElementById('panel-terminal');
  var panelNapture = document.getElementById('panel-napture');
  var restorePillTerminal = document.getElementById('restore-pill-terminal');
  var restorePillNapture = document.getElementById('restore-pill-napture');
  var terminalWindow = document.getElementById('terminal-window');
  var terminalTitlebar = document.getElementById('terminal-titlebar');
  var terminalWinMin = document.getElementById('terminal-win-min');
  var terminalWinMax = document.getElementById('terminal-win-max');
  var terminalWinClose = document.getElementById('terminal-win-close');
  var terminalHyfetch = document.getElementById('terminal-hyfetch');
  var terminalBody = document.getElementById('terminal-body');
  var naptureWindow = document.getElementById('napture-window');
  var naptureHeader = document.getElementById('napture-header');
  var naptureWinMin = document.getElementById('napture-win-min');
  var naptureWinMax = document.getElementById('napture-win-max');
  var naptureWinClose = document.getElementById('napture-win-close');
  var naptureViewport = document.getElementById('napture-viewport');
  var naptureLoading = document.getElementById('napture-loading');
  var naptureReload = document.getElementById('napture-reload');
  var naptureHome = document.getElementById('napture-home');
  var naptureTabGithub = document.getElementById('napture-tab-github');
  var naptureShortcutGithub = document.getElementById('napture-shortcut-github');

  var state = {
    tabs: [],
    activeId: null,
    expanded: { projects: true },
    sidebarOpen: false
  };

  /* ------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------ */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function icon(name, size, className, style) {
    var s = size || 16;
    return '<svg class="icon' + (className ? ' ' + className : '') + '" width="' + s + '" height="' + s + '"' +
      (style ? ' style="' + style + '"' : '') + ' aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

  function normalizeRoute(route) {
    if (!route) return '/';
    var r = String(route).split('?')[0].split('#')[0];
    if (r.charAt(0) !== '/') r = '/' + r;
    r = r.replace(/\/+$/, '');
    return r || '/';
  }

  function currentPath() {
    var p = location.pathname;
    if (p.slice(-11) === '/index.html') p = p.slice(0, -10);
    if (p.slice(-10) === '/404.html') p = p.slice(0, -9);
    if (p.charAt(0) !== '/') p = '/' + p;
    return normalizeRoute(p);
  }

  function activeTab() {
    for (var i = 0; i < state.tabs.length; i++) {
      if (state.tabs[i].id === state.activeId) return state.tabs[i];
    }
    return null;
  }

  function projectsOverviewMD() {
    var lines = ['# Projects', '', 'Things I make for fun and for the internet.', ''];
    PROJECTS.forEach(function (project, index) {
      lines.push('## ' + project.title);
      lines.push(project.summary);
      if (project.with) lines.push('Built with ' + project.with + '.');
      lines.push(project.repo);
      if (index < PROJECTS.length - 1) lines.push('');
    });
    return lines.join('\n');
  }

  /* ------------------------------------------------------------
     Routes + descriptors
     ------------------------------------------------------------ */

  function getDescriptor(route) {
    var r = normalizeRoute(route);
    if (r === '/') {
      return { id: 'welcome', label: 'Welcome', type: 'welcome', sectionId: null, route: '/', fileType: 'Welcome' };
    }

    var parts = r.replace(/^\/+|\/+$/g, '').split('/');

    if (parts[0] === 'readme' && parts.length === 1) {
      return {
        id: 'readme', label: 'README.md', type: 'file', sectionId: 'readme',
        route: '/readme', fileType: 'Markdown', icon: 'info', iconClass: 'file'
      };
    }

    if (parts[0] === 'skills' && parts.length === 1) {
      return {
        id: 'skills', label: 'skills.json', type: 'file', sectionId: 'skills',
        route: '/skills', fileType: 'JSON', icon: 'braces', iconClass: 'json'
      };
    }

    if (parts[0] === 'projects') {
      if (parts.length === 1) {
        return {
          id: 'projects', label: 'projects.md', type: 'overview', sectionId: 'projects',
          route: '/projects', fileType: 'Markdown', icon: 'file-text', iconClass: 'file'
        };
      }
      for (var i = 0; i < PROJECTS.length; i++) {
        if (PROJECTS[i].slug === parts[1]) {
          return {
            id: 'projects/' + PROJECTS[i].slug, label: PROJECTS[i].file, type: 'project',
            sectionId: 'projects', item: PROJECTS[i], route: '/projects/' + PROJECTS[i].slug,
            fileType: 'Markdown', icon: 'file-text', iconClass: 'file'
          };
        }
      }
    }

    if (parts[0] === 'links') {
      if (parts.length === 1) return getDescriptor('/links/github');
      for (var j = 0; j < LINKS.length; j++) {
        if (LINKS[j].id === parts[1]) {
          return {
            id: 'links/' + LINKS[j].id, label: LINKS[j].file, type: 'link',
            sectionId: 'links', item: LINKS[j], route: '/links/' + LINKS[j].id,
            fileType: 'PNG'
          };
        }
      }
    }

    return null;
  }

  function openRoute(route, opts) {
    opts = opts || {};
    var desc = getDescriptor(route);
    if (!desc) desc = getDescriptor('/');

    if (desc.type === 'welcome') {
      state.activeId = null;
    } else {
      var tab = null;
      for (var i = 0; i < state.tabs.length; i++) {
        if (state.tabs[i].id === desc.id) { tab = state.tabs[i]; break; }
      }
      if (!tab) {
        tab = desc;
        state.tabs.push(tab);
      }
      state.activeId = tab.id;
      if (desc.type === 'project') state.expanded.projects = true;
      if (desc.type === 'link') state.expanded.links = true;
    }

    if (opts.replace) {
      history.replaceState({}, '', desc.route);
    } else if (opts.push !== false && location.pathname !== desc.route) {
      history.pushState({}, '', desc.route);
    }

    closeSidebar();
    render();
  }

  function closeTab(id) {
    var index = -1;
    for (var i = 0; i < state.tabs.length; i++) {
      if (state.tabs[i].id === id) { index = i; break; }
    }
    if (index === -1) return;

    var wasActive = state.activeId === id;
    state.tabs.splice(index, 1);

    if (wasActive) {
      var next = state.tabs[index] || state.tabs[index - 1] || null;
      state.activeId = next ? next.id : null;
      var route = next ? next.route : '/';
      if (location.pathname !== route) history.pushState({}, '', route);
    }
    render();
  }

  /* ------------------------------------------------------------
     Syntax highlighting
     ------------------------------------------------------------ */

  function highlightInline(raw) {
    var re = /(`[^`]+`|\*\*[^*]+\*\*|https?:\/\/[^\s)]*[^\s).,;:]|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;
    var out = '';
    var last = 0;
    var match;
    while ((match = re.exec(raw))) {
      out += esc(raw.slice(last, match.index));
      var token = match[0];
      if (token.charAt(0) === '`') {
        out += '<span class="tok-string">' + esc(token) + '</span>';
      } else if (token.slice(0, 2) === '**') {
        out += '<span class="tok-keyword">' + esc(token) + '</span>';
      } else if (token.slice(0, 4) === 'http') {
        out += '<a class="code-link" href="' + esc(token) + '" target="_blank" rel="noopener">' + esc(token) + '</a>';
      } else {
        out += '<a class="code-link" href="mailto:' + esc(token) + '">' + esc(token) + '</a>';
      }
      last = match.index + token.length;
    }
    out += esc(raw.slice(last));
    return out;
  }

  function highlightMarkdownLine(line) {
    if (!line.trim()) return '&nbsp;';

    if (/^---+\s*$/.test(line)) {
      return '<span class="tok-muted">' + esc(line) + '</span>';
    }

    var match = line.match(/^(#{1,6})\s+(.*)$/);
    if (match) {
      return '<span class="tok-heading">' + esc(match[1]) + ' ' + highlightInline(match[2]) + '</span>';
    }

    match = line.match(/^(\s*[-*])\s+(.*)$/);
    if (match) {
      return '<span class="tok-keyword">' + esc(match[1]) + '</span> ' + highlightInline(match[2]);
    }

    match = line.match(/^(\s*>\s+)(.*)$/);
    if (match) {
      return '<span class="tok-comment">' + esc(match[1]) + highlightInline(match[2]) + '</span>';
    }

    if (/^\s*\/\//.test(line)) {
      return '<span class="tok-comment">' + esc(line) + '</span>';
    }

    return highlightInline(line);
  }

  function highlightJsonLine(line) {
    if (!line) return '&nbsp;';
    var re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;
    var out = '';
    var last = 0;
    var match;
    while ((match = re.exec(line))) {
      out += esc(line.slice(last, match.index));
      if (match[1]) {
        if (match[2]) {
          out += '<span class="tok-property">' + esc(match[1]) + '</span>' + esc(match[2]);
        } else {
          out += '<span class="tok-string">' + esc(match[1]) + '</span>';
        }
      } else if (match[3]) {
        out += '<span class="tok-keyword">' + esc(match[3]) + '</span>';
      } else if (match[4]) {
        out += '<span class="tok-number">' + esc(match[4]) + '</span>';
      }
      last = match.index + match[0].length;
    }
    out += esc(line.slice(last));
    return out || '&nbsp;';
  }

  function codeView(text, language) {
    var lines = text.split('\n');
    var html = '';
    for (var i = 0; i < lines.length; i++) {
      var content = language === 'json' ? highlightJsonLine(lines[i]) : highlightMarkdownLine(lines[i]);
      html += '<div class="code-line"><span class="code-line__number" aria-hidden="true">' + (i + 1) +
        '</span><span class="code-line__text">' + content + '</span></div>';
    }
    return '<div class="code-view" role="region" aria-label="File contents"><div class="code-view__lines">' + html + '</div></div>';
  }

  /* ------------------------------------------------------------
     Views
     ------------------------------------------------------------ */

  function welcomeView() {
    var start = [
      { route: '/readme', icon: 'user', label: 'About Me...' },
      { route: '/projects', icon: 'folder-open', label: 'View Projects...' },
      { route: '/skills', icon: 'code', label: 'View Skills...' },
      { route: '/links/github', icon: 'globe', label: 'Find Me Online...' }
    ];
    var quick = [
      { route: '/readme', icon: 'info', cls: 'md', label: 'README.md' },
      { route: '/projects', icon: 'file-text', cls: 'md', label: 'projects.md' },
      { route: '/projects/napture', icon: 'file-text', cls: 'md', label: 'napture.md' },
      { route: '/skills', icon: 'braces', cls: 'json', label: 'skills.json' }
    ];

    var startHtml = start.map(function (item) {
      return '<button type="button" class="welcome__item welcome__item--start" data-route="' + item.route + '">' +
        icon(item.icon, 16) + '<span>' + esc(item.label) + '</span></button>';
    }).join('');

    var quickHtml = quick.map(function (item) {
      return '<button type="button" class="welcome__item welcome__item--quick" data-route="' + item.route + '">' +
        icon(item.icon, 16, 'welcome__item-icon--' + item.cls) + '<span>' + esc(item.label) + '</span></button>';
    }).join('');

    return '<div class="welcome"><div class="welcome__inner">' +
      '<div class="welcome__hero">' +
        '<div class="welcome__avatar-wrap">' +
          '<img class="welcome__avatar" src="/assets/pfp.jpg" alt="Nebuff profile picture" width="112" height="112">' +
        '</div>' +
        '<div>' +
          '<p class="welcome__eyebrow">こんにちは · welcome</p>' +
          '<h1 class="welcome__title">nebuff</h1>' +
          '<p class="welcome__subtitle">making silly things for the internet ♡</p>' +
        '</div>' +
      '</div>' +
      '<div class="welcome__columns">' +
        '<section><h2 class="welcome__heading">Start</h2><div class="welcome__list">' + startHtml + '</div></section>' +
        '<section><h2 class="welcome__heading">Quick Access</h2><div class="welcome__list">' + quickHtml + '</div></section>' +
      '</div>' +
      '<div class="welcome__footer"><p>' +
        '<span class="only-desktop">Use the activity bar on the left to navigate through different sections, or click any item above to get started.</span>' +
        '<span class="only-mobile">Tap the menu button to navigate, or tap any item above to get started.</span>' +
      '</p></div>' +
    '</div></div>';
  }

  function linkView(item) {
    var external = item.external ? ' target="_blank" rel="noopener me"' : '';
    var cta = item.external ? 'Open in a new window' : 'Send an email';
    var style = '--brand:' + item.brand + ';--brand-bg:' + item.brandBg + ';--brand-border:' + item.brandBorder;
    return '<div class="link-view">' +
      '<div class="link-view__art" style="' + style + '"><img class="link-view__favicon" src="' + esc(item.favicon) + '" alt="" width="84" height="84"></div>' +
      '<div><h1 class="link-view__name">' + esc(item.label) + '</h1>' +
      '<p class="link-view__handle">' + esc(item.handle) + '</p></div>' +
      '<a class="link-view__open" href="' + esc(item.href) + '"' + external + '>' +
        esc(cta) + icon('external', 14) +
      '</a>' +
    '</div>';
  }

  /* ------------------------------------------------------------
     Renderers
     ------------------------------------------------------------ */

  function renderActivity() {
    var active = activeTab();
    var section = active ? active.sectionId : null;
    var html = NAV.map(function (item) {
      var isActive = section === item.id;
      return '<button type="button" class="activitybar__button' + (isActive ? ' is-active' : '') +
        '" data-section="' + item.id + '" title="' + esc(item.label) + '" aria-label="' + esc(item.label) + '"' +
        (isActive ? ' aria-current="page"' : '') + '>' + icon(item.icon, 24) + '</button>';
    }).join('');

    html += '<div class="activitybar__spacer"></div>' +
      '<a class="activitybar__button activitybar__external" href="https://github.com/nebuff" target="_blank" rel="noopener me" title="GitHub" aria-label="GitHub">' +
      icon('github', 22) + '</a>';

    activitybar.innerHTML = html;
  }

  function renderSidebar() {
    var active = activeTab();
    var activeId = active ? active.id : null;
    var linksOpen = !!state.expanded.links;
    var projectsOpen = !!state.expanded.projects;
    var linksActive = active && active.sectionId === 'links';
    var projectsActive = active && active.sectionId === 'projects';

    var linksChildren = LINKS.map(function (link) {
      var id = 'links/' + link.id;
      var isActive = activeId === id;
      return '<button type="button" class="explorer__row' + (isActive ? ' is-active' : '') +
        '" data-route="/links/' + link.id + '"' + (isActive ? ' aria-current="page"' : '') + '>' +
        '<img class="explorer__favicon" src="' + esc(link.favicon) + '" alt="" width="15" height="15">' +
        '<span class="explorer__label">' + esc(link.file) + '</span></button>';
    }).join('');

    var projectChildren = PROJECTS.map(function (project) {
      var id = 'projects/' + project.slug;
      var isActive = activeId === id;
      return '<button type="button" class="explorer__row' + (isActive ? ' is-active' : '') +
        '" data-route="/projects/' + project.slug + '"' + (isActive ? ' aria-current="page"' : '') + '>' +
        icon('file-text', 15, 'explorer__icon--file') +
        '<span class="explorer__label">' + esc(project.file) + '</span></button>';
    }).join('');

    var html = '';
    html += '<div class="explorer__group">' +
      '<button type="button" class="explorer__row explorer__row--folder' + (linksActive ? ' is-active-folder' : '') +
      '" data-folder="links" aria-expanded="' + linksOpen + '">' +
        icon(linksOpen ? 'chevron-down' : 'chevron-right', 13, 'explorer__chevron') +
        icon(linksOpen ? 'folder-open' : 'folder', 15, 'explorer__icon--folder') +
        '<span class="explorer__label">links</span>' +
      '</button>' +
      '<div class="explorer__children"' + (linksOpen ? '' : ' hidden') + '>' + linksChildren + '</div>' +
    '</div>';

    html += '<div class="explorer__group">' +
      '<button type="button" class="explorer__row explorer__row--folder' + (projectsActive ? ' is-active-folder' : '') +
      '" data-folder="projects" aria-expanded="' + projectsOpen + '">' +
        icon(projectsOpen ? 'chevron-down' : 'chevron-right', 13, 'explorer__chevron') +
        icon(projectsOpen ? 'folder-open' : 'folder', 15, 'explorer__icon--folder') +
        '<span class="explorer__label">projects</span>' +
      '</button>' +
      '<div class="explorer__children"' + (projectsOpen ? '' : ' hidden') + '>' + projectChildren + '</div>' +
    '</div>';

    html += '<button type="button" class="explorer__row' + (activeId === 'readme' ? ' is-active' : '') +
      '" data-route="/readme"' + (activeId === 'readme' ? ' aria-current="page"' : '') + '>' +
      icon('info', 15, 'explorer__icon--file') +
      '<span class="explorer__label">README.md</span></button>';

    html += '<button type="button" class="explorer__row' + (activeId === 'skills' ? ' is-active' : '') +
      '" data-route="/skills"' + (activeId === 'skills' ? ' aria-current="page"' : '') + '>' +
      icon('braces', 15, 'explorer__icon--json') +
      '<span class="explorer__label">skills.json</span></button>';

    sidebarBody.innerHTML = html;
  }

  function renderTabs() {
    var active = activeTab();
    var html = '';

    if (!active) {
      html += '<div class="tab tab--welcome is-active" role="tab" aria-selected="true">' +
        '<img class="tab__icon tab__icon--logo" src="/assets/pfp.jpg" alt="" width="15" height="15">' +
        '<span class="tab__label">Welcome</span></div>';
    }

    state.tabs.forEach(function (tab) {
      var isActive = active && active.id === tab.id;
      var tabIcon;
      if (tab.type === 'link') {
        tabIcon = '<img class="tab__icon tab__icon--favicon" src="' + esc(tab.item.favicon) + '" alt="" width="14" height="14">';
      } else {
        tabIcon = icon(tab.icon || 'file-text', 14, 'tab__icon tab__icon--' + (tab.iconClass || 'file'));
      }
      html += '<div class="tab' + (isActive ? ' is-active' : '') + '" role="tab" tabindex="0" aria-selected="' +
        (isActive ? 'true' : 'false') + '" data-tab-id="' + esc(tab.id) + '">' +
        tabIcon +
        '<span class="tab__label">' + esc(tab.label) + '</span>' +
        '<button type="button" class="tab__close" data-close-tab="' + esc(tab.id) + '" aria-label="Close ' + esc(tab.label) + '">' +
        icon('close', 12) + '</button></div>';
    });

    tabstrip.innerHTML = html;
  }

  function renderEditor() {
    var active = activeTab();
    var html = '';

    if (!active) {
      html = welcomeView();
    } else if (active.type === 'file' && active.sectionId === 'readme') {
      html = codeView(README_MD, 'md');
    } else if (active.type === 'file' && active.sectionId === 'skills') {
      html = codeView(SKILLS_JSON, 'json');
    } else if (active.type === 'overview') {
      html = codeView(projectsOverviewMD(), 'md');
    } else if (active.type === 'project') {
      html = codeView(active.item.markdown, 'md');
    } else if (active.type === 'link') {
      html = linkView(active.item);
    }

    editorContent.innerHTML = html;
    editorContent.scrollTop = 0;

    if (active && active.type === 'project') {
      editorAction.hidden = false;
      editorAction.href = active.item.repo;
      editorAction.target = '_blank';
      editorAction.rel = 'noopener noreferrer';
      editorAction.innerHTML = icon('external', 13) + '<span>Open on GitHub</span>';
    } else {
      editorAction.hidden = true;
      editorAction.removeAttribute('href');
      editorAction.removeAttribute('target');
      editorAction.removeAttribute('rel');
      editorAction.innerHTML = '';
    }

    statusFile.textContent = active ? active.label : 'Welcome';
    statusLang.textContent = active ? active.fileType : 'Welcome';

    var title = 'nebuff ♡';
    if (active) {
      if (active.type === 'project') title = active.item.title + ' — nebuff';
      else if (active.type === 'link') title = active.item.label + ' — nebuff';
      else title = active.label + ' — nebuff';
    }
    document.title = title;
  }

  function render() {
    renderActivity();
    renderSidebar();
    renderTabs();
    renderEditor();
  }

  /* ------------------------------------------------------------
     Mobile drawer
     ------------------------------------------------------------ */

  function openSidebar() {
    state.sidebarOpen = true;
    sidebar.classList.add('is-open');
    sidebarScrim.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation');
  }

  function closeSidebar() {
    if (!state.sidebarOpen) return;
    state.sidebarOpen = false;
    sidebar.classList.remove('is-open');
    sidebarScrim.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }

  menuToggle.addEventListener('click', function () {
    if (state.sidebarOpen) closeSidebar();
    else openSidebar();
  });

  sidebarScrim.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeSidebar();
  });

  /* ------------------------------------------------------------
     Window manager: drag, minimize, maximize, close, focus
     ------------------------------------------------------------ */

  var drag = {
    active: false,
    pointerId: null,
    win: null,
    bar: null,
    startX: 0,
    startY: 0,
    originLeft: 0,
    originTop: 0,
    width: 0,
    height: 0,
    desktopWidth: 0,
    desktopHeight: 0
  };

  var windows = {};
  var windowOrder = ['portfolio'];
  var activeWindowKey = 'portfolio';

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function isMobile() {
    return window.matchMedia('(max-width: 767.98px)').matches;
  }

  function applyGeometry(w, geometry) {
    w.el.classList.add('is-floating');
    w.el.style.left = geometry.left + 'px';
    w.el.style.top = geometry.top + 'px';
    w.el.style.width = geometry.width + 'px';
    w.el.style.height = geometry.height + 'px';
    w.floating = true;
  }

  function clearGeometry(w) {
    w.el.classList.remove('is-floating', 'is-maximized');
    w.el.style.left = '';
    w.el.style.top = '';
    w.el.style.width = '';
    w.el.style.height = '';
    w.floating = false;
  }

  function portfolioGeometry() {
    var desktopRect = desktop.getBoundingClientRect();
    var width = Math.min(1400, Math.max(320, desktopRect.width - 48));
    var height = Math.max(360, desktopRect.height - 80);
    return {
      left: Math.round((desktopRect.width - width) / 2),
      top: 56,
      width: width,
      height: height
    };
  }

  function terminalGeometry() {
    var desktopRect = desktop.getBoundingClientRect();
    var width = Math.min(1040, Math.max(320, desktopRect.width - 48));
    var height = Math.min(710, Math.max(360, desktopRect.height - 130));
    return {
      left: Math.round((desktopRect.width - width) / 2),
      top: Math.max(56, Math.round((desktopRect.height - height) / 2)),
      width: width,
      height: height
    };
  }

  function naptureGeometry() {
    var desktopRect = desktop.getBoundingClientRect();
    var width = Math.min(1240, Math.max(320, desktopRect.width - 40));
    var height = Math.min(820, Math.max(360, desktopRect.height - 112));
    return {
      left: Math.round((desktopRect.width - width) / 2),
      top: Math.max(56, Math.round((desktopRect.height - height) / 2) - 4),
      width: width,
      height: height
    };
  }

  function resetGeometry(w) {
    w.maximized = false;
    w.savedGeometry = null;
    if (w.flowDefault || isMobile()) {
      clearGeometry(w);
    } else {
      applyGeometry(w, w.defaultGeometry());
    }
  }

  function stackWindows() {
    var z = 5;
    windowOrder.forEach(function (orderKey) {
      var win = windows[orderKey];
      if (win && win.status === 'normal') {
        win.el.style.zIndex = String(z);
        z += 1;
      }
    });
  }

  function updateWindowChrome() {
    Object.keys(windows).forEach(function (key) {
      var w = windows[key];
      var hidden = w.status !== 'normal';
      w.el.classList.toggle('is-minimized', w.status === 'minimized');
      w.el.classList.toggle('is-closed', w.status === 'closed');
      w.el.classList.toggle('is-maximized', w.maximized && !hidden);
      w.el.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      if ('inert' in w.el) w.el.inert = hidden;

      if (w.task) {
        w.task.classList.toggle('is-inactive', hidden);
        w.task.classList.toggle('is-open', !hidden);
        w.task.classList.toggle('is-active', !hidden && activeWindowKey === key);
        w.task.setAttribute('aria-pressed', hidden ? 'false' : 'true');
      }

      if (w.pill) {
        w.pill.hidden = !hidden || (!w.everOpened && !w.alwaysPill);
      }

      if (w.maxBtn) {
        var label = w.maximized ? 'Restore' : 'Maximize';
        w.maxBtn.title = label;
        w.maxBtn.setAttribute('aria-label', label + ' ' + w.label);
        w.maxBtn.innerHTML = '<svg class="icon" width="12" height="12" aria-hidden="true"><use href="#i-' +
          (w.maximized ? 'restore' : 'maximize') + '"></use></svg>';
      }
    });
  }

  function focusWindow(key) {
    var w = windows[key];
    if (!w || w.status !== 'normal') return;
    activeWindowKey = key;
    var index = windowOrder.indexOf(key);
    if (index !== -1) windowOrder.splice(index, 1);
    windowOrder.push(key);
    stackWindows();
    updateWindowChrome();
  }

  function focusNextWindow() {
    activeWindowKey = null;
    for (var i = windowOrder.length - 1; i >= 0; i--) {
      var candidate = windows[windowOrder[i]];
      if (candidate && candidate.status === 'normal') {
        activeWindowKey = candidate.key;
        break;
      }
    }
    stackWindows();
    updateWindowChrome();
  }

  function minimizeWindow(key) {
    var w = windows[key];
    if (!w || w.status !== 'normal') return;
    w.status = 'minimized';
    if (activeWindowKey === key) focusNextWindow();
    else updateWindowChrome();
  }

  function closeWindow(key) {
    var w = windows[key];
    if (!w || w.status !== 'normal') return;
    w.status = 'closed';
    if (activeWindowKey === key) focusNextWindow();
    else updateWindowChrome();
  }

  function restoreWindow(key) {
    var w = windows[key];
    if (!w || w.status === 'normal') return;
    var wasClosed = w.status === 'closed';
    if (wasClosed) {
      resetGeometry(w);
      if (w.onOpenFromClosed) w.onOpenFromClosed();
    }
    w.status = 'normal';
    w.everOpened = true;
    focusWindow(key);
  }

  function toggleWindowFromTask(key) {
    var w = windows[key];
    if (!w) return;
    if (w.status !== 'normal') {
      restoreWindow(key);
    } else if (activeWindowKey === key) {
      minimizeWindow(key);
    } else {
      focusWindow(key);
    }
  }

  function toggleMaximize(key) {
    var w = windows[key];
    if (!w || w.status !== 'normal') return;
    var desktopRect = desktop.getBoundingClientRect();

    if (w.maximized) {
      var saved = w.savedGeometry;
      w.maximized = false;
      w.el.classList.remove('is-maximized');
      if (saved) {
        applyGeometry(w, {
          left: clamp(saved.left, 120 - saved.width, Math.max(120 - saved.width, desktopRect.width - 120)),
          top: clamp(saved.top, 48, Math.max(48, desktopRect.height - 36)),
          width: saved.width,
          height: saved.height
        });
      } else if (w.flowDefault) {
        clearGeometry(w);
      } else {
        applyGeometry(w, w.defaultGeometry());
      }
      w.savedGeometry = null;
      updateWindowChrome();
      return;
    }

    if (w.floating) {
      w.savedGeometry = {
        left: parseFloat(w.el.style.left) || 0,
        top: parseFloat(w.el.style.top) || 0,
        width: parseFloat(w.el.style.width) || w.el.offsetWidth,
        height: parseFloat(w.el.style.height) || w.el.offsetHeight
      };
    } else {
      w.savedGeometry = w.flowDefault ? null : w.defaultGeometry();
    }

    clearGeometry(w);
    w.maximized = true;
    w.el.classList.add('is-maximized');
    updateWindowChrome();
  }

  function onTitlebarPointerDown(event) {
    var bar = event.currentTarget;
    var key = bar.getAttribute('data-window');
    var w = windows[key];
    if (!w || w.status !== 'normal') return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('button, a, .win-btn, [data-no-drag], input, textarea, select, .napture-address, .napture-tab')) return;
    if (event.detail > 1) return;
    if (isMobile()) return;

    focusWindow(key);
    var desktopRect = desktop.getBoundingClientRect();
    var rect = w.el.getBoundingClientRect();

    if (w.maximized) {
      var geometry = w.savedGeometry || w.defaultGeometry();
      var titlebarRect = bar.getBoundingClientRect();
      var ratioX = rect.width ? (event.clientX - rect.left) / rect.width : 0.5;
      var grabY = clamp(event.clientY - titlebarRect.top, 0, titlebarRect.height);
      var newLeft = (event.clientX - desktopRect.left) - ratioX * geometry.width;
      var newTop = (event.clientY - desktopRect.top) - grabY;

      w.maximized = false;
      w.savedGeometry = null;
      w.el.classList.remove('is-maximized');
      applyGeometry(w, {
        left: clamp(newLeft, 120 - geometry.width, Math.max(120 - geometry.width, desktopRect.width - 120)),
        top: clamp(newTop, 48, Math.max(48, desktopRect.height - 36)),
        width: geometry.width,
        height: geometry.height
      });
      updateWindowChrome();
      rect = w.el.getBoundingClientRect();
    } else if (!w.floating) {
      applyGeometry(w, {
        left: rect.left - desktopRect.left,
        top: rect.top - desktopRect.top,
        width: rect.width,
        height: rect.height
      });
    }

    event.preventDefault();
    drag.active = true;
    drag.pointerId = event.pointerId;
    drag.win = w;
    drag.bar = bar;
    drag.startX = event.clientX;
    drag.startY = event.clientY;
    drag.originLeft = parseFloat(w.el.style.left) || 0;
    drag.originTop = parseFloat(w.el.style.top) || 0;
    drag.width = parseFloat(w.el.style.width) || rect.width;
    drag.height = parseFloat(w.el.style.height) || rect.height;
    drag.desktopWidth = desktopRect.width;
    drag.desktopHeight = desktopRect.height;

    w.el.classList.add('is-dragging');
    document.body.classList.add('is-dragging');
    try { bar.setPointerCapture(event.pointerId); } catch (error) {}
    window.addEventListener('pointermove', onDragMove, { passive: false });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  function onDragMove(event) {
    if (!drag.active || event.pointerId !== drag.pointerId || !drag.win) return;
    event.preventDefault();
    var dx = event.clientX - drag.startX;
    var dy = event.clientY - drag.startY;
    var left = clamp(drag.originLeft + dx, 120 - drag.width, Math.max(120 - drag.width, drag.desktopWidth - 120));
    var top = clamp(drag.originTop + dy, 48, Math.max(48, drag.desktopHeight - 36));
    drag.win.el.style.left = left + 'px';
    drag.win.el.style.top = top + 'px';
  }

  function endDrag(event) {
    if (!drag.active) return;
    if (event && event.pointerId !== undefined && drag.pointerId !== null && event.pointerId !== drag.pointerId) return;
    drag.active = false;
    if (drag.win) drag.win.el.classList.remove('is-dragging');
    document.body.classList.remove('is-dragging');
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
    if (drag.pointerId !== null && drag.bar) {
      try { drag.bar.releasePointerCapture(drag.pointerId); } catch (error) {}
    }
    drag.pointerId = null;
    drag.win = null;
    drag.bar = null;
  }

  function onTitlebarDoubleClick(event) {
    if (event.target.closest('button, a, .win-btn, [data-no-drag], input, textarea, select, .napture-address, .napture-tab')) return;
    if (isMobile()) return;
    var key = event.currentTarget.getAttribute('data-window');
    toggleMaximize(key);
  }

  /* Terminal + Napture content */

  if (terminalHyfetch && window.NEBUFF_HYFETCH_HTML) {
    terminalHyfetch.innerHTML = window.NEBUFF_HYFETCH_HTML;
  }

  var naptureLoadTimer = null;

  function loadNapturePage(toTop) {
    if (!naptureViewport) return;
    if (toTop !== false) naptureViewport.scrollTop = 0;
    if (naptureLoading) {
      naptureLoading.classList.remove('is-loading');
      void naptureLoading.offsetWidth;
      naptureLoading.classList.add('is-loading');
    }
    window.clearTimeout(naptureLoadTimer);
    naptureLoadTimer = window.setTimeout(function () {
      if (naptureLoading) naptureLoading.classList.remove('is-loading');
    }, 700);
  }

  function resetNapture() {
    if (naptureViewport) naptureViewport.scrollTop = 0;
    loadNapturePage(false);
  }

  if (naptureReload) naptureReload.addEventListener('click', function () { loadNapturePage(true); });
  if (naptureHome) naptureHome.addEventListener('click', function () { loadNapturePage(true); });
  if (naptureTabGithub) naptureTabGithub.addEventListener('click', function () { loadNapturePage(true); });
  if (naptureShortcutGithub) naptureShortcutGithub.addEventListener('click', function () { loadNapturePage(true); });

  function registerWindow(key, opts) {
    var w = {
      key: key,
      el: opts.el,
      titlebar: opts.titlebar,
      minBtn: opts.minBtn,
      maxBtn: opts.maxBtn,
      closeBtn: opts.closeBtn,
      task: opts.task,
      pill: opts.pill,
      status: opts.status || 'closed',
      maximized: false,
      floating: !!opts.floating,
      savedGeometry: null,
      flowDefault: !!opts.flowDefault,
      defaultGeometry: opts.defaultGeometry,
      onOpenFromClosed: opts.onOpenFromClosed || null,
      label: opts.label || key,
      alwaysPill: !!opts.alwaysPill,
      everOpened: !!opts.everOpened
    };
    windows[key] = w;

    if (w.titlebar) {
      w.titlebar.addEventListener('pointerdown', onTitlebarPointerDown);
      w.titlebar.addEventListener('dblclick', onTitlebarDoubleClick);
    }
    if (w.minBtn) w.minBtn.addEventListener('click', function () { minimizeWindow(key); });
    if (w.maxBtn) w.maxBtn.addEventListener('click', function () { toggleMaximize(key); });
    if (w.closeBtn) w.closeBtn.addEventListener('click', function () { closeWindow(key); });
    if (w.task) w.task.addEventListener('click', function () { toggleWindowFromTask(key); });
    if (w.pill) w.pill.addEventListener('click', function () { restoreWindow(key); });
    w.el.addEventListener('pointerdown', function () {
      if (w.status === 'normal') focusWindow(key);
    });
    return w;
  }

  registerWindow('portfolio', {
    el: winEl,
    titlebar: titlebar,
    minBtn: winMin,
    maxBtn: winMax,
    closeBtn: winClose,
    task: panelTask,
    pill: restorePill,
    status: 'normal',
    flowDefault: true,
    defaultGeometry: portfolioGeometry,
    label: 'window',
    alwaysPill: true,
    everOpened: true,
    onOpenFromClosed: function () {
      state.tabs = [];
      state.activeId = null;
      state.expanded = { projects: true };
      if (location.pathname !== '/') history.replaceState({}, '', '/');
      render();
    }
  });

  registerWindow('terminal', {
    el: terminalWindow,
    titlebar: terminalTitlebar,
    minBtn: terminalWinMin,
    maxBtn: terminalWinMax,
    closeBtn: terminalWinClose,
    task: panelTerminal,
    pill: restorePillTerminal,
    status: 'closed',
    floating: true,
    flowDefault: false,
    defaultGeometry: terminalGeometry,
    label: 'terminal',
    onOpenFromClosed: function () {
      if (terminalBody) terminalBody.scrollTop = 0;
    }
  });

  registerWindow('napture', {
    el: naptureWindow,
    titlebar: naptureHeader,
    minBtn: naptureWinMin,
    maxBtn: naptureWinMax,
    closeBtn: naptureWinClose,
    task: panelNapture,
    pill: restorePillNapture,
    status: 'closed',
    floating: true,
    flowDefault: false,
    defaultGeometry: naptureGeometry,
    label: 'Napture Browser',
    onOpenFromClosed: function () { resetNapture(); }
  });

  focusWindow('portfolio');

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) {
      closeSidebar();
      var desktopRect = desktop.getBoundingClientRect();
      Object.keys(windows).forEach(function (key) {
        var w = windows[key];
        if (!w.flowDefault && !w.floating && !w.maximized && !isMobile()) {
          applyGeometry(w, w.defaultGeometry());
        }
        if (w.status === 'normal' && w.floating && !w.maximized) {
          var width = parseFloat(w.el.style.width) || w.el.offsetWidth;
          var height = parseFloat(w.el.style.height) || w.el.offsetHeight;
          w.el.style.left = clamp(parseFloat(w.el.style.left) || 0, 120 - width, Math.max(120 - width, desktopRect.width - 120)) + 'px';
          w.el.style.top = clamp(parseFloat(w.el.style.top) || 0, 48, Math.max(48, desktopRect.height - 36)) + 'px';
        }
      });
    } else {
      endDrag();
      Object.keys(windows).forEach(function (key) {
        var w = windows[key];
        if (w.floating || w.maximized) {
          clearGeometry(w);
          w.maximized = false;
          w.savedGeometry = null;
        }
      });
      updateWindowChrome();
    }
  });

  if (panelLauncher) {
    panelLauncher.addEventListener('click', function () {
      if (windows.portfolio.status !== 'normal') restoreWindow('portfolio');
      else focusWindow('portfolio');
    });
  }

  /* ------------------------------------------------------------
     Events
     ------------------------------------------------------------ */

  document.addEventListener('click', function (event) {
    var routeEl = event.target.closest('[data-route]');
    if (!routeEl) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    openRoute(routeEl.getAttribute('data-route'));
  });

  activitybar.addEventListener('click', function (event) {
    var button = event.target.closest('[data-section]');
    if (!button) return;
    var id = button.getAttribute('data-section');
    var active = activeTab();

    if (id === 'links' && active && active.sectionId === 'links') {
      state.expanded.links = !state.expanded.links;
      renderSidebar();
      return;
    }

    if (id === 'links') state.expanded.links = true;
    for (var i = 0; i < NAV.length; i++) {
      if (NAV[i].id === id) {
        openRoute(NAV[i].route);
        return;
      }
    }
  });

  sidebarBody.addEventListener('click', function (event) {
    var folder = event.target.closest('[data-folder]');
    if (!folder) return;
    var id = folder.getAttribute('data-folder');
    state.expanded[id] = !state.expanded[id];
    renderSidebar();
  });

  tabstrip.addEventListener('click', function (event) {
    var closeBtn = event.target.closest('[data-close-tab]');
    if (closeBtn) {
      event.stopPropagation();
      closeTab(closeBtn.getAttribute('data-close-tab'));
      return;
    }
    var tabEl = event.target.closest('[data-tab-id]');
    if (!tabEl) return;
    var id = tabEl.getAttribute('data-tab-id');
    for (var i = 0; i < state.tabs.length; i++) {
      if (state.tabs[i].id === id) {
        openRoute(state.tabs[i].route);
        return;
      }
    }
  });

  tabstrip.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    var tabEl = event.target.closest('[data-tab-id]');
    if (!tabEl || event.target !== tabEl) return;
    event.preventDefault();
    var id = tabEl.getAttribute('data-tab-id');
    for (var i = 0; i < state.tabs.length; i++) {
      if (state.tabs[i].id === id) {
        openRoute(state.tabs[i].route);
        return;
      }
    }
  });

  window.addEventListener('popstate', function () {
    openRoute(currentPath(), { push: false });
  });

  /* ------------------------------------------------------------
     KDE panel clock
     ------------------------------------------------------------ */

  function updateClock() {
    if (!panelClock) return;
    var now = new Date();
    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    panelClock.textContent = days[now.getDay()] + ' ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + hh + ':' + mm;
    panelClock.setAttribute('datetime', now.toISOString());
  }

  updateClock();
  window.setInterval(updateClock, 15000);

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */

  updateWindowChrome();
  openRoute(currentPath(), { push: false, replace: true });
})();
