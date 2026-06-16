/* Balancer Toolkit — shared top nav, injected into every tool page.
   Served from https://marcusblabs.github.io/toolkit-nav.js
   Update the ITEMS list here once; every page picks it up (≤10 min CDN cache).
   Progressive enhancement: if this script fails to load, pages work unchanged. */
(function () {
  if (document.getElementById('bt-nav')) return;

  var ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5"/><path d="M6 9.5V19h12V9.5"/><path d="M10 19v-5h4v5"/>',
    robot: '<rect x="5" y="8" width="14" height="10" rx="2"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1"/><circle cx="9.5" cy="12.5" r=".6" fill="currentColor"/><circle cx="14.5" cy="12.5" r=".6" fill="currentColor"/><path d="M9.5 15.5h5"/>',
    droplet: '<path d="M12 4c3 4.2 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0C6.5 11 9 8.2 12 4z"/>',
    bars: '<path d="M5 19V12"/><path d="M10 19V7"/><path d="M15 19v-9"/><path d="M20 19V5"/>',
    wallet: '<rect x="4" y="7" width="16" height="12" rx="2"/><path d="M4 10h16"/><circle cx="16.5" cy="14.5" r=".8" fill="currentColor"/>',
    layers: '<path d="m12 4 8 4-8 4-8-4 8-4z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 13 2.5-7H21"/>',
    chev: '<path d="m8 10 4 4 4-4"/>'
  };
  function icon(name, size) {
    return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  var ITEMS = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'LVR Bot', href: '/lvr-surplus-dashboard/', icon: 'robot' },
    { label: 'Markout', href: '/balancer-markout/', icon: 'pulse' },
    { label: 'Pools', href: '/balancer-pool-explorer/', icon: 'droplet' },
    { label: 'Volume', href: '/balancer-token-volume-explorer/', icon: 'bars' },
    { label: 'Portfolio', href: '/balancer-portfolio-viewer/', icon: 'wallet' },
    {
      label: 'AutoRange', icon: 'layers', children: [
        { label: 'Depth Simulator', href: '/autorange-depth-simulator/' },
        { label: 'LP vs HODL', href: '/autorange-lp-vs-hodl-dashboard/' },
        { label: 'vs Stable Pools', href: '/autorange-vs-stable-simulator/' }
      ]
    }
  ];

  var path = location.pathname;
  function isActive(href) {
    if (!href) return false;
    if (href === '/') return path === '/' || path === '/index.html';
    return path.indexOf(href.replace(/\/$/, '')) === 0;
  }

  var css = '' +
    '#bt-nav{position:sticky;top:10px;z-index:99999;display:flex;justify-content:center;padding:0 12px;margin:0 0 6px;font-family:"Satoshi",-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;}' +
    '#bt-nav .bt-bar{display:flex;align-items:center;gap:4px;flex-wrap:wrap;background:rgba(54,60,69,.92);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:6px 10px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:100%;}' +
    '#bt-nav .bt-brand{display:flex;align-items:center;gap:8px;padding:5px 10px 5px 4px;margin-right:2px;text-decoration:none;border-right:1px solid rgba(255,255,255,.1);}' +
    '#bt-nav .bt-logo{display:flex;flex-direction:column;align-items:center;gap:1.5px;}' +
    '#bt-nav .bt-logo i{display:block;height:3.5px;border-radius:1.75px;background:rgba(255,255,255,.95);}' +
    '#bt-nav .bt-logo i:nth-child(1){width:8px;}' +
    '#bt-nav .bt-logo i:nth-child(2){width:13px;}' +
    '#bt-nav .bt-logo i:nth-child(3){width:18px;}' +
    '#bt-nav .bt-name{color:rgba(255,255,255,.92);font-size:13px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;}' +
    '#bt-nav a.bt-item,#bt-nav button.bt-item{display:inline-flex;align-items:center;gap:6px;color:#c2cbd8;font-size:12.5px;font-weight:500;text-decoration:none;padding:6px 11px;border-radius:9px;border:none;background:transparent;cursor:pointer;font-family:inherit;white-space:nowrap;transition:background .12s,color .12s;}' +
    '#bt-nav a.bt-item:hover,#bt-nav button.bt-item:hover{background:rgba(255,255,255,.07);color:#fff;}' +
    '#bt-nav .bt-item.bt-active{background:#7f6ae8;color:#fff;}' +
    '#bt-nav .bt-dd{position:relative;}' +
    '#bt-nav .bt-menu{position:absolute;top:calc(100% + 8px);left:0;display:none;flex-direction:column;gap:2px;background:#3f4650;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:6px;min-width:185px;box-shadow:0 10px 28px rgba(0,0,0,.4);}' +
    '#bt-nav .bt-dd.open .bt-menu{display:flex;}' +
    '#bt-nav .bt-menu a{display:flex;align-items:center;gap:8px;color:#c2cbd8;font-size:12.5px;text-decoration:none;padding:7px 10px;border-radius:7px;}' +
    '#bt-nav .bt-menu a:hover{background:rgba(255,255,255,.07);color:#fff;}' +
    '#bt-nav .bt-menu a.bt-active{background:#7f6ae8;color:#fff;}' +
    '#bt-nav .bt-dot{width:5px;height:5px;border-radius:50%;background:#63f2be;flex:none;}' +
    '@media(max-width:640px){#bt-nav{position:static;padding:8px 8px 0;}#bt-nav .bt-name{display:none;}#bt-nav a.bt-item,#bt-nav button.bt-item{padding:6px 8px;}}';

  var style = document.createElement('style');
  style.id = 'bt-nav-css';
  style.textContent = css;
  document.head.appendChild(style);

  /* Balancer-mark favicon for any page that doesn't define its own. */
  if (!document.querySelector('link[rel~="icon"]')) {
    var fav = document.createElement('link');
    fav.rel = 'icon';
    fav.type = 'image/svg+xml';
    fav.href = 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" rx="7" fill="#383e47"/>' +
      '<rect x="11.5" y="8" width="9" height="4" rx="2" fill="#fff"/>' +
      '<rect x="8.5" y="14" width="15" height="4" rx="2" fill="#fff"/>' +
      '<rect x="5.5" y="20" width="21" height="4" rx="2" fill="#fff"/>' +
      '</svg>'
    );
    document.head.appendChild(fav);
  }

  var nav = document.createElement('nav');
  nav.id = 'bt-nav';
  nav.setAttribute('aria-label', 'Balancer Toolkit');
  var bar = '<div class="bt-bar">';
  bar += '<a class="bt-brand" href="/"><span class="bt-logo"><i></i><i></i><i></i></span><span class="bt-name">Balancer Toolkit</span></a>';
  ITEMS.forEach(function (it) {
    if (it.children) {
      var anyActive = it.children.some(function (c) { return isActive(c.href); });
      bar += '<span class="bt-dd' + '">' +
        '<button class="bt-item' + (anyActive ? ' bt-active' : '') + '" type="button" aria-haspopup="true" aria-expanded="false">' + icon(it.icon) + it.label + icon('chev', 13) + '</button>' +
        '<span class="bt-menu" role="menu">' +
        it.children.map(function (c) {
          return '<a role="menuitem" href="' + c.href + '"' + (isActive(c.href) ? ' class="bt-active"' : '') + '><span class="bt-dot"></span>' + c.label + '</a>';
        }).join('') +
        '</span></span>';
    } else {
      bar += '<a class="bt-item' + (isActive(it.href) ? ' bt-active' : '') + '" href="' + it.href + '">' + icon(it.icon) + it.label + '</a>';
    }
  });
  bar += '</div>';
  nav.innerHTML = bar;

  function insert() {
    document.body.prepend(nav);
    var dd = nav.querySelector('.bt-dd');
    if (dd) {
      var btn = dd.querySelector('button');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        dd.classList.toggle('open');
        btn.setAttribute('aria-expanded', dd.classList.contains('open') ? 'true' : 'false');
      });
      document.addEventListener('click', function () { dd.classList.remove('open'); });
    }
  }
  if (document.body) insert();
  else document.addEventListener('DOMContentLoaded', insert);
})();
