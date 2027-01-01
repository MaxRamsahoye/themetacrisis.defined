/* The first-visit tour, shared by the main view and the alternative view.
   On a first visit (desktop, with a mouse) the page is locked and a cursor
   of its own walks through the site, with a caption for each step and a
   spotlight on what it is showing: the map switch, About the Project, the
   names on the left, a second definition on the right, the alternative view
   and back. A double click anywhere (or Escape) ends it. It runs once: the
   choice is kept in localStorage (site-toured); the step across to the
   alternative view and back is carried in sessionStorage (site-tour-stage). */
(function(){
  var DONE = 'site-toured', STAGE = 'site-tour-stage';
  function get(store, k){ try { return window[store].getItem(k); } catch (e) { return null; } }
  function set(store, k, v){ try { if (v == null) window[store].removeItem(k); else window[store].setItem(k, v); } catch (e) {} }

  var page = document.getElementById('definition-panel') ? 'main' : document.getElementById('schools') ? 'alt' : null;
  var stage = get('sessionStorage', STAGE);
  var desktop = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)').matches;
  if (!page || !desktop) return;
  // The main view runs the first part on a first visit, and the ending when
  // coming back from the alternative view; the alternative view only its part.
  var part = page === 'main' ? (stage === 'back' ? 'end' : !get('localStorage', DONE) ? 'start' : null)
                             : (stage === 'alt' ? 'alt' : null);
  if (!part) { if (page === 'main' && stage) set('sessionStorage', STAGE, null); return; }

  var css = document.createElement('style');
  css.textContent = [
    '.tour-lock { position: fixed; inset: 0; z-index: 200; cursor: default; }',
    '.tour-spot { position: fixed; z-index: 199; left: 50%; top: 50%; width: 0; height: 0; border-radius: 12px; pointer-events: none;',
    '  box-shadow: 0 0 0 200vmax color-mix(in srgb, var(--bg) 72%, transparent), 0 0 0 1.5px color-mix(in srgb, var(--ink) 55%, transparent);',
    '  opacity: 0; transition: left .7s cubic-bezier(.4,0,.2,1), top .7s cubic-bezier(.4,0,.2,1), width .7s cubic-bezier(.4,0,.2,1), height .7s cubic-bezier(.4,0,.2,1), opacity .5s ease; }',
    '.tour-spot.is-on { opacity: 1; }',
    '.tour-cap { position: fixed; z-index: 202; left: 50%; bottom: 1.25rem; transform: translate(-50%, 8px); width: min(34rem, calc(100vw - 3rem));',
    '  padding: 1.05rem 1.3rem 1rem; border-radius: 10px; background: var(--ink); color: var(--bg); pointer-events: none;',
    '  font-family: var(--sans, system-ui, sans-serif); font-style: normal; font-size: .98rem; line-height: 1.5; letter-spacing: .01em; text-align: left;',
    '  box-shadow: 0 10px 40px rgba(0,0,0,.35); opacity: 0; transition: opacity .35s ease, transform .35s ease; }',
    '.tour-cap.is-on { opacity: 1; transform: translate(-50%, 0); }',
    '.tour-cap.at-top { bottom: auto; top: 5.5rem; }',
    '.tour-cap b { font-weight: 600; }',
    '.tour-cap kbd { font: inherit; font-weight: 600; padding: 0 .35em; border: 1px solid color-mix(in srgb, var(--bg) 45%, transparent); border-radius: 4px; }',
    '.tour-meta { display: flex; justify-content: space-between; gap: 1rem; margin-top: .7rem; font-size: .78rem; letter-spacing: .06em; text-transform: uppercase; opacity: .7; }',
    '.tour-cursor { position: fixed; z-index: 203; left: 0; top: 0; width: 26px; height: 26px; pointer-events: none; opacity: 0; transition: opacity .4s ease; }',
    '.tour-cursor.is-on { opacity: 1; }',
    '.tour-cursor svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 2px 3px rgba(0,0,0,.45)); }',
    '.tour-cursor path { fill: #fff; stroke: #111; stroke-width: 1.6px; stroke-linejoin: round; }',
    '.tour-cursor.is-pressing svg { transform: scale(.86); transform-origin: 3px 3px; transition: transform .12s ease; }',
    '.tour-ripple { position: fixed; z-index: 203; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; pointer-events: none;',
    '  border: 2px solid var(--accent, #E8364F); animation: tour-ripple .6s ease-out forwards; }',
    '@keyframes tour-ripple { from { transform: scale(.2); opacity: 1; } to { transform: scale(1.4); opacity: 0; } }'
  ].join('\n');
  document.head.appendChild(css);

  var lock, spot, cap, cursor, pos = { x: innerWidth / 2, y: innerHeight / 2 }, stopped = false;
  function el(tag, cls, html){ var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; document.body.appendChild(e); return e; }
  function Stop(){}

  // Real input is held back while the tour runs; a double click or Escape ends it.
  var BLOCK = ['pointermove', 'pointerdown', 'pointerup', 'pointerover', 'mousedown', 'mouseup', 'mousemove', 'click', 'contextmenu', 'wheel', 'touchstart', 'touchmove', 'keydown', 'keyup'];
  function block(e){
    if (stopped || !e.isTrusted) return;
    if (e.type === 'keydown' && e.key === 'Escape') { end(true); }
    if (e.cancelable && e.type !== 'pointermove' && e.type !== 'mousemove') e.preventDefault();
    e.stopPropagation(); e.stopImmediatePropagation();
  }
  function dbl(e){ if (!stopped && e.isTrusted) { e.preventDefault(); e.stopPropagation(); end(true); } }

  function build(){
    lock = el('div', 'tour-lock'); lock.setAttribute('aria-hidden', 'true');
    spot = el('div', 'tour-spot');
    cap = el('div', 'tour-cap'); cap.setAttribute('role', 'status'); cap.setAttribute('aria-live', 'polite');
    cursor = el('div', 'tour-cursor', '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 2 L3 21 L8.2 16.4 L11.6 24 L15 22.5 L11.7 15 L18.5 15 Z"/></svg>');
    BLOCK.forEach(function(t){ window.addEventListener(t, block, { capture: true, passive: false }); });
    window.addEventListener('dblclick', dbl, true);
    place(pos.x, pos.y);
  }
  function end(skipped){
    if (stopped) return;
    stopped = true;
    set('localStorage', DONE, '1');
    set('sessionStorage', STAGE, null);
    BLOCK.forEach(function(t){ window.removeEventListener(t, block, { capture: true }); });
    window.removeEventListener('dblclick', dbl, true);
    [spot, cap, cursor].forEach(function(x){ if (x) x.classList.remove('is-on'); });
    setTimeout(function(){ [lock, spot, cap, cursor].forEach(function(x){ if (x && x.parentNode) x.parentNode.removeChild(x); }); }, 500);
    if (skipped && lock) lock.style.pointerEvents = 'none';
  }

  // The pace: every pause and glide is stretched by this much.
  var SLOW = 1.5;
  function wait(ms){ return new Promise(function(ok, no){ setTimeout(function(){ stopped ? no(new Stop()) : ok(); }, ms * SLOW); }); }
  function place(x, y){ cursor.style.transform = 'translate(' + (x - 3) + 'px,' + (y - 2) + 'px)'; }
  // The cursor glides to a point; pointer moves go to the page on the way, so
  // the menus and the map answer to it as they would to a mouse.
  function move(x, y, ms){
    ms = (ms || 900) * SLOW;
    var x0 = pos.x, y0 = pos.y, t0 = performance.now();
    return new Promise(function(ok, no){
      (function step(now){
        if (stopped) return no(new Stop());
        var k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos.x = x0 + (x - x0) * e; pos.y = y0 + (y - y0) * e;
        place(pos.x, pos.y);
        try { document.dispatchEvent(new PointerEvent('pointermove', { clientX: pos.x, clientY: pos.y, pointerType: 'mouse', bubbles: true })); } catch (err) {}
        if (k < 1) requestAnimationFrame(step); else ok();
      })(t0);
    });
  }
  function centre(node){ var r = node.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function moveTo(node, ms){ var c = centre(node); return move(c.x, c.y, ms); }
  function press(node){
    cursor.classList.add('is-pressing');
    var r = el('div', 'tour-ripple'); r.style.left = pos.x + 'px'; r.style.top = pos.y + 'px';
    setTimeout(function(){ cursor.classList.remove('is-pressing'); }, 160);
    setTimeout(function(){ if (r.parentNode) r.parentNode.removeChild(r); }, 700);
    if (node) node.click();
    return wait(450);
  }
  function light(node, pad){
    if (!node) { spot.classList.remove('is-on'); return; }
    var r = node.getBoundingClientRect ? node.getBoundingClientRect() : node; pad = pad == null ? 10 : pad;
    spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px';
    spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (r.height + pad * 2) + 'px';
    spot.classList.add('is-on');
    // A spotlight low on the screen sends the caption to the top.
    cap.classList.toggle('at-top', r.top + r.height + pad > innerHeight - 140 && r.top > 200);
  }
  function rect(nodes){
    var l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    nodes.forEach(function(n){ if (!n) return; var q = n.getBoundingClientRect(); if (!q.width && !q.height) return;
      l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
    return { left: l, top: t, width: r - l, height: b - t };
  }
  var TOTAL = 7;
  function say(n, html){
    cap.classList.remove('is-on');
    return wait(cap.textContent ? 250 : 0).then(function(){
      cap.innerHTML = '<div>' + html + '</div><div class="tour-meta"><span>Tour · ' + n + ' of ' + TOTAL + '</span><span>Double-click to skip</span></div>';
      cap.classList.add('is-on');
    });
  }
  function $(s){ return document.querySelector(s); }
  function hidden(k){ return document.documentElement.classList.contains('hide-' + k); }
  // A menu that has faded is woken by its arrow (or the hamburger, top right).
  function wake(k, cue){
    if (!hidden(k)) return Promise.resolve();
    var c = document.getElementById(cue);
    return moveTo(c, 800).then(function(){ return press(c); }).then(function(){ return wait(500); });
  }

  // The main view, on a first visit: it lands on About the Project.
  function start(){
    var mapBtn = $('#map-toggle'), info = $('#info-toggle');
    return wait(900)
      .then(function(){ cursor.classList.add('is-on'); return say(1, 'Welcome to <b>themetacrisis.defined</b>. Here is a short tour of the site. It will drive itself: sit back, or double-click anywhere to skip it.'); })
      .then(function(){ return wait(4200); })
      .then(function(){ light(rect([$('#supertitle'), $('#definition-panel h1'), $('#definition'), $('#orgs')]), 18); return say(2, 'You have landed on <b>About the Project</b>: what the site is for and where its definitions come from.'); })
      .then(function(){ return wait(3200); })
      .then(function(){ light(info, 4); return moveTo(info, 1000); })
      .then(function(){ return say(2, 'The <b>i</b> beside the title brings you back here at any time (<kbd>I</kbd>).'); })
      .then(function(){ return wait(3000); })
      .then(function(){ light(null); return wake('top', 'cue-top'); })
      .then(function(){ light(mapBtn, 6); return moveTo(mapBtn, 900); })
      .then(function(){
        var on = mapBtn.getAttribute('aria-pressed') === 'true';
        return say(3, 'The <b>map</b> behind the page can be switched ' + (on ? 'off and back on' : 'on and back off') + ' (<kbd>M</kbd>).');
      })
      .then(function(){ return wait(1800); })
      .then(function(){ return press(mapBtn); })
      .then(function(){ return wait(2600); })
      .then(function(){ return press(mapBtn); })
      .then(function(){ return wait(1400); })
      .then(function(){ light(null); return wake('left', 'cue-left'); })
      .then(function(){ light($('.thinkers'), 6); return move(centre($('.thinkers')).x + 40, innerHeight * .45, 900); })
      .then(function(){ return say(4, 'On the left, the <b>names</b>: every theorist, in the three clusters of the Holists, Structuralists and Culturalists.'); })
      .then(function(){ return wait(3400); })
      .then(function(){
        var jonah = $('.thinker-name[data-name="Jonah Wilberg"]'); jonah = jonah && jonah.closest('button');
        light(jonah, 8);
        return say(4, 'Select a name to read their definition of the metacrisis in their own words.').then(function(){ return moveTo(jonah, 900); }).then(function(){ return wait(1200); }).then(function(){ return press(jonah); });
      })
      .then(function(){ light(null); return wait(1600); })
      .then(function(){ return wake('right', 'cue-right'); })
      .then(function(){
        var list = $('#version-list'); light(list, 12);
        return moveTo(list, 900).then(function(){ return say(5, 'On the right, a theorist’s further <b>definitions</b>. They take turns, or pick a numeral to hold one.'); });
      })
      .then(function(){ return wait(3200); })
      .then(function(){
        var two = document.querySelectorAll('#version-list button')[1];
        light(two, 8);
        return moveTo(two, 700).then(function(){ return wait(700); }).then(function(){ return press(two); });
      })
      .then(function(){ light($('#definition-panel'), 16); return wait(3400); })
      .then(function(){
        var sw = $('#view-switch'); light(sw, 6);
        return moveTo(sw, 1100).then(function(){ return say(6, 'The <b>alternative view</b> sets every definition side by side, in its cluster (<kbd>V</kbd>).'); })
          .then(function(){ return wait(2800); })
          // To the alternative view's own address, at its top (not the theorist's place in it).
          .then(function(){ set('sessionStorage', STAGE, 'alt'); return press(null); })
          .then(function(){ location.href = sw.getAttribute('href'); });
      });
  }

  // The alternative view: a look round, then back.
  function alt(){
    return wait(1600)
      .then(function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); return wait(1100); })
      .then(function(){ cursor.classList.add('is-on'); light($('.spectrum-inner'), 4); return say(6, 'Here the three clusters sit along a <b>spectrum</b>, from the external (structures) to the internal (consciousness).'); })
      .then(function(){ return move(innerWidth / 2, centre($('.bar')).y, 1000); })
      .then(function(){ return wait(3600); })
      .then(function(){
        var sw = $('#view-switch'); light(sw, 6);
        return moveTo(sw, 1100).then(function(){ return say(7, 'And back to the <b>single-definition view</b> (<kbd>V</kbd>).'); })
          .then(function(){ return wait(2400); })
          .then(function(){ set('sessionStorage', STAGE, 'back'); return press(sw); });
      });
  }

  // Back on the main view: the close.
  function finish(){
    return wait(1400)
      .then(function(){ cursor.classList.add('is-on'); return say(7, 'That’s the tour. The site is yours: <b>T</b> changes the theme, and the icons top right show their keys on hover.'); })
      .then(function(){ return move(innerWidth - 80, 40, 1200); })
      .then(function(){ return wait(4000); })
      .then(function(){ end(false); });
  }

  function run(){
    build();
    var go = part === 'start' ? start : part === 'alt' ? alt : finish;
    go().catch(function(e){ if (!(e instanceof Stop)) { console.error(e); end(true); } });
  }
  // The main view waits for its opening to finish; the alternative view starts at once.
  if (page === 'main') document.addEventListener('site:ready', run, { once: true });
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
