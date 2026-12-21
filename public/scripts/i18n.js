(function () {
  var dataEl = document.getElementById('pb-i18n-data');
  var tables = { uk: {}, en: {} };
  if (dataEl && dataEl.textContent) {
    try {
      tables = JSON.parse(dataEl.textContent);
    } catch (e) {}
  }

  function readStoredLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'uk') return qLang;
    } catch (e) {}

    try {
      var saved = window.localStorage.getItem('pb-lang');
      if (saved === 'en' || saved === 'uk') return saved;
    } catch (e) {}

    try {
      var m = document.cookie.match(/(?:^|;\s*)pb_lang=(en|uk)(?:;|$)/);
      if (m) return m[1];
    } catch (e) {}

    var attr = document.documentElement.getAttribute('data-lang');
    if (attr === 'en' || attr === 'uk') return attr;
    return 'uk';
  }

  function persistLang(lang) {
    try {
      window.localStorage.setItem('pb-lang', lang);
    } catch (e) {}

    try {
      var secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = 'pb_lang=' + lang + '; path=/; max-age=31536000; SameSite=Lax' + secureFlag;
    } catch (e) {}

    try {
      var url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  var currentLang = readStoredLang();
  var activeAnimFrame = 0;

  function isMotionReduced() {
    return (
      document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    );
  }

  function t(key, lang) {
    var l = lang || currentLang;
    var table = tables[l] || tables.uk || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    var fallback = tables.uk || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
  }

  function syncInternalLinks(lang) {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var rawHref = a.getAttribute('href');
      if (
        !rawHref ||
        rawHref.charAt(0) === '#' ||
        rawHref.indexOf('mailto:') === 0 ||
        rawHref.indexOf('tel:') === 0 ||
        rawHref.indexOf('javascript:') === 0
      ) {
        continue;
      }
      try {
        var resolved = new URL(rawHref, window.location.origin);
        if (resolved.origin !== window.location.origin) continue;
        if (lang === 'en') {
          resolved.searchParams.set('lang', 'en');
        } else {
          resolved.searchParams.delete('lang');
        }
        a.setAttribute('href', resolved.pathname + resolved.search + resolved.hash);
      } catch (e) {}
    }
  }

  function isElementInViewport(el) {
    var rect = el.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom >= 0 &&
      rect.top <= (window.innerHeight || document.documentElement.clientHeight)
    );
  }

  function makeThresholds(len) {
    var arr = new Array(len);
    for (var i = 0; i < len; i++) {
      arr[i] = 0.22 + Math.random() * 0.72;
    }
    return arr;
  }

  function buildScrambleFrame(item, progress) {
    var fromLen = item.from.length;
    var toText = item.text;
    var toLen = toText.length;
    var curLen = Math.max(1, Math.round(fromLen + (toLen - fromLen) * Math.min(1, progress * 1.35)));
    var out = '';

    for (var i = 0; i < curLen; i++) {
      var targetCh = i < toLen ? toText.charAt(i) : '';
      var ch = targetCh || item.from.charAt(i) || '0';
      if (
        ch === ' ' ||
        ch === '\n' ||
        ch === '\t' ||
        ch === '.' ||
        ch === ',' ||
        ch === ':' ||
        ch === '-' ||
        ch === '(' ||
        ch === ')'
      ) {
        out += ch;
      } else if (i < toLen && progress >= item.thresholds[i]) {
        out += targetCh;
      } else {
        out += Math.random() < 0.5 ? '0' : '1';
      }
    }
    return out;
  }

  function runBinaryDecode(targets, duration) {
    if (activeAnimFrame) {
      window.cancelAnimationFrame(activeAnimFrame);
      activeAnimFrame = 0;
    }

    if (targets.length === 0) return;

    var totalMs = duration || 560;
    var startTime = performance.now();

    for (var tIdx = 0; tIdx < targets.length; tIdx++) {
      targets[tIdx].thresholds = makeThresholds(targets[tIdx].text.length);
    }

    function step(now) {
      var progress = Math.min(1, (now - startTime) / totalMs);
      for (var i = 0; i < targets.length; i++) {
        var item = targets[i];
        item.el.textContent = progress >= 1 ? item.text : buildScrambleFrame(item, progress);
      }
      if (progress < 1) {
        activeAnimFrame = window.requestAnimationFrame(step);
      } else {
        activeAnimFrame = 0;
      }
    }

    activeAnimFrame = window.requestAnimationFrame(step);
  }

  function scrambleVisibleText(duration) {
    if (isMotionReduced()) return;
    var nodes = document.querySelectorAll('[data-i18n], [data-i18n-list]');
    var targets = [];
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.tagName === 'OPTION' || el.id === 'lang-switch') continue;
      var txt = el.textContent || '';
      if (!txt || txt.length > 600 || !isElementInViewport(el)) continue;
      targets.push({ el: el, from: txt, text: txt });
    }
    if (targets.length > 0) {
      runBinaryDecode(targets, duration || 360);
    }
  }

  function applyLang(lang, persist, animate) {
    if (activeAnimFrame) {
      window.cancelAnimationFrame(activeAnimFrame);
      activeAnimFrame = 0;
    }

    currentLang = lang === 'en' ? 'en' : 'uk';
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);

    var shouldAnimate = Boolean(animate) && !isMotionReduced();
    var animTargets = [];

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (!key) continue;
      var prefix = el.getAttribute('data-i18n-prefix') || '';
      var suffix = el.getAttribute('data-i18n-suffix') || '';
      var nextText = prefix + t(key, currentLang) + suffix;

      if (
        shouldAnimate &&
        el.tagName !== 'OPTION' &&
        el.id !== 'lang-switch' &&
        nextText.length <= 600 &&
        el.textContent !== nextText &&
        isElementInViewport(el)
      ) {
        animTargets.push({ el: el, from: el.textContent || '', text: nextText });
      } else {
        el.textContent = nextText;
      }
    }

    var listNodes = document.querySelectorAll('[data-i18n-list]');
    for (var l = 0; l < listNodes.length; l++) {
      var listEl = listNodes[l];
      var rawKeys = listEl.getAttribute('data-i18n-list') || '';
      var sep = listEl.getAttribute('data-i18n-sep') || ', ';
      var parts = rawKeys ? rawKeys.split(',') : [];
      var translated = [];
      for (var p = 0; p < parts.length; p++) {
        translated.push(t(parts[p], currentLang));
      }
      var listPrefix = listEl.getAttribute('data-i18n-list-prefix-key');
      var head = listPrefix ? t(listPrefix, currentLang) + ': ' : '';
      var nextListText = head + translated.join(sep);

      if (
        shouldAnimate &&
        nextListText.length <= 300 &&
        listEl.textContent !== nextListText &&
        isElementInViewport(listEl)
      ) {
        animTargets.push({ el: listEl, from: listEl.textContent || '', text: nextListText });
      } else {
        listEl.textContent = nextListText;
      }
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var phKey = phNodes[j].getAttribute('data-i18n-placeholder');
      if (phKey) phNodes[j].setAttribute('placeholder', t(phKey, currentLang));
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaKey = ariaNodes[k].getAttribute('data-i18n-aria');
      if (ariaKey) ariaNodes[k].setAttribute('aria-label', t(ariaKey, currentLang));
    }

    var titleNodes = document.querySelectorAll('[data-i18n-title]');
    for (var m = 0; m < titleNodes.length; m++) {
      var titleKey = titleNodes[m].getAttribute('data-i18n-title');
      if (titleKey) titleNodes[m].setAttribute('title', t(titleKey, currentLang));
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var n = 0; n < altNodes.length; n++) {
      var altKey = altNodes[n].getAttribute('data-i18n-alt');
      if (altKey) altNodes[n].setAttribute('alt', t(altKey, currentLang));
    }

    var hrefNodes = document.querySelectorAll('[data-lang-href-uk][data-lang-href-en]');
    for (var h = 0; h < hrefNodes.length; h++) {
      var targetHref = hrefNodes[h].getAttribute(
        currentLang === 'en' ? 'data-lang-href-en' : 'data-lang-href-uk',
      );
      if (targetHref) hrefNodes[h].setAttribute('href', targetHref);
    }

    syncInternalLinks(currentLang);

    var body = document.body;
    if (body) {
      var pageTitleKey = body.getAttribute('data-title-key');
      var titlePrefix = body.getAttribute('data-title-prefix');
      var titleSuffixKey = body.getAttribute('data-title-suffix-key');
      if (pageTitleKey) {
        document.title = t(pageTitleKey, currentLang);
      } else if (titlePrefix) {
        var suffixText = titleSuffixKey ? ' ' + t(titleSuffixKey, currentLang) : '';
        document.title = titlePrefix + suffixText + ' | ' + t('brand.full', currentLang);
      }
    }

    if (persist) {
      persistLang(currentLang);
    }

    document.documentElement.setAttribute('data-i18n-ready', 'true');

    if (animTargets.length > 0) {
      runBinaryDecode(animTargets);
    }

    try {
      window.dispatchEvent(new CustomEvent('pb:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  window.pbI18n = {
    getLang: function () {
      return currentLang;
    },
    t: t,
    setLang: function (lang) {
      applyLang(lang, true, true);
    },
    toggleLang: function () {
      applyLang(currentLang === 'en' ? 'uk' : 'en', true, true);
    },
    scrambleVisible: scrambleVisibleText,
  };

  var switchBtn = document.getElementById('lang-switch');
  if (switchBtn) {
    switchBtn.addEventListener('click', function () {
      window.pbI18n.toggleLang();
    });
  }

  function readStorageOnlyLang() {
    try {
      var saved = window.localStorage.getItem('pb-lang');
      if (saved === 'en' || saved === 'uk') return saved;
    } catch (e) {}

    try {
      var m = document.cookie.match(/(?:^|;\s*)pb_lang=(en|uk)(?:;|$)/);
      if (m) return m[1];
    } catch (e) {}

    return null;
  }

  function updateUrlParam(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  // Sync across open browser tabs
  window.addEventListener('storage', function (e) {
    if (e.key === 'pb-lang' && (e.newValue === 'en' || e.newValue === 'uk') && e.newValue !== currentLang) {
      updateUrlParam(e.newValue);
      applyLang(e.newValue, false, false);
    }
  });

  // Sync on browser Back/Forward cache (bfcache) restore
  window.addEventListener('pageshow', function (e) {
    var desired = readStorageOnlyLang() || readStoredLang();
    if (e.persisted || desired !== currentLang) {
      updateUrlParam(desired);
      applyLang(desired, false, false);
    }
  });

  // Sync when returning to an already-open tab
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      var desired = readStorageOnlyLang();
      if (desired && desired !== currentLang) {
        updateUrlParam(desired);
        applyLang(desired, false, false);
      }
    }
  });

  if (currentLang !== 'uk') {
    applyLang(currentLang, true, false);
  } else {
    document.documentElement.setAttribute('data-i18n-ready', 'true');
  }
})();
