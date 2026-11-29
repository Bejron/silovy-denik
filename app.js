const {
  useState,
  useEffect,
  useMemo,
  useRef
} = React;
const M = {
  ch: 'Hrudník',
  la: 'Laty',
  zs: 'Trapézy / střed zad',
  pr: 'Přední ramena',
  st: 'Střední ramena',
  za: 'Zadní ramena',
  bi: 'Biceps',
  tr: 'Triceps',
  qu: 'Kvadricepsy',
  ha: 'Hamstringy',
  gl: 'Hýždě',
  ca: 'Lýtka',
  ab: 'Břicho',
  ob: 'Šikmé břišní',
  lb: 'Spodní záda',
  ad: 'Přitahovače',
  fa: 'Předloktí'
};
const MK = Object.keys(M);
const EX0 = 'bench|Bench press|ch|pr,tr;incl|Tlak s jednoručkami na šikmé lavici|ch|pr,tr;fly|Rozpažky na kladkách|ch|pr;dips|Kliky na bradlech|ch,tr|pr;ohp|Military press (tlak nad hlavu)|pr|st,tr|tlak nad hlavu s velkou činkou;lat_r|Upažování (boční zdvihy)|st|;rear|Zadní rozpažky|za|zs;pull|Shyby|la|bi,zs;pulldown|Stahování horní kladky k hrudníku|la|bi,zs|stahování kladky k hrudi;row|Přítahy velké činky v předklonu|zs,la|za,bi|veslování s velkou činkou;cabrow|Přítahy spodní kladky v sedě|zs|la,bi,za|veslování na kladce vsedě;dead|Klasický mrtvý tah|ha,gl|lb,zs,la,qu,fa|mrtvý tah;curl|Bicepsový zdvih s činkou|bi|;hammer|Kladivové zdvihy|bi|fa;pushd|Tricepsové stahování kladky|tr||stahování lana na triceps;french|Francouzský tlak|tr|;squat|Dřep|qu,gl|ha,ab,ad;legp|Legpress (leg press)|qu|gl|leggpress;lunge|Výpady|qu,gl|ha;rdl|Rumunský mrtvý tah|ha|gl,lb,zs;legc|Zakopávání vleže (leg curl)|ha|;legx|Předkopávání (extenze nohou)|qu|;hipt|Hip thrust|gl|ha;calf|Výpony na lýtka|ca|;crunch|Zkracovačky|ab|;legr|Zvedání nohou ve visu|ab|;decl|Tlak na lavici s negativním sklonem|ch|pr,tr;bbincl|Bench press na šikmé lavici|ch|pr,tr|bench na šikmé lavici,šikmý tlak s velkou činkou;dbench|Tlak s jednoručkami na rovné lavici|ch|pr,tr;mpress|Tlak na hrudník v stroji|ch|pr,tr;pecdeck|Peck deck (butterfly)|ch|pr;dfly|Rozpažky s jednoručkami|ch|pr;cross|Crossover na kladkách|ch|pr;pushup|Kliky|ch|pr,tr,ab;dohp|Tlak nad hlavu s jednoručkami v sedě|pr|st,tr|tlak nad hlavu s jednoručkami vsedě,tlak s jednoručkami vsedě;arnold|Arnoldův tlak|pr,st|tr;mohp|Tlak na ramena v stroji|pr|st,tr;frontr|Předpažování|pr|st;cablat|Boční zdvihy na kladce|st|;upr|Přitahování činky k bradě|st|zs,bi;facep|Face pulls|za|zs,st|face pull;revpd|Zadní rozpažky na peck decku|za|zs;shrug|Krčení ramen (shrugy)|zs|za;chinup|Shyby podhmatem|la|bi,zs;npd|Stahování kladky úzkým úchopem|la|bi,zs;dbrow|Veslování s jednoručkou|la,zs|bi,za;tbar|Veslování s T-činkou|zs,la|za,bi;mrow|Veslování v hrudní opoře (stroj)|zs,la|za,bi;straight|Stahování rovných paží na kladce|la|tr;hyper|Extenze zad (hyperextenze)|lb,gl|ha,zs;gm|Good morning|ha,lb|gl,zs;sumo|Mrtvý tah sumo|gl,qu|ad,ha,lb,zs,la;dbcurl|Bicepsový zdvih s jednoručkami|bi|;ezcurl|Bicepsový zdvih s EZ činkou|bi|;precher|Scott curl (na opěrce)|bi|;cabcurl|Bicepsový zdvih na kladce|bi|;conc|Koncentrační zdvih|bi|;inclcurl|Zdvih s jednoručkami na šikmé lavici|bi|;cgb|Bench press úzkým úchopem|tr|ch,pr;ohext|Extenze za hlavou s jednoručkou|tr|;kick|Kickback na triceps|tr|;seatext|Triceps s činkou v sedě (extenze za hlavou)|tr|;bdip|Kliky na lavici za zády|tr|pr,ch;fsq|Čelní dřep|qu|gl,ab;hack|Hack dřep|qu|gl;goblet|Goblet dřep|qu,gl|ab;bulg|Bulharský dřep|qu,gl|ha;step|Výstupy na bednu|qu,gl|ha;smith|Dřep ve Smithově stroji|qu,gl|ha;sldl|Mrtvý tah na propnutých nohách|ha|gl,zs;legcs|Zakopávání v sedě (leg curl)|ha|;nord|Nordic curl|ha|gl;cabkick|Kickback na kladce (hýždě)|gl|ha;abduct|Abdukce nohou v stroji|gl|;adduct|Addukce nohou v stroji|ad|;scalf|Výpony na lýtka v sedě|ca|;lpcalf|Výpony na leg pressu|ca|;cabcr|Zkracovačky na kladce|ab|;plank|Plank (zadávej sekundy)|ab|;russ|Ruské twisty|ob|ab;abwheel|Kolečko na břicho|ab|;situp|Sed-lehy|ab|qu;woodch|Woodchop na kladce|ob|ab;clean|Hang clean|gl,ha,qu|zs,pr,za;kbs|Kettlebell swing|gl,ha|zs,ab;farmer|Farmářská chůze|fa,zs|ab,za;adcab|Addukce nohou na kladce|ad|;wcurl|Zápěstní zdvihy|fa|;revcurl|Reverse curl (nadhmat)|fa|bi;sidecr|Šikmé zkracovačky|ob|ab;lbext|Extenze zad na stroji|lb|gl,ha'.split(';').map(x => {
  const [id, name, p, s, al] = x.split('|');
  return {
    id,
    name,
    al: al || '',
    p: p ? p.split(',') : [],
    s: s ? s.split(',') : []
  };
});
const D = 864e5,
  uid = () => Math.random().toString(36).slice(2, 9),
  cv = n => n + ' ' + (n === 1 ? 'cvik' : n > 1 && n < 5 ? 'cviky' : 'cviků'),
  rr = q => q.r2 > q.r ? q.r + '–' + q.r2 : q.r,
  nz = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const wk = t => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return d.getTime();
};
const wkAt = o => {
  const d = new Date(wk(Date.now()));
  d.setDate(d.getDate() - 7 * o);
  return d.getTime();
};
const wl = o => {
  if (o === 0) return 'Tento týden';
  if (o === 1) return 'Minulý týden';
  const a = new Date(wkAt(o)),
    b = new Date(+a + 6 * D);
  const f = d => d.getDate() + '. ' + (d.getMonth() + 1) + '.';
  return f(a) + ' – ' + f(b);
};
const fmt = s => {
  const h = Math.floor(s / 3600),
    m = Math.floor(s % 3600 / 60);
  return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
};
const fd = t => new Date(t).toLocaleDateString('cs-CZ', {
  weekday: 'short',
  day: 'numeric',
  month: 'numeric',
  year: 'numeric'
});
const vol = w => w.items.reduce((a, i) => a + i.sets.reduce((b, s) => b + s.w * s.r, 0), 0);
const nsets = ws => ws.reduce((a, w) => a + w.items.reduce((b, i) => b + i.sets.length, 0), 0);
const msets = (ws, E) => {
  const r = {};
  MK.forEach(k => r[k] = 0);
  ws.forEach(w => w.items.forEach(i => {
    const e = E[i.ex];
    if (!e) return;
    const n = i.sets.length;
    e.p.forEach(k => r[k] += n);
    e.s.forEach(k => r[k] += n / 2);
  }));
  return r;
};
const wstat = (h, t, E) => {
  const ws = h.filter(w => wk(w.date) === t);
  return {
    n: ws.length,
    v: Math.round(ws.reduce((a, w) => a + vol(w), 0)),
    k: nsets(ws),
    m: msets(ws, E),
    ws
  };
};
const e1 = (h, t, id) => {
  let b = 0,
    mx = 0;
  h.filter(w => wk(w.date) === t).forEach(w => w.items.filter(i => i.ex === id).forEach(i => i.sets.forEach(s => {
    b = Math.max(b, s.w * (1 + s.r / 30));
    mx = Math.max(mx, s.w);
  })));
  return {
    e: Math.round(b),
    mx
  };
};
const col = n => n <= 0 ? '#243040' : n < 10 ? `rgba(255,122,26,${.3 + n / 10 * .7})` : n <= 20 ? '#2fd16f' : '#ef4444';
const pct = (x, y) => {
  if (!y) return /*#__PURE__*/React.createElement("span", {
    className: "text-zinc-500"
  }, "\u2013");
  const d = (x - y) / y * 100;
  return /*#__PURE__*/React.createElement("span", {
    className: Math.round(d) === 0 ? 'text-zinc-400' : d > 0 ? 'text-green-400' : 'text-red-400'
  }, (Math.round(d) > 0 ? '+' : '') + Math.round(d), " %");
};
function seed() {
  const mk = (name, l) => ({
    id: uid(),
    name,
    demo: 1,
    items: l.map(([ex, n, r, w]) => ({
      ex,
      sets: Array.from({
        length: n
      }, () => ({
        w,
        r
      }))
    }))
  });
  const tpl = [mk('Push', [['bench', 4, 8, 80], ['incl', 3, 10, 28], ['ohp', 3, 8, 45], ['lat_r', 3, 12, 10], ['pushd', 3, 12, 30]]), mk('Pull', [['pulldown', 4, 10, 60], ['row', 4, 8, 70], ['cabrow', 3, 10, 55], ['rear', 3, 15, 12], ['curl', 3, 10, 30]]), mk('Nohy', [['squat', 4, 6, 100], ['rdl', 3, 8, 90], ['legp', 3, 12, 160], ['legc', 3, 12, 40], ['calf', 3, 15, 80]])];
  const hist = [],
    t0 = wk(Date.now());
  for (let a = 2; a >= 0; a--) [[0, 0], [2, 1], [4, 2]].forEach(([o, k]) => {
    const d = new Date(t0);
    d.setDate(d.getDate() - 7 * a + o);
    d.setHours(18, 0, 0, 0);
    if (+d > Date.now()) return;
    const t = tpl[k];
    hist.push({
      id: uid(),
      demo: 1,
      date: +d,
      dur: 3500 + a * 120 + k * 200,
      name: t.name,
      items: t.items.map(it => ({
        ex: it.ex,
        sets: it.sets.map((q, i) => ({
          w: Math.round(q.w * (1 + .03 * (2 - a)) / 2.5) * 2.5,
          r: q.r - (i > 1 ? 1 : 0)
        }))
      }))
    });
  });
  return {
    ex: [],
    tpl,
    hist,
    act: null,
    rd: 90,
    food: [],
    meals: []
  };
}
const norm = x => {
  x.tpl.forEach(t => t.items.forEach(i => {
    if (typeof i.sets === 'number') {
      i.sets = Array.from({
        length: i.sets
      }, () => ({
        w: i.w || 0,
        r: i.reps || 10
      }));
      delete i.reps;
      delete i.w;
    }
  }));
  x.food = x.food || [];
  x.meals = x.meals || [];
  return x;
};
function useStore() {
  const [s, set] = useState(() => {
    try {
      const raw = localStorage.getItem('silovy1'),
        x = JSON.parse(raw);
      if (x && x.hist) {
        if (x.av !== AV) {
          try {
            localStorage.setItem('silovy1_backup', raw);
          } catch (e) {}
          x.av = AV;
        }
        return norm(x);
      }
    } catch (e) {}
    const n = seed();
    n.av = AV;
    return n;
  });
  useEffect(() => {
    try {
      localStorage.setItem('silovy1', JSON.stringify(s));
    } catch (e) {}
  }, [s]);
  return [s, set];
}
const Cf = ({
  t,
  on,
  c = 'b2'
}) => {
  const [a, s] = useState(0);
  return /*#__PURE__*/React.createElement("button", {
    className: c,
    onClick: () => a ? on() : (s(1), setTimeout(() => s(0), 3000))
  }, a ? 'Jistě?' : t);
};
const St = ({
  v,
  on,
  step = 1,
  w = 'w-12'
}) => {
  const [t, setT] = useState(null);
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-0.5"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => {
      setT(null);
      on(Math.max(0, +(v - step).toFixed(1)));
    }
  }, "\u2212"), /*#__PURE__*/React.createElement("input", {
    className: 'inp ' + w,
    inputMode: "decimal",
    value: t ?? v,
    onChange: e => {
      const x = e.target.value.replace(',', '.');
      if (!/^\d*\.?\d*$/.test(x)) return;
      setT(x);
      on(parseFloat(x) || 0);
    },
    onBlur: () => setT(null)
  }), /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => {
      setT(null);
      on(+(v + step).toFixed(1));
    }
  }, "+"));
};
const SH = [['ch', 'f', 41, 38, 9, 7], ['pr', 'f', 30, 32, 4.5, 5], ['st', 'f', 23.5, 35, 3.5, 5], ['bi', 'f', 24, 52, 4, 9], ['ab', 'f', 50, 62, 6, 13, 1], ['qu', 'f', 40, 112, 8.5, 22], ['ca', 'f', 38, 160, 5, 14], ['zs', 'b', 50, 36, 10, 12, 1], ['la', 'b', 39, 58, 7, 11], ['za', 'b', 29, 32, 4.5, 5], ['tr', 'b', 23.5, 52, 4, 9], ['gl', 'b', 42, 92, 8, 8], ['ha', 'b', 40, 120, 8, 19], ['ca', 'b', 38, 160, 5, 14], ['lb', 'b', 50, 72, 6, 8, 1], ['ad', 'f', 47.5, 100, 2.2, 11], ['ob', 'f', 36, 66, 3.5, 10], ['fa', 'f', 22, 69, 3.8, 8], ['fa', 'b', 22, 69, 3.8, 8]];
function Body({
  m
}) {
  const [k, setK] = useState(null);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex"
  }, ['f', 'b'].map(v => /*#__PURE__*/React.createElement("div", {
    key: v,
    className: "w-1/2 text-center"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 180",
    className: "w-full"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "#10161e",
    stroke: "#2a384a",
    strokeWidth: ".8"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "30",
    y: "24",
    width: "40",
    height: "66",
    rx: "9"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "16",
    y: "26",
    width: "12",
    height: "52",
    rx: "6"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "72",
    y: "26",
    width: "12",
    height: "52",
    rx: "6"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "31",
    y: "88",
    width: "18",
    height: "88",
    rx: "8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "51",
    y: "88",
    width: "18",
    height: "88",
    rx: "8"
  })), SH.filter(x => x[1] === v).map(([id,, cx, cy, rx, ry, c]) => (c ? [cx] : [cx, 100 - cx]).map((x, i) => /*#__PURE__*/React.createElement("ellipse", {
    key: id + i,
    cx: x,
    cy: cy,
    rx: rx,
    ry: ry,
    fill: col(m[id]),
    stroke: k === id ? '#fff' : 'none',
    strokeWidth: "1.2",
    onClick: () => setK(id)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, v === 'f' ? 'Zepředu' : 'Zezadu')))), /*#__PURE__*/React.createElement("div", {
    className: "text-center text-sm mt-2 h-5"
  }, k ? M[k] + ': ' + +m[k].toFixed(1) + ' pracovních sérií' : 'Klepni na sval pro detail'));
}
const MBars = ({
  m,
  m2
}) => /*#__PURE__*/React.createElement("div", {
  className: "space-y-1.5"
}, MK.map(k => /*#__PURE__*/React.createElement("div", {
  key: k,
  className: "flex items-center gap-2 text-xs"
}, /*#__PURE__*/React.createElement("span", {
  className: "w-28 text-zinc-300 truncate"
}, M[k]), /*#__PURE__*/React.createElement("div", {
  className: "flex-1 relative h-3 bg-[#0c1118] rounded"
}, /*#__PURE__*/React.createElement("div", {
  className: "absolute top-0 h-3 bg-green-500/20",
  style: {
    left: '40%',
    width: '40%'
  }
}), /*#__PURE__*/React.createElement("div", {
  className: "absolute top-0 h-3 rounded",
  style: {
    width: Math.min(m[k], 25) / 25 * 100 + '%',
    background: col(m[k])
  }
})), /*#__PURE__*/React.createElement("span", {
  className: "w-7 text-right tabular-nums"
}, +m[k].toFixed(1)))), /*#__PURE__*/React.createElement("div", {
  className: "text-[11px] text-zinc-500"
}, "Zelen\xE9 p\xE1smo = orienta\u010Dn\u011B 10\u201320 s\xE9ri\xED t\xFDdn\u011B"));
function Sum({
  w,
  E,
  close,
  acts
}) {
  const m = msets([w], E);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg)',
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-[430px] mx-auto p-4 pb-10 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-start"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-3xl"
  }, w.name), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, fd(w.date))), /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: close
  }, "Zav\u0159\xEDt")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, [['Čas', fmt(w.dur)], ['Tonáž', Math.round(vol(w)) + ' kg'], ['Série', nsets([w])]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-2xl"
  }, b), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, a)))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement(Body, {
    m: m
  })), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement(MBars, {
    m: m
  })), w.items.map((i, x) => /*#__PURE__*/React.createElement("div", {
    key: x,
    className: "card"
  }, /*#__PURE__*/React.createElement("b", null, E[i.ex]?.name), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-300 mt-1"
  }, i.sets.map((s, y) => /*#__PURE__*/React.createElement("div", {
    key: y
  }, y + 1, ". ", s.w, " kg \xD7 ", s.r))))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, acts)));
}
function Picker({
  s,
  add,
  close,
  mut
}) {
  const [q, setQ] = useState('');
  const [nw, setNw] = useState(null);
  const [f, setF] = useState(null);
  const all = [...EX0, ...s.ex].filter(e => nz(e.name + ' ' + (e.al || '')).includes(nz(q)) && (!f || e.p.includes(f))).sort((a, b) => a.name.localeCompare(b.name, 'cs'));
  const tg = (f, k) => setNw(n => ({
    ...n,
    [f]: n[f].includes(k) ? n[f].filter(x => x !== k) : [...n[f], k]
  }));
  const save = () => {
    const id = 'c' + uid();
    mut(c => {
      c.ex.push({
        id,
        name: nw.name.trim(),
        p: nw.p,
        s: nw.s.filter(k => !nw.p.includes(k))
      });
    });
    add(id);
    close();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg)',
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-[430px] mx-auto p-4 pb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mb-3 sticky top-0 z-10 py-2",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp flex-1 !text-left px-3",
    placeholder: "Hledat cvik\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: close
  }, "Zav\u0159\xEDt")), nw ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp w-full !text-left px-3",
    placeholder: "N\xE1zev cviku",
    value: nw.name,
    onChange: e => setNw({
      ...nw,
      name: e.target.value
    })
  }), [['p', 'Primární svaly (100 %)'], ['s', 'Sekundární svaly (50 %)']].map(([f, t]) => /*#__PURE__*/React.createElement("div", {
    key: f
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400 mb-1"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, MK.map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'chip ' + (nw[f].includes(k) ? 'on' : ''),
    onClick: () => tg(f, k)
  }, M[k]))))), /*#__PURE__*/React.createElement("button", {
    className: "pri",
    disabled: !nw.name.trim() || !nw.p.length,
    style: {
      opacity: nw.name.trim() && nw.p.length ? 1 : .4
    },
    onClick: save
  }, "Ulo\u017Eit cvik")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mb-3"
  }, MK.map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'chip ' + (f === k ? 'on' : ''),
    onClick: () => setF(f === k ? null : k)
  }, M[k]))), /*#__PURE__*/React.createElement("button", {
    className: "b2 w-full mb-2",
    onClick: () => setNw({
      name: '',
      p: [],
      s: []
    })
  }, "+ Vlastn\xED cvik"), all.map(e => /*#__PURE__*/React.createElement("button", {
    key: e.id,
    className: "card w-full text-left mb-2",
    onClick: () => {
      add(e.id);
      close();
    }
  }, /*#__PURE__*/React.createElement("b", null, e.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, e.p.map(k => M[k]).join(', '), e.s.length ? ' (+ ' + e.s.map(k => M[k]).join(', ') + ')' : ''))))));
}
function Active({
  s,
  E,
  mut,
  now,
  setRest,
  fin,
  setPk,
  prev,
  setEx
}) {
  const a = s.act,
    el = Math.max(0, Math.floor((Date.now() - a.start) / 1000));
  const upd = (ix, i, f, v) => mut(c => {
    c.act.items[ix].sets[i][f] = v;
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, a.name), /*#__PURE__*/React.createElement("div", {
    className: "hd text-4xl tabular-nums"
  }, fmt(el))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400 text-right"
  }, "Pauza (s)", /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1 mt-1"
  }, [60, 90, 120].map(x => /*#__PURE__*/React.createElement("button", {
    key: x,
    className: 'b2 ' + (s.rd === x ? 'on' : ''),
    onClick: () => mut(c => {
      c.rd = x;
    })
  }, x)), /*#__PURE__*/React.createElement("input", {
    className: "inp w-12",
    inputMode: "numeric",
    value: s.rd,
    onChange: e => mut(c => {
      c.rd = parseInt(e.target.value) || 0;
    })
  })))), a.items.map((it, ix) => {
    const e = E[it.ex],
      p = prev(it.ex);
    return /*#__PURE__*/React.createElement("div", {
      key: ix,
      className: "card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between"
    }, /*#__PURE__*/React.createElement("button", {
      className: "text-left bg-transparent text-inherit",
      onClick: () => setEx(it.ex)
    }, /*#__PURE__*/React.createElement("b", null, e.name, " \uD83D\uDCC8"), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-zinc-400"
    }, e.p.map(k => M[k]).join(', ')), it.sets[0] && it.sets[0].t && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-semibold",
      style: {
        color: '#ff7a1a'
      }
    }, "Pl\xE1n opakov\xE1n\xED: ", [...new Set(it.sets.map(x => x.t))].join(', '))), /*#__PURE__*/React.createElement("button", {
      className: "text-zinc-500 px-2 bg-transparent",
      onClick: () => mut(c => {
        c.act.items.splice(ix, 1);
      })
    }, "\u2715")), it.sets.map((x, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: 'flex items-center gap-0.5 mt-2 ' + (x.done ? 'opacity-60' : '')
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-9 text-center leading-tight"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-sm text-zinc-300"
    }, i + 1), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-zinc-400"
    }, p && p[i] ? p[i].w + '×' + p[i].r : '–'), x.t && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold",
      style: {
        color: '#ff7a1a'
      }
    }, x.t)), /*#__PURE__*/React.createElement(St, {
      v: x.w,
      step: 2.5,
      on: v => upd(ix, i, 'w', v)
    }), /*#__PURE__*/React.createElement(St, {
      v: x.r,
      w: "w-9",
      on: v => upd(ix, i, 'r', v)
    }), /*#__PURE__*/React.createElement("button", {
      className: 'b ml-0.5 ' + (x.done ? '!bg-green-500 !text-black' : ''),
      onClick: () => {
        upd(ix, i, 'done', x.done ? 0 : 1);
        if (!x.done && s.rd) setRest({
          end: Date.now() + s.rd * 1000
        });
      }
    }, "\u2713"))), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2 mt-3"
    }, /*#__PURE__*/React.createElement("button", {
      className: "b2",
      onClick: () => mut(c => {
        const ss = c.act.items[ix].sets,
          l = ss[ss.length - 1] || {
            w: 20,
            r: 10
          };
        ss.push({
          w: l.w,
          r: l.r,
          done: 0
        });
      })
    }, "+ S\xE9rie"), /*#__PURE__*/React.createElement("button", {
      className: "b2",
      onClick: () => mut(c => {
        c.act.items[ix].sets.pop();
      })
    }, "\u2212 S\xE9rie")));
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2 w-full !py-3",
    onClick: () => setPk('act')
  }, "+ P\u0159idat cvik"), /*#__PURE__*/React.createElement("button", {
    className: "pri",
    onClick: fin
  }, "Ukon\u010Dit a ulo\u017Eit tr\xE9nink"));
}
function Tpls({
  s,
  E,
  mut,
  ed,
  setEd,
  setPk,
  start
}) {
  if (ed) {
    const ss = (i, fn) => setEd(e => ({
        ...e,
        items: e.items.map((x, k) => k === i ? {
          ...x,
          sets: fn(x.sets)
        } : x)
      })),
      up = (i, j, f, v) => ss(i, a => a.map((q, l) => l === j ? {
        ...q,
        [f]: v
      } : q));
    return /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("input", {
      className: "inp w-full !text-left px-3",
      placeholder: "N\xE1zev \u0161ablony",
      value: ed.name,
      onChange: e => setEd({
        ...ed,
        name: e.target.value
      })
    }), ed.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between"
    }, /*#__PURE__*/React.createElement("b", null, E[it.ex].name), /*#__PURE__*/React.createElement("button", {
      className: "text-zinc-500 px-2 bg-transparent",
      onClick: () => setEd(e => ({
        ...e,
        items: e.items.filter((_, j) => j !== i)
      }))
    }, "\u2715")), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-1 mt-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "flex-1 text-xs text-zinc-400"
    }, "Opakov\xE1n\xED pro v\u0161echny s\xE9rie (od \u2013 do)"), /*#__PURE__*/React.createElement("input", {
      className: "inp w-11",
      inputMode: "numeric",
      value: it.sets[0].r || '',
      onChange: e => ss(i, a => a.map(q => ({
        ...q,
        r: parseInt(e.target.value) || 0
      })))
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-zinc-500"
    }, "\u2013"), /*#__PURE__*/React.createElement("input", {
      className: "inp w-11",
      inputMode: "numeric",
      placeholder: "do",
      value: it.sets[0].r2 || '',
      onChange: e => ss(i, a => a.map(q => ({
        ...q,
        r2: parseInt(e.target.value) || 0
      })))
    })), it.sets.map((q, j) => /*#__PURE__*/React.createElement("div", {
      key: j,
      className: "flex items-center gap-0.5 mt-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-16 text-sm text-zinc-300"
    }, "S\xE9rie ", j + 1), /*#__PURE__*/React.createElement("input", {
      className: "inp w-11 ml-1",
      inputMode: "numeric",
      value: q.r || '',
      onChange: e => up(i, j, 'r', parseInt(e.target.value) || 0)
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-zinc-500"
    }, "\u2013"), /*#__PURE__*/React.createElement("input", {
      className: "inp w-11",
      inputMode: "numeric",
      placeholder: "do",
      value: q.r2 || '',
      onChange: e => up(i, j, 'r2', parseInt(e.target.value) || 0)
    }), /*#__PURE__*/React.createElement("button", {
      className: "text-zinc-500 px-2 bg-transparent",
      onClick: () => ss(i, a => a.length > 1 ? a.filter((_, l) => l !== j) : a)
    }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2 mt-3 items-center"
    }, /*#__PURE__*/React.createElement("button", {
      className: "b2 whitespace-nowrap shrink-0",
      onClick: () => ss(i, a => [...a, {
        ...(a[a.length - 1] || {
          r: 10
        })
      }])
    }, "+ S\xE9rie"), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-zinc-500"
    }, "Pl\xE1n opakov\xE1n\xED od \u2013 do (do je nepovinn\xE9). V\xE1hu a skute\u010Dn\xFD po\u010Det zap\xED\u0161e\u0161 a\u017E p\u0159i tr\xE9ninku.")))), /*#__PURE__*/React.createElement("button", {
      className: "b2 w-full !py-3",
      onClick: () => setPk('ed')
    }, "+ P\u0159idat cvik"), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      className: "pri",
      style: {
        opacity: ed.name.trim() && ed.items.length ? 1 : .4
      },
      onClick: () => {
        if (!ed.name.trim() || !ed.items.length) return;
        mut(c => {
          const x = {
              ...ed,
              name: ed.name.trim()
            },
            i = c.tpl.findIndex(t => t.id === x.id);
          i >= 0 ? c.tpl[i] = x : c.tpl.push(x);
        });
        setEd(null);
      }
    }, "Ulo\u017Eit \u0161ablonu"), /*#__PURE__*/React.createElement("button", {
      className: "b2",
      onClick: () => setEd(null)
    }, "Zru\u0161it")));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("button", {
    className: "pri",
    onClick: () => setEd({
      id: uid(),
      name: '',
      items: []
    })
  }, "+ Nov\xE1 \u0161ablona"), !s.tpl.length && /*#__PURE__*/React.createElement("div", {
    className: "text-zinc-400 text-sm"
  }, "Zat\xEDm \u017E\xE1dn\xE9 \u0161ablony. Vytvo\u0159 prvn\xED nebo ulo\u017E hotov\xFD tr\xE9nink z historie."), s.tpl.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl"
  }, t.name), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-zinc-400"
  }, cv(t.items.length))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400 my-2"
  }, t.items.map(i => E[i.ex]?.name + ' (' + (i.sets.every(q => q.r === i.sets[0].r && (q.r2 || 0) === (i.sets[0].r2 || 0)) ? i.sets.length + '×' + rr(i.sets[0]) : i.sets.map(q => rr(q)).join(', ')) + ')').join(' · ')), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b2 on",
    onClick: () => start(t)
  }, "Spustit"), /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: () => setEd(JSON.parse(JSON.stringify(t)))
  }, "Upravit"), /*#__PURE__*/React.createElement(Cf, {
    t: "Smazat",
    on: () => mut(c => {
      c.tpl = c.tpl.filter(x => x.id !== t.id);
    })
  })))));
}
function Weekly({
  s,
  E
}) {
  const [o, setO] = useState(0);
  const st = wstat(s.hist, wkAt(o), E);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => setO(o + 1)
  }, "\u2039"), /*#__PURE__*/React.createElement("b", null, wl(o)), /*#__PURE__*/React.createElement("button", {
    className: "b",
    style: {
      opacity: o ? 1 : .3
    },
    onClick: () => o && setO(o - 1)
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, [['Tréninky', st.n], ['Tonáž', st.v + ' kg'], ['Série', st.k]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-2xl"
  }, b), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, a)))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement(Body, {
    m: st.m
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-center gap-3 text-[11px] text-zinc-400 mt-1"
  }, /*#__PURE__*/React.createElement("span", null, "\u0161ed\xE1 = nic"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#ff7a1a'
    }
  }, "oran\u017Eov\xE1 = m\xE1lo"), /*#__PURE__*/React.createElement("span", {
    className: "text-green-400"
  }, "zelen\xE1 = 10\u201320"), /*#__PURE__*/React.createElement("span", {
    className: "text-red-400"
  }, "\u010Derven\xE1 = 20+"))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-lg mb-2"
  }, "Pracovn\xED s\xE9rie na partii"), /*#__PURE__*/React.createElement(MBars, {
    m: st.m
  })));
}
function Cmp({
  s,
  E
}) {
  const [a, setA] = useState(0),
    [b, setB] = useState(1),
    [sel, setSel] = useState(['bench', 'squat', 'dead', 'ohp']);
  const A = wstat(s.hist, wkAt(a), E),
    B = wstat(s.hist, wkAt(b), E),
    opts = Array.from({
      length: 12
    }, (_, i) => /*#__PURE__*/React.createElement("option", {
      key: i,
      value: i
    }, wl(i)));
  const used = [...new Set(s.hist.flatMap(w => w.items.map(i => i.ex)))].filter(x => E[x]);
  const sl = (v, f) => /*#__PURE__*/React.createElement("select", {
    className: "inp w-full !text-left px-2 !text-sm",
    value: v,
    onChange: e => f(+e.target.value)
  }, opts);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 text-xs text-zinc-400 -mb-1"
  }, /*#__PURE__*/React.createElement("span", null, "A \xB7 oran\u017Eov\xE1"), /*#__PURE__*/React.createElement("span", null, "B \xB7 \u0161ed\xE1")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, sl(a, setA), sl(b, setB)), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-sm"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "text-zinc-400 text-xs"
  }, /*#__PURE__*/React.createElement("td", null), /*#__PURE__*/React.createElement("td", {
    className: "text-right"
  }, "A"), /*#__PURE__*/React.createElement("td", {
    className: "text-right"
  }, "B"), /*#__PURE__*/React.createElement("td", {
    className: "text-right"
  }, "Rozd\xEDl"))), /*#__PURE__*/React.createElement("tbody", null, [['Tréninky', A.n, B.n], ['Tonáž (kg)', A.v, B.v], ['Série', A.k, B.k]].map(([t, x, y]) => /*#__PURE__*/React.createElement("tr", {
    key: t,
    className: "border-t border-[#243040]"
  }, /*#__PURE__*/React.createElement("td", {
    className: "py-2"
  }, t), /*#__PURE__*/React.createElement("td", {
    className: "text-right hd text-lg"
  }, x), /*#__PURE__*/React.createElement("td", {
    className: "text-right hd text-lg text-zinc-400"
  }, y), /*#__PURE__*/React.createElement("td", {
    className: "text-right"
  }, pct(x, y))))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-lg mb-2"
  }, "S\xE9rie podle parti\xED ", /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-normal text-zinc-400"
  }, "(oran\u017Eov\xE1 = A, \u0161ed\xE1 = B)")), MK.map(k => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "text-xs mb-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("span", null, M[k]), /*#__PURE__*/React.createElement("span", null, +A.m[k].toFixed(1), " / ", +B.m[k].toFixed(1), " \xB7 ", pct(A.m[k], B.m[k]))), [[A.m[k], '#ff7a1a'], [B.m[k], '#5b6b80']].map(([v, c], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "h-2 rounded bg-[#0c1118] mt-0.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-2 rounded",
    style: {
      width: Math.min(v, 25) / 25 * 100 + '%',
      background: c
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-lg mb-2"
  }, "Odhad 1RM (Epley) a max. v\xE1ha"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mb-3"
  }, used.map(x => /*#__PURE__*/React.createElement("button", {
    key: x,
    className: 'chip ' + (sel.includes(x) ? 'on' : ''),
    onClick: () => setSel(sel.includes(x) ? sel.filter(y => y !== x) : [...sel, x])
  }, E[x].name))), sel.filter(x => E[x]).map(x => {
    const p = e1(s.hist, wkAt(a), x),
      q = e1(s.hist, wkAt(b), x);
    return /*#__PURE__*/React.createElement("div", {
      key: x,
      className: "flex justify-between text-sm py-1.5 border-t border-[#243040]"
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-2/5"
    }, E[x].name), /*#__PURE__*/React.createElement("span", null, p.e || '–', " / ", q.e || '–', " kg"), /*#__PURE__*/React.createElement("span", null, pct(p.e, q.e)));
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-zinc-500 mt-1"
  }, "Zobrazeno A / B. Max. v\xE1ha se bere z nejt\u011B\u017E\u0161\xED s\xE9rie t\xFDdne.")));
}
const exSess = (h, id) => h.filter(w => w.items.some(i => i.ex === id)).sort((a, b) => a.date - b.date).map(w => {
  const ss = w.items.filter(i => i.ex === id).flatMap(i => i.sets);
  return {
    date: w.date,
    ss,
    e: Math.round(Math.max(...ss.map(s => s.w * (1 + s.r / 30)))),
    mx: Math.max(...ss.map(s => s.w)),
    v: Math.round(ss.reduce((a, s) => a + s.w * s.r, 0))
  };
});
function ExHist({
  s,
  E,
  id,
  close
}) {
  const [m, setM] = useState('e'),
    e = E[id],
    S = exSess(s.hist, id),
    K = {
      e: '1RM',
      mx: 'Max. váha',
      v: 'Objem'
    };
  let rec = 0;
  const prs = S.map(x => {
    const n = x.e > rec;
    if (n) rec = x.e;
    return n;
  });
  const vals = S.map(x => x[m]),
    lo = Math.min(...vals),
    hi = Math.max(...vals),
    pad = hi - lo || 1;
  const X = i => S.length > 1 ? 14 + i / (S.length - 1) * 276 : 150,
    Y = v => 100 - (v - lo) / pad * 80;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg)',
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-[430px] mx-auto p-4 pb-10 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-start"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-3xl"
  }, e?.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, e?.p.map(k => M[k]).join(', '))), /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: close
  }, "Zav\u0159\xEDt")), !S.length ? /*#__PURE__*/React.createElement("div", {
    className: "text-zinc-400 text-sm"
  }, "Tento cvik zat\xEDm nem\xE1 \u017E\xE1dn\xFD ulo\u017Een\xFD tr\xE9nink.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, [['Nejlepší 1RM', Math.max(...S.map(x => x.e)) + ' kg'], ['Max. váha', Math.max(...S.map(x => x.mx)) + ' kg'], ['Tréninků', S.length]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-2xl"
  }, b), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, a)))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5 mb-2"
  }, Object.entries(K).map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'chip ' + (m === k ? 'on' : ''),
    onClick: () => setM(k)
  }, t))), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 300 120",
    className: "w-full"
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: "#ff7a1a",
    strokeWidth: "2.5",
    points: S.map((x, i) => X(i) + ',' + Y(x[m])).join(' ')
  }), S.map((x, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: X(i),
    cy: Y(x[m]),
    r: "3.5",
    fill: prs[i] ? '#2fd16f' : '#ff7a1a'
  })), /*#__PURE__*/React.createElement("text", {
    x: "2",
    y: "12",
    fill: "#8795a8",
    fontSize: "10"
  }, hi), /*#__PURE__*/React.createElement("text", {
    x: "2",
    y: "116",
    fill: "#8795a8",
    fontSize: "10"
  }, lo)), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-[11px] text-zinc-500"
  }, /*#__PURE__*/React.createElement("span", null, new Date(S[0].date).toLocaleDateString('cs-CZ')), /*#__PURE__*/React.createElement("span", null, "zelen\xE1 = nov\xFD rekord 1RM"), /*#__PURE__*/React.createElement("span", null, new Date(S[S.length - 1].date).toLocaleDateString('cs-CZ'))), S.length > 1 && /*#__PURE__*/React.createElement("div", {
    className: "text-sm mt-2"
  }, "Zm\u011Bna od prvn\xEDho z\xE1znamu: ", pct(S[S.length - 1][m], S[0][m]))), S.map((x, i) => ({
    ...x,
    pr: prs[i]
  })).reverse().map((x, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("b", null, fd(x.date)), /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-zinc-400"
  }, "1RM ", x.e, " kg", x.pr ? ' 🏆' : '')), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-300 mt-1"
  }, x.ss.map(q => q.w + '×' + q.r).join(' · ')))))));
}
function Exs({
  s,
  E,
  setEx
}) {
  const [q, setQ] = useState('');
  const ids = [...new Set(s.hist.flatMap(w => w.items.map(i => i.ex)))].filter(x => E[x]).map(id => ({
    id,
    S: exSess(s.hist, id)
  })).filter(o => nz(E[o.id].name + ' ' + (E[o.id].al || '')).includes(nz(q))).sort((a, b) => b.S[b.S.length - 1].date - a.S[a.S.length - 1].date);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp w-full !text-left px-3",
    placeholder: "Hledat cvik\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), !ids.length && /*#__PURE__*/React.createElement("div", {
    className: "text-zinc-400 text-sm"
  }, "Zat\xEDm \u017E\xE1dn\xE9 odcvi\u010Den\xE9 cviky."), ids.map(({
    id,
    S
  }) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: "card w-full text-left flex justify-between items-center",
    onClick: () => setEx(id)
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, E[id].name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, S.length, "\xD7 \xB7 posledn\xED ", new Date(S[S.length - 1].date).toLocaleDateString('cs-CZ'))), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-xl"
  }, S[S.length - 1].e, " kg"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs"
  }, S.length > 1 ? pct(S[S.length - 1].e, S[0].e) : '')))));
}
function Muscles({
  s,
  E,
  setEx
}) {
  const [sub, setSub] = useState('w');
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, [['w', 'Týden'], ['c', 'Srovnání'], ['x', 'Cviky']].map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'b2 !py-3 ' + (sub === k ? 'on' : ''),
    onClick: () => setSub(k)
  }, t))), sub === 'w' ? /*#__PURE__*/React.createElement(Weekly, {
    s: s,
    E: E
  }) : sub === 'c' ? /*#__PURE__*/React.createElement(Cmp, {
    s: s,
    E: E
  }) : /*#__PURE__*/React.createElement(Exs, {
    s: s,
    E: E,
    setEx: setEx
  }));
}
function Hist({
  s,
  E,
  setDet
}) {
  const [v, setV] = useState('l'),
    n = new Date(),
    [cm, setCm] = useState({
      y: n.getFullYear(),
      m: n.getMonth()
    }),
    [cd, setCd] = useState(null);
  const H = [...s.hist].sort((a, b) => b.date - a.date);
  const row = w => /*#__PURE__*/React.createElement("button", {
    key: w.id,
    className: "card w-full text-left flex justify-between mb-2",
    onClick: () => setDet(w.id)
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, w.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, fd(w.date), " \xB7 ", fmt(w.dur))), /*#__PURE__*/React.createElement("div", {
    className: "text-right text-sm"
  }, Math.round(vol(w)), " kg", /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, cv(w.items.length))));
  const same = (t, d) => {
    const x = new Date(t);
    return x.getFullYear() === cm.y && x.getMonth() === cm.m && x.getDate() === d;
  };
  const lead = (new Date(cm.y, cm.m, 1).getDay() + 6) % 7,
    days = new Date(cm.y, cm.m + 1, 0).getDate();
  const go = d => {
    const x = new Date(cm.y, cm.m + d, 1);
    setCm({
      y: x.getFullYear(),
      m: x.getMonth()
    });
    setCd(null);
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 mb-3"
  }, [['l', 'Seznam'], ['c', 'Kalendář']].map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'b2 !py-3 ' + (v === k ? 'on' : ''),
    onClick: () => setV(k)
  }, t))), !H.length && /*#__PURE__*/React.createElement("div", {
    className: "text-zinc-400 text-sm"
  }, "Historie je pr\xE1zdn\xE1. Spus\u0165 prvn\xED tr\xE9nink na z\xE1lo\u017Ece Tr\xE9nink."), v === 'l' ? H.map(row) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => go(-1)
  }, "\u2039"), /*#__PURE__*/React.createElement("b", {
    className: "capitalize"
  }, new Date(cm.y, cm.m, 1).toLocaleDateString('cs-CZ', {
    month: 'long',
    year: 'numeric'
  })), /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => go(1)
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-7 gap-1 text-center text-xs mb-3"
  }, ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    className: "text-zinc-500"
  }, d)), Array.from({
    length: lead
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: 'l' + i
  })), Array.from({
    length: days
  }, (_, i) => i + 1).map(d => {
    const has = H.some(w => same(w.date, d));
    return /*#__PURE__*/React.createElement("button", {
      key: d,
      className: 'h-10 rounded-lg ' + (cd === d ? 'on' : has ? '' : 'bg-transparent'),
      style: has && cd !== d ? {
        background: '#2b3a4f'
      } : {},
      onClick: () => setCd(d)
    }, d, has && /*#__PURE__*/React.createElement("div", {
      className: "text-[8px] leading-none",
      style: {
        color: cd === d ? '#140a02' : '#ff7a1a'
      }
    }, "\u25CF"));
  })), cd && (H.filter(w => same(w.date, cd)).map(row).concat([]).length ? H.filter(w => same(w.date, cd)).map(row) : /*#__PURE__*/React.createElement("div", {
    className: "text-zinc-400 text-sm"
  }, "Tento den bez tr\xE9ninku."))));
}
const CK = ['sn', 'sd', 'ob', 'so', 've'],
  CN = {
    sn: 'Snídaně',
    sd: 'Svačina dopolední',
    ob: 'Oběd',
    so: 'Svačina odpolední',
    ve: 'Večeře'
  },
  PP = {
    E: 'Eliška',
    M: 'Martin'
  };
const GOAL0 = {},
  gt = g => g[0] + ' kcal · B ' + g[1] + ' · S ' + g[2] + ' · T ' + g[3];
let GOAL = GOAL0;
const surl = () => SheetSync.url(),
  pullSheet = u => SheetSync.pull(u),
  mergeSheet = (c, j, s) => SheetSync.merge(c, j, s),
  hasBak = () => {
    try {
      return !!localStorage.getItem('silovy1_backup');
    } catch (e) {
      return false;
    }
  },
  AV = '5';
const calc = (it, F) => {
  const t = {
    k: 0,
    b: 0,
    s: 0,
    t: 0,
    v: 0,
    p: 0,
    x: 0
  };
  it.forEach(({
    f,
    q
  }) => {
    const o = F[f];
    if (!o) return;
    const m = o.u === 'k' ? q : q / 100;
    ['k', 'b', 's', 't', 'v', 'p'].forEach(a => t[a] += o[a] * m);
    if (!o.p) t.x = 1;
  });
  return t;
};
const r1 = n => Math.round(n * 10) / 10,
  kc = n => Math.round(n),
  pr = n => n.toFixed(2).replace('.', ',') + ' Kč',
  qs = (o, q) => q + (o.u === 'k' ? ' ks' : ' g');
const Mc = ({
  t
}) => /*#__PURE__*/React.createElement("div", {
  className: "flex gap-2 text-xs mt-1"
}, /*#__PURE__*/React.createElement("b", {
  style: {
    color: '#ff7a1a'
  }
}, kc(t.k), " kcal"), /*#__PURE__*/React.createElement("span", null, "B ", r1(t.b)), /*#__PURE__*/React.createElement("span", null, "S ", r1(t.s)), /*#__PURE__*/React.createElement("span", null, "T ", r1(t.t)), /*#__PURE__*/React.createElement("span", {
  className: "ml-auto text-zinc-400"
}, t.p ? pr(t.p) + (t.x ? '*' : '') : '—'));
const Pg = ({
  title,
  sub,
  close,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: 'var(--bg)',
    minHeight: '100vh'
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "max-w-[430px] mx-auto p-4 pb-10 space-y-3"
}, /*#__PURE__*/React.createElement("div", {
  className: "flex justify-between items-start"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
  className: "text-3xl"
}, title), /*#__PURE__*/React.createElement("div", {
  className: "text-xs text-zinc-400"
}, sub)), /*#__PURE__*/React.createElement("button", {
  className: "b2",
  onClick: close
}, "Zav\u0159\xEDt")), children));
function Meals({
  s,
  F,
  setMl,
  doSync,
  msg
}) {
  const [w, setW] = useState('E'),
    [q, setQ] = useState('');
  const ms = s.meals.filter(m => m.o === w).sort((a, b) => a.n.localeCompare(b.n, 'cs', {
    numeric: true
  }));
  const fl = [...s.food].filter(f => nz(f.n).includes(nz(q))).sort((a, b) => a.n.localeCompare(b.n, 'cs'));
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1 text-xs text-zinc-400"
  }, msg || (s.sync ? 'Z tabulky: ' + new Date(s.sync.t).toLocaleString('cs-CZ', {
    day: 'numeric',
    month: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }) + (s.sync.miss ? ' · nenalezeno ' + s.sync.miss + ' ingrediencí' : '') : 'Zatím nenačteno z tabulky')), /*#__PURE__*/React.createElement("button", {
    className: "b2 whitespace-nowrap",
    onClick: doSync
  }, "\u21BB Aktualizovat")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, [['E', 'Eliška'], ['M', 'Martin'], ['F', 'Potraviny']].map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'b2 !py-3 ' + (w === k ? 'on' : ''),
    onClick: () => setW(k)
  }, t))), w === 'F' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp flex-1 !text-left px-3",
    placeholder: "Hledat potravinu\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2 on whitespace-nowrap",
    onClick: () => setMl({
      t: 'food',
      f: null
    })
  }, "+ Potravina")), fl.map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    className: "card w-full text-left",
    onClick: () => setMl({
      t: 'food',
      f
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("b", null, f.n), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-zinc-400"
  }, f.u === 'k' ? 'na 1 ks' : 'na 100 g')), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-300 mt-1"
  }, f.k, " kcal \xB7 B ", f.b, " \xB7 S ", f.s, " \xB7 T ", f.t, " \xB7 ", f.p ? pr(f.p) : 'cena –'))), !fl.length && /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Nic nenalezeno. P\u0159idej novou potravinu tla\u010D\xEDtkem naho\u0159e.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "pri",
    onClick: () => setMl({
      t: 'edit',
      m: {
        id: 'm' + uid(),
        o: w,
        c: 'ob',
        n: '',
        it: []
      }
    })
  }, "+ Nov\xE9 j\xEDdlo"), GOAL[w] && Object.keys(GOAL[w]).length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, "Denn\xED c\xEDl ", PP[w]), /*#__PURE__*/React.createElement("b", null, gt([0, 1, 2, 3].map(i => Object.values(GOAL[w]).reduce((a, g) => a + g[i], 0))))), CK.map(c => {
    const l = ms.filter(m => m.c === c);
    return l.length ? /*#__PURE__*/React.createElement("div", {
      key: c
    }, /*#__PURE__*/React.createElement("div", {
      className: "hd text-2xl mt-2"
    }, CN[c], " ", /*#__PURE__*/React.createElement("span", {
      className: "text-sm text-zinc-500"
    }, l.length)), GOAL[w] && GOAL[w][c] && /*#__PURE__*/React.createElement("div", {
      className: "text-xs mb-2 font-semibold",
      style: {
        color: '#ff7a1a'
      }
    }, "C\xEDl: ", gt(GOAL[w][c])), l.map(m => /*#__PURE__*/React.createElement("button", {
      key: m.id,
      className: "card w-full text-left mb-2",
      onClick: () => setMl({
        t: 'view',
        id: m.id
      })
    }, /*#__PURE__*/React.createElement("b", null, m.n), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-zinc-400"
    }, m.it.map(i => F[i.f] ? F[i.f].n + ' ' + qs(F[i.f], i.q) : '').join(' · ')), /*#__PURE__*/React.createElement(Mc, {
      t: calc(m.it, F)
    })))) : null;
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-zinc-500"
  }, "* u n\u011Bkter\xFDch potravin chyb\xED cena")));
}
function PickF({
  s,
  on,
  close,
  nw
}) {
  const [q, setQ] = useState('');
  return /*#__PURE__*/React.createElement(Pg, {
    title: "P\u0159idat potravinu",
    close: close
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 sticky top-0 z-10 py-2",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp flex-1 !text-left px-3",
    placeholder: "Hledat potravinu\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2 on whitespace-nowrap",
    onClick: nw
  }, "+ Nov\xE1")), [...s.food].filter(f => nz(f.n).includes(nz(q))).sort((a, b) => a.n.localeCompare(b.n, 'cs')).map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    className: "card w-full text-left",
    onClick: () => on(f)
  }, /*#__PURE__*/React.createElement("b", null, f.n), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, f.k, " kcal ", f.u === 'k' ? '/ ks' : '/ 100 g', " \xB7 B ", f.b, " \xB7 S ", f.s, " \xB7 T ", f.t))));
}
function FoodForm({
  s,
  f0,
  mut,
  done,
  close
}) {
  const [d, setD] = useState(() => f0 ? {
    ...f0,
    k: String(f0.k),
    b: String(f0.b),
    s: String(f0.s),
    t: String(f0.t),
    v: String(f0.v),
    p: String(f0.p)
  } : {
    n: '',
    u: 'g',
    k: '',
    b: '',
    s: '',
    t: '',
    v: '',
    p: ''
  });
  const N = x => parseFloat(String(x).replace(',', '.')) || 0,
    used = f0 ? s.meals.filter(m => m.it.some(i => i.f === f0.id)).length : 0;
  const save = () => {
    if (!d.n.trim()) return;
    const f = {
      id: f0 ? f0.id : 'f' + uid(),
      n: d.n.trim(),
      u: d.u,
      k: N(d.k),
      b: N(d.b),
      s: N(d.s),
      t: N(d.t),
      v: N(d.v),
      p: N(d.p)
    };
    mut(c => {
      const i = c.food.findIndex(y => y.id === f.id);
      i >= 0 ? c.food[i] = f : c.food.push(f);
    });
    done(f);
  };
  return /*#__PURE__*/React.createElement(Pg, {
    title: f0 ? 'Upravit potravinu' : 'Nová potravina',
    sub: 'Hodnoty ' + (d.u === 'k' ? 'na 1 kus' : 'na 100 g'),
    close: close
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp w-full !text-left px-3",
    placeholder: "N\xE1zev potraviny",
    value: d.n,
    onChange: e => setD({
      ...d,
      n: e.target.value
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5"
  }, [['g', 'Gramy (hodnoty na 100 g)'], ['k', 'Kusy (hodnoty na 1 ks)']].map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'chip ' + (d.u === k ? 'on' : ''),
    onClick: () => setD({
      ...d,
      u: k
    })
  }, t))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, [['k', 'Kalorie (kcal)'], ['b', 'Bílkoviny (g)'], ['s', 'Sacharidy (g)'], ['t', 'Tuky (g)'], ['v', 'Vláknina (g)'], ['p', 'Cena (Kč ' + (d.u === 'k' ? 'za kus' : 'za 100 g') + ')']].map(([k, t]) => /*#__PURE__*/React.createElement("label", {
    key: k,
    className: "text-xs text-zinc-400"
  }, t, /*#__PURE__*/React.createElement("input", {
    className: "inp w-full mt-1",
    inputMode: "decimal",
    value: d[k],
    onChange: e => setD({
      ...d,
      [k]: e.target.value
    })
  })))), /*#__PURE__*/React.createElement("button", {
    className: "pri",
    style: {
      opacity: d.n.trim() ? 1 : .4
    },
    onClick: save
  }, "Ulo\u017Eit potravinu"), f0 && (used ? /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, "Potravina je pou\u017Eit\xE1 v j\xEDdlech (", used, "), smazat ji nejde.") : /*#__PURE__*/React.createElement(Cf, {
    c: "b2 w-full !py-3",
    t: "Smazat potravinu",
    on: () => {
      mut(c => {
        c.food = c.food.filter(y => y.id !== f0.id);
      });
      close();
    }
  })));
}
function MealEdit({
  s,
  F,
  mut,
  m0,
  setMl
}) {
  const [m, setM] = useState(m0),
    [pk, setPk] = useState(0),
    [nf, setNf] = useState(0),
    t = calc(m.it, F);
  const add = f => {
    setM(d => ({
      ...d,
      it: [...d.it, {
        f: f.id,
        q: f.u === 'k' ? 1 : 100
      }]
    }));
    setPk(0);
    setNf(0);
  };
  const save = () => {
    if (!m.n.trim() || !m.it.length) return;
    mut(c => {
      const d = {
          ...m,
          n: m.n.trim()
        },
        i = c.meals.findIndex(y => y.id === d.id);
      i >= 0 ? c.meals[i] = d : c.meals.push(d);
    });
    setMl({
      t: 'view',
      id: m.id
    });
  };
  if (nf) return /*#__PURE__*/React.createElement(FoodForm, {
    s: s,
    f0: null,
    mut: mut,
    done: add,
    close: () => setNf(0)
  });
  if (pk) return /*#__PURE__*/React.createElement(PickF, {
    s: s,
    on: add,
    close: () => setPk(0),
    nw: () => {
      setPk(0);
      setNf(1);
    }
  });
  return /*#__PURE__*/React.createElement(Pg, {
    title: m0.n ? 'Upravit jídlo' : 'Nové jídlo',
    sub: PP[m.o] + ' · ' + CN[m.c],
    close: () => setMl(m0.n ? {
      t: 'view',
      id: m.id
    } : null)
  }, /*#__PURE__*/React.createElement("input", {
    className: "inp w-full !text-left px-3",
    placeholder: "N\xE1zev j\xEDdla",
    value: m.n,
    onChange: e => setM({
      ...m,
      n: e.target.value
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5"
  }, Object.entries(PP).map(([k, x]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'chip ' + (m.o === k ? 'on' : ''),
    onClick: () => setM({
      ...m,
      o: k
    })
  }, x))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, CK.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    className: 'chip ' + (m.c === c ? 'on' : ''),
    onClick: () => setM({
      ...m,
      c
    })
  }, CN[c]))), m.it.map((i, x) => {
    const o = F[i.f];
    if (!o) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: x,
      className: "card flex items-center gap-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex-1 text-sm"
    }, o.n), /*#__PURE__*/React.createElement(St, {
      v: i.q,
      step: o.u === 'k' ? 1 : 10,
      w: "w-14",
      on: v => setM(d => ({
        ...d,
        it: d.it.map((y, j) => j === x ? {
          ...y,
          q: v
        } : y)
      }))
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-zinc-400 w-5"
    }, o.u === 'k' ? 'ks' : 'g'), /*#__PURE__*/React.createElement("button", {
      className: "text-zinc-500 px-1 bg-transparent",
      onClick: () => setM(d => ({
        ...d,
        it: d.it.filter((_, j) => j !== x)
      }))
    }, "\u2715"));
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2 w-full !py-3",
    onClick: () => setPk(1)
  }, "+ P\u0159idat potravinu"), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement(Mc, {
    t: t
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400 mt-1"
  }, "Vl\xE1knina ", r1(t.v), " g")), /*#__PURE__*/React.createElement("button", {
    className: "pri",
    style: {
      opacity: m.n.trim() && m.it.length ? 1 : .4
    },
    onClick: save
  }, "Ulo\u017Eit j\xEDdlo"));
}
function MealOv({
  s,
  F,
  mut,
  ml,
  setMl
}) {
  const close = () => setMl(null);
  if (ml.t === 'food') return /*#__PURE__*/React.createElement(FoodForm, {
    s: s,
    f0: ml.f,
    mut: mut,
    done: close,
    close: close
  });
  if (ml.t === 'edit') return /*#__PURE__*/React.createElement(MealEdit, {
    s: s,
    F: F,
    mut: mut,
    m0: ml.m,
    setMl: setMl
  });
  const m = s.meals.find(x => x.id === ml.id);
  if (!m) return null;
  const t = calc(m.it, F);
  return /*#__PURE__*/React.createElement(Pg, {
    title: m.n,
    sub: PP[m.o] + ' · ' + CN[m.c],
    close: close
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-4 gap-2 text-center"
  }, [['kcal', kc(t.k)], ['Bílk.', r1(t.b)], ['Sach.', r1(t.s)], ['Tuky', r1(t.t)]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a,
    className: "card !p-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-2xl"
  }, b), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-zinc-400"
  }, a)))), m.it.map((i, x) => {
    const o = F[i.f];
    if (!o) return null;
    const k = o.u === 'k' ? i.q : i.q / 100;
    return /*#__PURE__*/React.createElement("div", {
      key: x,
      className: "card flex justify-between text-sm"
    }, /*#__PURE__*/React.createElement("span", null, o.n, " ", /*#__PURE__*/React.createElement("span", {
      className: "text-zinc-400"
    }, qs(o, i.q))), /*#__PURE__*/React.createElement("span", {
      className: "text-zinc-300 text-xs"
    }, kc(o.k * k), " kcal \xB7 B ", r1(o.b * k)));
  }), GOAL[m.o] && GOAL[m.o][m.c] && /*#__PURE__*/React.createElement("div", {
    className: "card text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400 mb-1"
  }, "C\xEDl (", CN[m.c].toLowerCase(), "): ", gt(GOAL[m.o][m.c])), "Oproti c\xEDli: ", [['kcal', t.k, GOAL[m.o][m.c][0]], ['B', t.b, GOAL[m.o][m.c][1]], ['S', t.s, GOAL[m.o][m.c][2]], ['T', t.t, GOAL[m.o][m.c][3]]].map(([a, v, c]) => a + ' ' + (v - c >= 0 ? '+' : '−') + r1(Math.abs(v - c))).join(' · ')), /*#__PURE__*/React.createElement("div", {
    className: "card text-sm"
  }, "Vl\xE1knina ", r1(t.v), " g \xB7 Cena ", t.p ? pr(t.p) + (t.x ? ' (u některé potraviny chybí cena)' : '') : '—'), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b2 on",
    onClick: () => setMl({
      t: 'edit',
      m: JSON.parse(JSON.stringify(m))
    })
  }, "Upravit"), /*#__PURE__*/React.createElement(Cf, {
    t: "Smazat",
    on: () => {
      mut(c => {
        c.meals = c.meals.filter(y => y.id !== m.id);
      });
      close();
    }
  })));
}
function App() {
  const [s, set] = useStore(),
    [tab, setTab] = useState('t'),
    [now, setNow] = useState(Date.now()),
    [rest, setRest] = useState(null),
    [sum, setSum] = useState(null),
    [det, setDet] = useState(null),
    [pk, setPk] = useState(null),
    [ed, setEd] = useState(null),
    [pick, setPick] = useState(0),
    [cfg, setCfg] = useState(0),
    [exh, setExh] = useState(null),
    [ip, setIp] = useState(null),
    [ml, setMl] = useState(null),
    [msg, setMsg] = useState('');
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  useEffect(() => {
    const h = e => {
      e.preventDefault();
      setIp(e);
    };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);
  useEffect(() => {
    if (rest && now >= rest.end) {
      try {
        navigator.vibrate && navigator.vibrate([200, 100, 200]);
      } catch (e) {}
      setRest(null);
    }
  }, [now]);
  const mut = f => set(p => {
    const c = JSON.parse(JSON.stringify(p));
    f(c);
    return c;
  });
  GOAL = s.goals || GOAL0;
  const doSync = async () => {
    const u = surl();
    if (!u) {
      setMsg('Adresa tabulky není nastavená (⚙ Nastavení).');
      return;
    }
    setMsg('Načítám z tabulky…');
    try {
      const j = await pullSheet(u);
      mut(c => {
        mergeSheet(c, j, 'sheet');
      });
      setMsg('');
    } catch (e) {
      setMsg('Aktualizace se nepodařila (' + (e.name === 'AbortError' ? 'vypršel čas' : e.message) + '). Zůstávají uložená data.');
    }
  };
  useEffect(() => {
    (async () => {
      try {
        const d = await SheetSync.loadData(),
          v = d && (d.version || d.updated);
        if (v && v !== s.dv) mut(c => {
          mergeSheet(c, d, 'data');
          c.dv = v;
        });
      } catch (e) {}
      if (surl() && navigator.onLine !== false) doSync();
    })();
  }, []);
  const E = useMemo(() => Object.fromEntries([...EX0, ...s.ex].map(e => [e.id, e])), [s.ex]),
    F = useMemo(() => Object.fromEntries(s.food.map(f => [f.id, f])), [s.food]);
  const prev = ex => {
    const H = [...s.hist].sort((a, b) => b.date - a.date);
    for (const w of H) {
      const i = w.items.find(i => i.ex === ex);
      if (i) return i.sets;
    }
    return null;
  };
  const mkSets = (ex, n, r, w) => {
    const p = prev(ex);
    return Array.from({
      length: n
    }, (_, i) => {
      const q = p && (p[i] || p[p.length - 1]);
      return {
        w: q ? q.w : w,
        r: q ? q.r : r,
        done: 0
      };
    });
  };
  const start = t => {
    mut(c => {
      c.act = {
        name: t ? t.name : 'Trénink',
        start: Date.now(),
        items: t ? t.items.map(it => ({
          ex: it.ex,
          sets: it.sets.map((q, i) => {
            const p = prev(it.ex),
              o = p && (p[i] || p[p.length - 1]);
            return {
              w: o ? o.w : q.w || 0,
              r: q.r,
              done: 0,
              t: q.r2 > q.r ? q.r + '–' + q.r2 : String(q.r)
            };
          })
        })) : []
      };
    });
    setTab('t');
    setPick(0);
  };
  const addEx = id => {
    if (pk === 'act') mut(c => {
      c.act.items.push({
        ex: id,
        sets: mkSets(id, 3, 10, 20)
      });
    });else setEd(e => ({
      ...e,
      items: [...e.items, {
        ex: id,
        sets: [{
          r: 10
        }, {
          r: 10
        }, {
          r: 10
        }]
      }]
    }));
  };
  const fin = () => {
    const a = s.act;
    const items = a.items.map(i => ({
      ex: i.ex,
      sets: i.sets.filter(x => x.done).map(({
        w,
        r
      }) => ({
        w,
        r
      }))
    })).filter(i => i.sets.length);
    if (!items.length) {
      mut(c => {
        c.act = null;
      });
      setRest(null);
      return;
    }
    const w = {
      id: uid(),
      date: Date.now(),
      dur: Math.round((Date.now() - a.start) / 1000),
      name: a.name,
      items
    };
    mut(c => {
      c.hist.push(w);
      c.act = null;
    });
    setRest(null);
    setSum(w.id);
  };
  const sw = sum && s.hist.find(w => w.id === sum),
    dw = det && s.hist.find(w => w.id === det),
    ov = !!(sw || dw || exh || pk || ml),
    sy = useRef(0),
    ovr = useRef(false);
  ovr.current = ov;
  useEffect(() => {
    const h = () => {
      if (!ovr.current) sy.current = window.scrollY;
    };
    window.addEventListener('scroll', h, {
      passive: true
    });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useEffect(() => {
    window.scrollTo(0, ov ? 0 : sy.current);
  }, [ov]);
  const T = {
    t: 'Trénink',
    s: 'Šablony',
    m: 'Svaly & Progres',
    h: 'Historie',
    j: 'Jídelníček'
  };
  const cur = wstat(s.hist, wkAt(0), E),
    last = [...s.hist].sort((a, b) => b.date - a.date)[0],
    left = rest ? Math.max(0, Math.ceil((rest.end - Date.now()) / 1000)) : 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-[430px] mx-auto relative",
    style: {
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4",
    style: {
      paddingBottom: 170,
      display: ov ? 'none' : undefined
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center mb-3"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-4xl"
  }, T[tab]), /*#__PURE__*/React.createElement("button", {
    className: "b",
    onClick: () => setCfg(1)
  }, "\u2699")), tab === 't' && (s.act ? /*#__PURE__*/React.createElement(Active, {
    s: s,
    E: E,
    mut: mut,
    now: now,
    setRest: setRest,
    fin: fin,
    setPk: setPk,
    prev: prev,
    setEx: setExh
  }) : /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, [['Tréninky týdne', cur.n], ['Tonáž týdne', cur.v + ' kg'], ['Série týdne', cur.k]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hd text-2xl"
  }, b), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, a)))), /*#__PURE__*/React.createElement("button", {
    className: "pri",
    style: {
      padding: 22,
      fontSize: 26
    },
    onClick: () => setPick(!pick)
  }, "Spustit tr\xE9nink"), pick ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "card w-full text-left",
    onClick: () => start(null)
  }, /*#__PURE__*/React.createElement("b", null, "Pr\xE1zdn\xFD tr\xE9nink"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, "Cviky p\u0159id\xE1\u0161 za pochodu")), s.tpl.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    className: "card w-full text-left",
    onClick: () => start(t)
  }, /*#__PURE__*/React.createElement("b", null, t.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, cv(t.items.length))))) : null, last && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400 mb-1"
  }, "Posledn\xED tr\xE9nink"), /*#__PURE__*/React.createElement("button", {
    className: "card w-full text-left flex justify-between",
    onClick: () => setDet(last.id)
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, last.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, fd(last.date))), /*#__PURE__*/React.createElement("div", {
    className: "text-sm"
  }, Math.round(vol(last)), " kg"))))), tab === 's' && /*#__PURE__*/React.createElement(Tpls, {
    s: s,
    E: E,
    mut: mut,
    ed: ed,
    setEd: setEd,
    setPk: setPk,
    start: start
  }), tab === 'm' && /*#__PURE__*/React.createElement(Muscles, {
    s: s,
    E: E,
    setEx: setExh
  }), tab === 'h' && /*#__PURE__*/React.createElement(Hist, {
    s: s,
    E: E,
    setDet: setDet
  }), tab === 'j' && /*#__PURE__*/React.createElement(Meals, {
    s: s,
    F: F,
    setMl: setMl,
    doSync: doSync,
    msg: msg
  })), rest && !ov && /*#__PURE__*/React.createElement("div", {
    className: "fixed left-1/2 -translate-x-1/2 w-full max-w-[430px] px-3 z-40",
    style: {
      bottom: 'calc(66px + env(safe-area-inset-bottom,0px))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center justify-between",
    style: {
      background: '#1d2735',
      borderColor: '#ff7a1a'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, "Pauza"), /*#__PURE__*/React.createElement("div", {
    className: "hd text-4xl tabular-nums"
  }, fmt(left))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1"
  }, /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: () => setRest({
      end: rest.end - 15000
    })
  }, "\u221215"), /*#__PURE__*/React.createElement("button", {
    className: "b2",
    onClick: () => setRest({
      end: rest.end + 15000
    })
  }, "+15"), /*#__PURE__*/React.createElement("button", {
    className: "b2 on",
    onClick: () => setRest(null)
  }, "P\u0159esko\u010Dit")))), /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] grid grid-cols-5 z-30",
    style: {
      background: '#0a0f15',
      borderTop: '1px solid var(--line)',
      paddingBottom: 'env(safe-area-inset-bottom,0px)',
      display: ov ? 'none' : undefined
    }
  }, [['t', '🏋️'], ['s', '📋'], ['m', '💪'], ['h', '🕘'], ['j', '🍽️']].map(([k, i]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "py-2 bg-transparent",
    style: {
      color: tab === k ? '#ff7a1a' : '#8795a8'
    },
    onClick: () => setTab(k)
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xl"
  }, i), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold"
  }, k === 'm' ? 'Svaly' : T[k])))), pk && /*#__PURE__*/React.createElement(Picker, {
    s: s,
    add: addEx,
    close: () => setPk(null),
    mut: mut
  }), sw && /*#__PURE__*/React.createElement(Sum, {
    w: sw,
    E: E,
    close: () => setSum(null),
    acts: /*#__PURE__*/React.createElement("button", {
      className: "pri",
      onClick: () => setSum(null)
    }, "Hotovo")
  }), dw && /*#__PURE__*/React.createElement(Sum, {
    w: dw,
    E: E,
    close: () => setDet(null),
    acts: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Cf, {
      t: "Smazat tr\xE9nink",
      on: () => {
        mut(c => {
          c.hist = c.hist.filter(w => w.id !== dw.id);
        });
        setDet(null);
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "b2",
      onClick: () => {
        mut(c => {
          c.tpl.push({
            id: uid(),
            name: dw.name,
            items: dw.items.map(i => ({
              ex: i.ex,
              sets: i.sets.map(x => ({
                r: x.r
              }))
            }))
          });
        });
        setDet(null);
        setTab('s');
      }
    }, "Vytvo\u0159it \u0161ablonu"))
  }), exh && /*#__PURE__*/React.createElement(ExHist, {
    s: s,
    E: E,
    id: exh,
    close: () => setExh(null)
  }), ml && /*#__PURE__*/React.createElement(MealOv, {
    s: s,
    F: F,
    mut: mut,
    ml: ml,
    setMl: setMl
  }), cfg ? /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card w-full max-w-[400px] space-y-3"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl"
  }, "Nastaven\xED"), ip && /*#__PURE__*/React.createElement("button", {
    className: "pri",
    style: {
      fontSize: 18
    },
    onClick: () => {
      ip.prompt();
      setIp(null);
    }
  }, "Nainstalovat aplikaci"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, "Instalace: iPhone \u2013 Sd\xEDlet \u2192 P\u0159idat na plochu. Android \u2013 menu prohl\xED\u017Ee\u010De \u2192 Instalovat aplikaci."), /*#__PURE__*/React.createElement("label", {
    className: "text-xs text-zinc-400 block"
  }, "Adresa tabulky (Apps Script, kon\u010D\xED /exec)", /*#__PURE__*/React.createElement("input", {
    className: "inp w-full !text-left px-2 mt-1 !text-xs",
    placeholder: "https://script.google.com/macros/s/\u2026/exec",
    defaultValue: surl(),
    onBlur: e => {
      try {
        localStorage.setItem('silovy_url', e.target.value.trim());
      } catch (x) {}
    }
  })), hasBak() && /*#__PURE__*/React.createElement(Cf, {
    c: "b2 w-full",
    t: "Obnovit data p\u0159ed posledn\xED aktualizac\xED aplikace",
    on: () => {
      try {
        localStorage.setItem('silovy1', localStorage.getItem('silovy1_backup'));
        location.reload();
      } catch (x) {}
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Uk\xE1zkov\xE1 data (3 \u0161ablony a tr\xE9ninky za 3 t\xFDdny) m\u016F\u017Ee\u0161 smazat. Tvoje vlastn\xED tr\xE9ninky a \u0161ablony z\u016Fstanou."), /*#__PURE__*/React.createElement(Cf, {
    c: "pri",
    t: "Smazat uk\xE1zkov\xE1 data",
    on: () => {
      mut(c => {
        c.hist = c.hist.filter(w => !w.demo);
        c.tpl = c.tpl.filter(t => !t.demo);
      });
      setCfg(0);
    }
  }), /*#__PURE__*/React.createElement(Cf, {
    t: "Smazat tr\xE9ninkov\xE1 data",
    on: () => {
      localStorage.removeItem('silovy1');
      set({
        ...s,
        ex: [],
        tpl: [],
        hist: [],
        act: null,
        rd: 90
      });
      setCfg(0);
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "b2 w-full",
    onClick: () => setCfg(0)
  }, "Zav\u0159\xEDt"))) : null);
}
ReactDOM.createRoot(document.getElementById('root')).render( /*#__PURE__*/React.createElement(App, null));