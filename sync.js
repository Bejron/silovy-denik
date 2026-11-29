/* Načítání dat jídelníčku – samostatný skript (nezávislý na vzhledu aplikace).
 *  1) datový soubor  data/jidelnicek.json  (připravená data; stejný formát, jaký vrací Apps Script)
 *  2) Google tabulka přes Apps Script web app (adresa v config.js nebo v ⚙ Nastavení)
 * Skript data jen čte a slučuje do předaného stavu. Tréninky, šablony ani vlastní cviky se nikdy nemění. */
(function () {
  const nz = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const rid = () => Math.random().toString(36).slice(2, 9);
  const url = () => { let u = ''; try { u = localStorage.getItem('silovy_url') || ''; } catch (e) {} return u || (window.APP_CONFIG || {}).sheetUrl || ''; };
  async function getJson(u) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
    try { const r = await fetch(u, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
    finally { clearTimeout(t); }
  }
  const check = j => { if (!j || !Array.isArray(j.meals) || !Array.isArray(j.foods)) throw new Error('neplatná odpověď'); return j; };
  const pull = async u => check(await getJson(u));
  // vložená data (náhled v jednom souboru) nebo soubor data/jidelnicek.json; chybí-li, aplikace funguje dál
  const loadData = async () => { if (window.APP_DATA) return check(window.APP_DATA); try { return check(await getJson('data/jidelnicek.json')); } catch (e) { return null; } };
  // Sloučení do stavu c. Přepisuje jen položky, které přišly z tabulky/souboru (src 'sheet' | 'data' a původní vestavěná jídla).
  // Vlastní jídla vytvořená v aplikaci zůstávají beze změny.
  const merge = (c, j, src) => {
    const idx = Object.fromEntries(c.food.map(f => [nz(f.n), f])); let miss = 0;
    j.foods.forEach(f => {
      const v = { n: f.n, u: f.u === 'k' ? 'k' : 'g', b: +f.b || 0, s: +f.s || 0, t: +f.t || 0, k: +f.k || 0, v: +f.v || 0, p: +f.p || 0 }, o = idx[nz(f.n)];
      if (o) Object.assign(o, v); else { const n = { id: 'f' + rid(), ...v }; c.food.push(n); idx[nz(n.n)] = n; }
    });
    c.meals = c.meals.filter(m => m.src !== 'sheet' && m.src !== 'data' && !/^m\d{1,2}$/.test(m.id));
    j.meals.forEach(m => {
      const it = []; m.it.forEach(([a, q]) => { const f = idx[nz(a)]; if (f && q > 0) it.push({ f: f.id, q: +q }); else miss++; });
      if (it.length) c.meals.push({ id: 's' + m.o + m.c + ':' + m.n, src: src, o: m.o, c: m.c, n: m.n, it });
    });
    if (j.goals && Object.keys(j.goals).length) c.goals = j.goals;
    if (src === 'sheet') c.sync = { t: Date.now(), m: j.meals.length, miss };
  };
  window.SheetSync = { url, pull, loadData, merge };
})();
