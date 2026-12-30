/* Tactical Alarm Card - the whole house-alarm page as one tactical console for Home Assistant.
 * https://github.com/airox2001/tactical-alarm-card - MIT licence.
 * One style: hi-tech / military HUD. Vanilla JS, no imports, system monospace fonts (nothing downloaded).
 * Blocks: header, core (status + DEFCON + arm), people, modes, sectors, camera feeds, camera switches, event log. */
const ATC_VERSION = '1.0.2';

const ATC_T = {
  it: {
    title: 'Sistema di sicurezza · Casa', sez: 'SEZ.', sett: 'SETT.',
    bCore: 'Stato', bPeople: 'Persone', bModes: 'Modalità', bFeeds: 'Video in diretta', bCamSw: 'Funzioni telecamere', bLog: 'Registro eventi',
    kDoor: 'Porte e finestre', kMotion: 'Movimento', kCam: 'Telecamere',
    status: "Stato dell'allarme", armed: 'ARMATO', disarmed: 'DISARMATO', unk: 'SCONOSCIUTO', since: 'dalle',
    arm: 'INSERISCI ALLARME', disarm: 'DISINSERISCI ALLARME', cArm: 'CONFERMA INSERIMENTO', cDis: 'CONFERMA DISINSERIMENTO',
    hint: 'tocca, poi conferma · o tieni premuto', hintC: 'tocca di nuovo entro 3 secondi', nf: 'Entità non trovata', send: 'INVIO IN CORSO…', hintS: 'attendo la risposta di Home Assistant',
    inAl: "Sensori nell'allarme", inAlS: 'porte, movimento e telecamere', delay: 'Ritardo di ingresso', delayS: 'per disinserire al rientro',
    autoOn: n => n.length === 1 ? `Si inserisce da solo quando ${n[0]} esce di casa, e si disinserisce al rientro.` : `Si inserisce da solo quando ${ATC_and(n, 'e')} sono ${n.length === 2 ? 'entrambi' : 'tutti'} fuori casa, e si disinserisce al rientro.`,
    autoOff: "Inserimento automatico spento: l'allarme si inserisce solo a mano.",
    muted: 'Ospiti o baby sitter in casa: gli avvisi di intrusione sono sospesi.',
    closed: 'CHIUSO', open: 'APERTO', clear: 'LIBERO', det: 'RILEVATO', person: 'PERSONA', online: 'IN LINEA', na: 'NON DISPONIBILE',
    inc: 'INCLUSO', exc: 'ESCLUSO', tapC: 'CONFERMA?', tapCl: 'Tocca di nuovo per confermare', on: 'ATTIVO', off: 'SPENTO', incl: 'inclusi',
    nw1: 'NUOVO ·', nw2: 'DA COLLEGARE', nwT: id => `Sensore nuovo, non ancora nell'allarme: crea ${id} per includerlo`, none: 'nessun sensore',
    home: 'CASA', away: 'FUORI', op: 'OPERATORE',
    rec: 'REC', noSig: 'NESSUN SEGNALE', fg: 'NVR', fgOn: 'ATTIVO', fgOff: 'FERMO',
    logLoad: 'caricamento del registro…', logErr: 'registro non disponibile', logEmpty: 'nessun evento nelle ultime ore', last: h => `ultime ${h} ore`,
    ran: 'eseguita', yest: 'ieri', aOn: 'ALLARME INSERITO', aOff: 'ALLARME DISINSERITO',
    incL: "incluso nell'allarme", excL: "escluso dall'allarme", onL: 'attivato', offL: 'disattivato',
    atHome: 'è a casa', out: 'è fuori casa', at: 'è a',
    days: ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'], mon: ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'],
    dcT: 'Livello di allerta',
    dcN: { 1: 'Intrusione', 2: 'Allerta', 3: 'Sorveglianza attiva', 4: 'Attenzione', 5: 'Tutto tranquillo' },
    m5: "Allarme spento, qualcuno è in casa e non c'è niente di strano.",
    m4: 'Allarme spento, ma da controllare: ',
    wOpen: n => (n.length === 1 ? 'è aperta ' : 'sono aperte ') + ATC_and(n, 'e'),
    wNa: n => (n.length === 1 ? 'non risponde ' : 'non rispondono ') + ATC_and(n, 'e'),
    wAway: "in casa non c'è nessuno",
    wUnk: "non so se l'allarme è inserito",
    m3: 'Allarme inserito, tutto quieto: nessun sensore incluso è scattato.',
    m3m: 'Allarme inserito, ma ospiti o baby sitter in casa: niente avvisi.',
    m2: (w, s) => `Scattato: ${w || 'un sensore incluso'}. ` + (s == null ? 'Ritardo di ingresso in corso: disinserisci ora.' : `Disinserisci entro ${s}, poi parte l'avviso.`),
    m1off: (w, at) => `Ritardo scaduto senza disinserimento, ma gli avvisi di intrusione sono spenti: nessun avviso inviato. Scattato: ${w || 'un sensore incluso'}${at ? ' alle ' + at : ''}.`,
    m1: (w, at) => `Ritardo scaduto senza disinserimento: avviso inviato. Scattato: ${w || 'un sensore incluso'}${at ? ' alle ' + at : ''}.`
  },
  en: {
    title: 'Security system · Home', sez: 'SEC.', sett: 'ZONE',
    bCore: 'Status', bPeople: 'People', bModes: 'Modes', bFeeds: 'Live video', bCamSw: 'Camera functions', bLog: 'Event log',
    kDoor: 'Doors and windows', kMotion: 'Motion', kCam: 'Cameras',
    status: 'Alarm status', armed: 'ARMED', disarmed: 'DISARMED', unk: 'UNKNOWN', since: 'since',
    arm: 'ARM ALARM', disarm: 'DISARM ALARM', cArm: 'CONFIRM ARMING', cDis: 'CONFIRM DISARMING',
    hint: 'tap, then confirm · or hold', hintC: 'tap again within 3 seconds', nf: 'Entity not found', send: 'SENDING…', hintS: 'waiting for Home Assistant',
    inAl: 'Sensors in the alarm', inAlS: 'doors, motion and cameras', delay: 'Entry delay', delayS: 'time to disarm when back',
    autoOn: n => n.length === 1 ? `Arms itself when ${n[0]} leaves home, and disarms on return.` : `Arms itself when ${ATC_and(n, 'and')} are ${n.length === 2 ? 'both' : 'all'} away, and disarms when someone is back.`,
    autoOff: 'Auto arming is off: the alarm arms only by hand.',
    muted: 'Guests or sitter at home: intrusion alerts are paused.',
    closed: 'CLOSED', open: 'OPEN', clear: 'CLEAR', det: 'DETECTED', person: 'PERSON', online: 'ONLINE', na: 'UNAVAILABLE',
    inc: 'INCLUDED', exc: 'EXCLUDED', tapC: 'CONFIRM?', tapCl: 'Tap again to confirm', on: 'ON', off: 'OFF', incl: 'included',
    nw1: 'NEW ·', nw2: 'NOT LINKED', nwT: id => `New sensor, not in the alarm yet: create ${id} to include it`, none: 'no sensors',
    home: 'HOME', away: 'AWAY', op: 'OPERATOR',
    rec: 'REC', noSig: 'NO SIGNAL', fg: 'NVR', fgOn: 'RUNNING', fgOff: 'STOPPED',
    logLoad: 'loading the log…', logErr: 'log unavailable', logEmpty: 'no events in the last hours', last: h => `last ${h} hours`,
    ran: 'ran', yest: 'yesterday', aOn: 'ALARM ARMED', aOff: 'ALARM DISARMED',
    incL: 'included in the alarm', excL: 'excluded from the alarm', onL: 'turned on', offL: 'turned off',
    atHome: 'is home', out: 'is away', at: 'is at',
    days: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], mon: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
    dcT: 'Alert level',
    dcN: { 1: 'Intrusion', 2: 'Alert', 3: 'Active watch', 4: 'Caution', 5: 'All quiet' },
    m5: 'Alarm off, someone is home and nothing looks wrong.',
    m4: 'Alarm off, but worth a look: ',
    wOpen: n => ATC_and(n, 'and') + (n.length === 1 ? ' is open' : ' are open'),
    wNa: n => ATC_and(n, 'and') + ' not responding',
    wAway: 'nobody is home',
    wUnk: 'alarm state unknown',
    m3: 'Alarm armed and quiet: no included sensor has triggered.',
    m3m: 'Alarm armed, but guests or sitter at home: no alerts.',
    m2: (w, s) => `Triggered: ${w || 'an included sensor'}. ` + (s == null ? 'Entry delay running: disarm now.' : `Disarm within ${s}, then the alert goes out.`),
    m1off: (w, at) => `Entry delay over without a disarm, but intrusion alerts are off: no alert sent. Triggered: ${w || 'an included sensor'}${at ? ' at ' + at : ''}.`,
    m1: (w, at) => `Entry delay over without a disarm: alert sent. Triggered: ${w || 'an included sensor'}${at ? ' at ' + at : ''}.`
  }
};

function ATC_and(a, w) { return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' ' + w + ' ' + a[a.length - 1]; }
const ATC_esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ATC_bad = s => !s || s.state === 'unavailable' || s.state === 'unknown';
const ATC_p2 = n => String(n).padStart(2, '0');
const ATC_hm = d => ATC_p2(d.getHours()) + ':' + ATC_p2(d.getMinutes());
const ATC_mmss = s => ATC_p2(Math.floor(s / 60)) + ':' + ATC_p2(s % 60);
/* sector "auto:" option -> { dc: device classes, ex: exclude regexps, pre: include-helper prefix } */
const ATC_DC = { door: ['door', 'window', 'opening', 'garage_door'], motion: ['motion', 'occupancy', 'presence'], camera: [] };
function ATC_auto(a, kind) {
  const o = a === true ? {} : a && typeof a === 'object' ? a : null; if (!o) return null;
  const arr = v => Array.isArray(v) ? v : v ? [v] : [];
  const glob = g => new RegExp('^' + String(g).trim().replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
  const dc = arr(o.device_classes).map(String);
  return { dc: dc.length ? dc : ATC_DC[kind] || [], ex: arr(o.exclude).map(glob), pre: typeof o.include_prefix === 'string' && o.include_prefix ? o.include_prefix : 'input_boolean.alarm_' };
}

const ATC_SHIELD = open => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.3 4.6 5.1v5.9c0 4.7 3.1 8.9 7.4 10.6 4.3-1.7 7.4-5.9 7.4-10.6V5.1z" fill="var(--sf)" stroke="currentColor" stroke-width="1.3"/><rect x="8.9" y="11" width="6.2" height="5" rx=".6" fill="currentColor"/><path d="${open ? 'M10.3 11V8.3a1.7 1.7 0 0 1 3.4 0v.6' : 'M10.3 11V9.4a1.7 1.7 0 0 1 3.4 0V11'}" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;

const ATC_CSS = `
:host{display:block;--mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,Consolas,"Roboto Mono","DejaVu Sans Mono","Liberation Mono","Courier New",monospace;
 --bg:#070a08;--pan:#0d130f;--line:#223027;--line2:#35483b;--brk:#88aa84;--tx:#e4eee1;--tx2:#a5b8a1;--tx3:#879a83;
 --g:#4be08a;--a:#ffb547;--r:#ff5353;--w:#f4fff2;--sf:transparent}
*{box-sizing:border-box}
ha-card{display:block;background:none;border:0;border-radius:var(--ha-card-border-radius,6px);box-shadow:none;overflow:hidden;color:var(--tx);font-family:var(--mono);-webkit-font-smoothing:antialiased}
button{font-family:var(--mono);-webkit-tap-highlight-color:transparent}
button:focus-visible,[data-a]:focus-visible{outline:2px solid var(--g);outline-offset:2px}
.wrap{position:relative;padding:10px;border:1px solid var(--line);
 background:linear-gradient(rgba(150,200,150,.045) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(150,200,150,.045) 1px,transparent 1px) 0 0/24px 24px,radial-gradient(130% 70% at 50% 0%,#132016 0%,var(--bg) 72%) var(--bg)}
.cols{display:grid;gap:10px;grid-template-columns:1fr;align-items:start}
.n2 .cols{grid-template-columns:1fr 1fr}.n3 .cols{grid-template-columns:1fr 1fr 1fr}
.col{display:flex;flex-direction:column;gap:10px;min-width:0}.col:empty{display:none}
.blk,.top{position:relative;background:rgba(13,19,15,.93);border:1px solid var(--line);min-width:0}
.blk::before,.top::before{content:"";position:absolute;inset:-1px;pointer-events:none;--s:10px;--b:var(--bk,var(--brk));
 background:linear-gradient(var(--b),var(--b)) 0 0/var(--s) 2px,linear-gradient(var(--b),var(--b)) 0 0/2px var(--s),linear-gradient(var(--b),var(--b)) 100% 0/var(--s) 2px,linear-gradient(var(--b),var(--b)) 100% 0/2px var(--s),linear-gradient(var(--b),var(--b)) 0 100%/var(--s) 2px,linear-gradient(var(--b),var(--b)) 0 100%/2px var(--s),linear-gradient(var(--b),var(--b)) 100% 100%/var(--s) 2px,linear-gradient(var(--b),var(--b)) 100% 100%/2px var(--s);background-repeat:no-repeat}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;padding:11px 13px;margin-bottom:10px}
.tl{display:flex;align-items:center;gap:9px;min-width:0}
.tl svg{width:20px;height:20px;flex:none;color:var(--g)}
.ttl{font:700 12.5px/1.25 var(--mono);letter-spacing:.15em;text-transform:uppercase}
.tr{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font:600 11px/1 var(--mono);letter-spacing:.12em;color:var(--tx2)}
.clk{font:700 16px/1 var(--mono);color:var(--g);letter-spacing:.08em;font-variant-numeric:tabular-nums}
.chip{display:inline-flex;align-items:center;gap:7px;padding:5px 8px;border:1px solid var(--line2);color:var(--tx);text-transform:uppercase;white-space:nowrap}
.chip b{font-weight:700;color:var(--lc)}
.led{display:inline-block;width:8px;height:8px;flex:none;background:var(--lc,var(--tx3));box-shadow:0 0 7px var(--lc,transparent)}
.lg{--lc:var(--g)}.la{--lc:var(--a)}.lr{--lc:var(--r)}.lw{--lc:var(--w)}.ld{--lc:#5f705f}
.la .led,.led.la{background:transparent;border:2px solid var(--a);box-shadow:none}
.bh{display:flex;align-items:center;gap:8px;padding:10px 13px 9px;border-bottom:1px solid var(--line);font:600 10.5px/1.2 var(--mono);letter-spacing:.15em;text-transform:uppercase;color:var(--tx2)}
.bh .cd{color:var(--g);white-space:nowrap}.bh .sl{color:var(--tx3)}
.bh .bt{color:var(--tx);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bh .bx{white-space:nowrap;color:var(--tx2)}.bh .bx b{color:var(--g);font-weight:700}
.bb{padding:12px 13px}
/* core */
.armed .core{--bk:#ff7b7b;border-color:#4b2224}
.armed .core .bh .cd{color:var(--r)}
.cg{display:grid;gap:12px}
.hero{display:flex;align-items:center;gap:16px;min-width:0}
.radar{position:relative;flex:none;width:106px;height:106px;border-radius:50%;cursor:pointer;color:var(--g);--rc:rgba(75,224,138,.32);border:1px solid rgba(75,224,138,.55);
 background:radial-gradient(circle,transparent 0 21%,var(--rc) 21.5% 22.5%,transparent 23% 45.5%,var(--rc) 46% 47%,transparent 47.5% 70.5%,var(--rc) 71% 72%,transparent 72.5%),linear-gradient(var(--rc),var(--rc)) center/1px 100% no-repeat,linear-gradient(var(--rc),var(--rc)) center/100% 1px no-repeat,radial-gradient(circle,rgba(75,224,138,.10),transparent 70%);box-shadow:inset 0 0 18px rgba(75,224,138,.12)}
.radar svg{position:absolute;left:50%;top:50%;width:38px;height:38px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 5px currentColor)}
.sweep{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 280deg,rgba(75,224,138,.38) 360deg);animation:atc-spin 5.5s linear infinite}
.sweep::after{content:"";position:absolute;left:50%;top:0;width:1.5px;height:50%;background:var(--g);box-shadow:0 0 6px var(--g)}
.armed .radar{color:var(--r);--rc:rgba(255,83,83,.30);border-color:rgba(255,83,83,.6);box-shadow:inset 0 0 22px rgba(255,83,83,.16);--sf:rgba(255,83,83,.22)}
.armed .sweep{background:conic-gradient(from 0deg,transparent 0 280deg,rgba(255,83,83,.42) 360deg);animation-duration:3.8s}
.armed .sweep::after{background:var(--r);box-shadow:0 0 6px var(--r)}
.unk .sweep{background:conic-gradient(from 0deg,transparent 0 280deg,rgba(255,181,71,.36) 360deg)}
.unk .sweep::after{background:var(--a);box-shadow:0 0 6px var(--a)}
.unk .radar{color:var(--a);--rc:rgba(255,181,71,.3);border-color:rgba(255,181,71,.55)}
.stx{min-width:0}
.lab{font:600 10.5px/1.2 var(--mono);letter-spacing:.15em;text-transform:uppercase;color:var(--tx2)}
.big{font:800 29px/1.05 var(--mono);letter-spacing:.05em;color:var(--g);text-shadow:0 0 14px rgba(75,224,138,.35);margin:6px 0 5px;cursor:pointer;overflow-wrap:anywhere}
.armed .big{color:var(--r);text-shadow:0 0 14px rgba(255,83,83,.4)}
.unk .big{color:var(--a);text-shadow:none;font-size:22px}
.since{font:500 12px/1.3 var(--mono);color:var(--tx2);overflow-wrap:anywhere}
/* DEFCON */
.dc{border:1px solid var(--line2);background:rgba(4,7,5,.7);padding:9px 9px 10px}
.dch{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:600 10.5px/1.2 var(--mono);letter-spacing:.15em;text-transform:uppercase;color:var(--tx2);margin:0 1px 8px}
.dch b{font-size:12px;letter-spacing:.12em;color:var(--lc)}
.lvs{display:grid;gap:4px}
.lv{position:relative;display:flex;align-items:center;gap:10px;min-height:28px;padding:5px 10px 5px 24px;border:1px solid var(--lb);background:var(--lf);color:var(--lt);font:700 11.5px/1.15 var(--mono);letter-spacing:.12em;text-transform:uppercase}
.lv .k{white-space:nowrap;flex:none;min-width:74px}.lv .nm{flex:1;min-width:0}.lv .cd2{font:800 15px/1 var(--mono);letter-spacing:.06em;font-variant-numeric:tabular-nums}
.l5{--lc:#5aa0ff;--lb:#23395c;--lf:rgba(90,160,255,.05);--lt:#5d7fae}
.l4{--lc:#4be08a;--lb:#1f4630;--lf:rgba(75,224,138,.04);--lt:#4f8f69}
.l3{--lc:#ffd43b;--lb:#4a4220;--lf:rgba(255,212,59,.04);--lt:#9d8a45}
.l2{--lc:#ff4747;--lb:#4f2222;--lf:rgba(255,71,71,.04);--lt:#b0605d}
.l1{--lc:#ff2d2d;--lb:#5a2020;--lf:rgba(255,45,45,.06);--lt:#bb5f5c}
.lv.on{background:var(--lc);border-color:var(--lc);color:#07100a;box-shadow:0 0 14px color-mix(in srgb,var(--lc) 45%,transparent)}
.lv.on::before{content:"";position:absolute;left:8px;top:50%;margin-top:-5px;border:5px solid transparent;border-left:8px solid currentColor;border-right:0}
.lv.l1.on{background:#d81b1b;border-color:#ff6a6a;color:#fff;animation:atc-pulse 1.3s ease-in-out infinite}
.dcm{margin-top:9px;padding:7px 9px;border-left:3px solid var(--lc);background:rgba(255,255,255,.03);font:500 12.5px/1.45 var(--mono);color:var(--tx)}
.dc.l1 .dcm{background:rgba(255,45,45,.12)}
.dc1 .top{--bk:#ff7b7b;border-color:#5a2020}
/* arm button */
.arm{position:relative;overflow:hidden;width:100%;min-height:58px;padding:9px 20px;border:1px solid var(--ac);background:var(--abg);color:var(--ac);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;--ac:var(--r);--abg:rgba(255,83,83,.08)}
.arm::before,.arm::after{content:"";position:absolute;top:0;bottom:0;width:14px;background:repeating-linear-gradient(135deg,var(--ac) 0 4px,transparent 4px 9px);opacity:.55}
.arm::before{left:0}.arm::after{right:0}
.armed .arm{--ac:var(--g);--abg:rgba(75,224,138,.07)}
.arm .at{position:relative;font:800 14.5px/1.1 var(--mono);letter-spacing:.16em}
.arm .ah{position:relative;font:500 11px/1.2 var(--mono);letter-spacing:.04em;color:var(--tx2)}
.arm .fill{position:absolute;inset:0;background:var(--ac);opacity:.22;transform:scaleX(0);transform-origin:left}
.arm.hold .fill{animation:atc-fill 1.5s linear forwards}
.arm.cf{background:var(--ac);color:#08100b}
.arm.cf .ah{color:#08100b}
.arm.cf::before,.arm.cf::after{background:repeating-linear-gradient(135deg,#08100b 0 4px,transparent 4px 9px);opacity:.35}
.arm .bar{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#08100b;opacity:.55;transform-origin:left;display:none}
.arm.cf .bar{display:block;animation:atc-cd 3s linear forwards}
.arm.snd{opacity:.65;cursor:progress}
.arm:disabled{opacity:.45;cursor:not-allowed}
.kv{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid var(--line)}
.kl{min-width:0}.kl b{display:block;font:700 11px/1.25 var(--mono);letter-spacing:.13em;text-transform:uppercase;color:var(--tx)}
.kl small{display:block;margin-top:3px;font:500 11.5px/1.3 var(--mono);color:var(--tx2)}
.num{font:800 24px/1 var(--mono);color:var(--g);font-variant-numeric:tabular-nums;white-space:nowrap}
.num small{font-size:13px;color:var(--tx2);font-weight:600;margin-left:2px}
.ticks{display:flex;gap:2px;margin-top:9px}
.ticks i{flex:1;height:9px;background:#26332a}
.ticks i.on{background:var(--g);box-shadow:0 0 5px rgba(75,224,138,.45)}.ticks i.na{background:var(--a)}.ticks i.hot{background:var(--r);box-shadow:0 0 6px var(--r)}
.kvc{display:block}
.stp{display:flex;align-items:center;gap:6px;flex:none}
.stp button{width:40px;height:38px;border:1px solid var(--line2);background:rgba(75,224,138,.06);color:var(--g);font:700 20px/1 var(--mono);cursor:pointer;touch-action:manipulation}
.stp button:active{background:rgba(75,224,138,.2)}
.stp .num{min-width:62px;text-align:center;font-size:20px}
.note{display:flex;gap:9px;margin:0;padding:10px 0 0;border-top:1px solid var(--line);font:500 12.5px/1.45 var(--mono);color:var(--tx)}
.note+.note{border-top:0;padding-top:6px}
.note i{flex:none;font-style:normal;color:var(--g)}.note.w,.note.w i{color:var(--a)}
/* people */
.ppl{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.op{position:relative;display:flex;align-items:center;gap:10px;min-width:0;padding:10px 9px;border:1px solid var(--line2);background:rgba(255,255,255,.02);color:var(--tx);text-align:left;cursor:pointer}
.av{flex:none;width:40px;height:40px;display:grid;place-items:center;border:1px solid var(--lc,var(--line2));font:800 15px/1 var(--mono);letter-spacing:.06em;color:var(--lc,var(--tx2));background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)}
.opi{min-width:0;display:flex;flex-direction:column;gap:4px}
.opi small{font:600 9.5px/1 var(--mono);letter-spacing:.1em;color:var(--tx3);white-space:nowrap}
.opi b{font:800 14px/1.1 var(--mono);letter-spacing:.08em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zn{display:flex;align-items:center;gap:6px;font:700 11.5px/1.1 var(--mono);letter-spacing:.1em;color:var(--lc,var(--tx2));text-transform:uppercase;min-width:0}
.zn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.opi em{font:500 11px/1.1 var(--mono);font-style:normal;color:var(--tx2);white-space:nowrap}
.lf{--lc:#a7b6a4}
/* rows */
.rows{display:flex;flex-direction:column}
.row{position:relative;display:flex;align-items:center;gap:12px;min-height:50px;padding:7px 13px;border-top:1px solid rgba(53,72,59,.55)}
.row:first-child{border-top:0}
.rn{flex:1;min-width:0;cursor:pointer}
.rn b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;font:600 13.5px/1.25 var(--mono);color:var(--tx)}
.rn small{display:block;margin-top:3px;font:500 11.5px/1.3 var(--mono);color:var(--tx2)}
.st{display:flex;align-items:center;gap:7px;margin-top:4px;font:700 11px/1.1 var(--mono);letter-spacing:.11em;color:var(--lc,var(--tx2))}
.st em{font-style:normal;font-weight:500;letter-spacing:.02em;color:var(--tx3)}
.row.ex .rn b{color:#b9c6b6}
.row.hot{background:rgba(255,83,83,.13);box-shadow:inset 3px 0 0 var(--r)}
.row.hot .rn b{color:#fff}
.row.hot .st{animation:atc-blink 1.1s steps(2,start) infinite}
.sw{flex:none;display:flex;align-items:center;gap:8px;width:108px;height:34px;padding:0 9px;border:1px solid var(--line2);background:transparent;color:var(--tx3);font:700 10.5px/1 var(--mono);letter-spacing:.12em;cursor:pointer;touch-action:manipulation}
.sw i{flex:none;width:10px;height:10px;border:1.5px solid currentColor}
.sw.on{border-color:rgba(75,224,138,.75);background:rgba(75,224,138,.09);color:var(--g)}
.sw.on i{background:currentColor;box-shadow:0 0 6px currentColor}
.sw.wn{border-color:rgba(255,181,71,.75);background:rgba(255,181,71,.08);color:var(--a)}
.sw.wn i{background:currentColor}
.sw.pend{opacity:.5}
.sw.cf{border-color:var(--a);background:rgba(255,181,71,.16);color:var(--a);animation:atc-cf 1s steps(2) infinite}
@keyframes atc-cf{50%{opacity:.55}}
.sw:disabled{opacity:.4;cursor:default}
.nw{flex:none;display:flex;flex-direction:column;justify-content:center;gap:3px;width:108px;min-height:34px;padding:4px 9px;border:1px dashed rgba(255,181,71,.85);background:rgba(255,181,71,.08);color:var(--a);font:700 10px/1.1 var(--mono);letter-spacing:.1em;white-space:nowrap}
.row.nl .rn b{color:#f1e4cf}
.row.emp{min-height:40px;font:500 12px/1.3 var(--mono);color:var(--tx3)}
/* feeds */
.feeds{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.feed{position:relative;aspect-ratio:16/9;overflow:hidden;background:#050806;border:1px solid var(--line2);cursor:pointer;min-width:0}
.feed.wide{grid-column:1/-1}
.feed img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}
.feed.live img{display:block}
.hud{position:absolute;inset:5px;pointer-events:none;--hc:rgba(170,255,200,.85)}
.hud .c{position:absolute;width:14px;height:14px;border:2px solid var(--hc)}
.c.tl{left:0;top:0;border-right:0;border-bottom:0}.c.tr{right:0;top:0;border-left:0;border-bottom:0}.c.bl{left:0;bottom:0;border-right:0;border-top:0}.c.br{right:0;bottom:0;border-left:0;border-top:0}
.fbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:8px;padding:18px 16px 8px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.86) 58%);color:#fff;font:700 10.5px/1.2 var(--mono);letter-spacing:.1em;pointer-events:none}
.fbar span{white-space:nowrap}
.fn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.rec{display:flex;align-items:center;gap:5px;color:#ffd0d0}
.rec i{width:7px;height:7px;border-radius:50%;background:var(--r);box-shadow:0 0 5px var(--r);animation:atc-blink 1.6s steps(2,start) infinite}
.ts{font-weight:600;color:#d8e6d5;font-variant-numeric:tabular-nums}
.feed:not(.wide) .ts,.feed:not(.wide) .rec{display:none}
.feed:not(.live) .fbar{background:none}
.ns{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:10px 10px 26px;
 background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px),radial-gradient(circle,#18201a,#060907)}
.ns b{font:800 12px/1.2 var(--mono);letter-spacing:.16em;color:var(--a)}
.feed.live .ns{display:none}
.feed:not(.live) .rec{display:none}
/* log */
.log{list-style:none;margin:0;padding:10px 13px 12px;font:500 12px/1.55 var(--mono);background:rgba(0,0,0,.25)}
.log li{display:flex;gap:10px;min-width:0}
.log time{flex:none;color:var(--tx3);font-variant-numeric:tabular-nums}
.log span{min-width:0;overflow-wrap:anywhere;color:var(--lc,var(--tx))}
.log .day{color:var(--tx3);letter-spacing:.14em;justify-content:center;margin:4px 0}
.log .cur span{color:var(--g)}
.log .cur span::after{content:"_";animation:atc-blink 1.1s steps(2,start) infinite}
.li{--lc:#d4e0d1}
@keyframes atc-spin{to{transform:rotate(360deg)}}
@keyframes atc-fill{to{transform:scaleX(1)}}
@keyframes atc-cd{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes atc-blink{to{visibility:hidden}}
@keyframes atc-pulse{0%,100%{box-shadow:0 0 4px rgba(255,45,45,.4)}50%{box-shadow:0 0 18px 3px rgba(255,45,45,.75);background:#f02424}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.sweep{transform:rotate(40deg)}}
`;

class TacticalAlarmCard extends HTMLElement {
  constructor() { super(); this._last = {}; this._w = []; this._n = 0; this._feeds = []; this._pend = new Map(); this._log = null; this._logAt = 0; this._feedVis = true; }

  static getStubConfig(hass) {
    const ids = Object.keys((hass && hass.states) || {});
    return { alarm: ids.find(i => /^input_boolean\..*(alarm|allarm)/.test(i)) || ids.find(i => i.startsWith('input_boolean.')) || 'input_boolean.alarm_armed' };
  }

  setConfig(c) {
    if (!c || !c.alarm) throw new Error(c && c.lang === 'en' ? 'tactical-alarm-card: the "alarm" key is missing (for example input_boolean.alarm_armed)' : 'tactical-alarm-card: manca la chiave "alarm" (per esempio input_boolean.alarm_armed)');
    const o = x => typeof x === 'string' ? { entity: x } : (x || {});
    const kinds = ['door', 'motion', 'camera'];
    const lang = c.lang === 'en' ? 'en' : 'it';
    this._c = {
      lang, alarm: c.alarm, name: c.name, delay: c.entry_delay || null, nvr: c.nvr || null, nvrName: c.nvr_name || null, auto: c.auto_arm || null,
      intrusion: c.intrusion || null, mute: c.mute || null,
      people: (c.people || []).map(o).filter(p => p.entity),
      modes: (c.modes || []).map(o).filter(p => p.entity),
      sectors: (c.sectors || []).map(s => { const kind = kinds.includes(s.kind) ? s.kind : 'motion'; return { name: s.name, kind, items: (s.items || []).filter(i => i && (i.include || i.sensor || i.online)), auto: ATC_auto(s.auto, kind) }; }),
      cameras: (c.cameras || []).map(o).filter(p => p.entity),
      camsw: (c.camera_switches || []).map(o).filter(p => p.entity),
      refresh: Math.max(2, Number(c.camera_refresh) || 5),
      logEnt: Array.isArray(c.log_entities) ? c.log_entities : null, logHours: Math.max(1, Number(c.log_hours) || 24), logMax: Math.max(3, Number(c.log_max) || 15),
      show: Array.isArray(c.show) ? c.show : null
    };
    this._c.hasAuto = this._c.sectors.some(s => s.auto);
    this._t = ATC_T[lang];
    this._built = false; this._last = {}; this._auto = []; this._autoKey = null; this._autoSig = null;
    this._confirm = 0; this._want = null; this._wantE = null; this._tc = null; this._tcX = null;
    if (this._hass) { this._autoCheck(); this._build(); this._update(); }
  }

  set hass(h) {
    this._hass = h; if (!this._c) return;
    const re = this._autoCheck();
    if (!this._built || re) this._build();
    this._update();
  }
  get hass() { return this._hass; }

  getCardSize() {
    const c = this._c; if (!c) return 6;
    const items = c.sectors.reduce((a, s) => a + s.items.length, 0) + (this._auto || []).length;
    return Math.ceil(12 + items + c.modes.length + c.camsw.length + c.cameras.length * 2 + c.logMax / 2);
  }
  getGridOptions() { return { columns: 12, rows: 'auto' }; }

  connectedCallback() {
    if (!this._tick) this._tick = setInterval(() => this._onTick(), 1000);
    if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this); }
    if (this._built) { this._fit(); this._observeFeeds(); }
  }
  disconnectedCallback() {
    clearInterval(this._tick); this._tick = null;
    clearTimeout(this._holdT); this._holdT = null;
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
    if (this._io) { this._io.disconnect(); this._io = null; }
  }

  /* ---------- helpers ---------- */
  _s(id) { return id && this._hass ? this._hass.states[id] : undefined; }
  _fn(id) {
    const s = this._s(id); if (s && s.attributes.friendly_name) return s.attributes.friendly_name;
    const o = String(id || '').split('.').pop().replace(/_/g, ' '); return o.charAt(0).toUpperCase() + o.slice(1);
  }
  _has(k) { return !this._c.show || this._c.show.includes(k); }
  _since(iso) {
    const d = new Date(iso); if (isNaN(d)) return '';
    const n = new Date(), y = new Date(n); y.setDate(n.getDate() - 1);
    if (d.toDateString() === n.toDateString()) return ATC_hm(d);
    if (d.toDateString() === y.toDateString()) return this._t.yest + ' ' + ATC_hm(d);
    return ATC_p2(d.getDate()) + '/' + ATC_p2(d.getMonth() + 1);
  }
  _call(d, s, data) { try { const p = this._hass.callService(d, s, data); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ } }
  _info(id) { if (!id) return; const e = new Event('hass-more-info', { bubbles: true, composed: true }); e.detail = { entityId: id }; this.dispatchEvent(e); }
  _toggle(id, el) {
    const s = this._s(id); if (!s || ATC_bad(s)) return;
    const d = id.split('.')[0];
    const c = this._c, inc = this._items.some(x => x.include === id);
    const risky = (id === c.intrusion && s.state === 'on') || (id === c.auto && s.state === 'on') || (inc && this._armed && s.state === 'on');
    // a confirmation cancelled by a state change: the tap that would have confirmed it sends nothing
    const x = this._tcX; this._tcX = null;
    if (x && x.id === id && Date.now() < x.until) return;
    const tc = this._tc;
    if (tc && tc.id === id && Date.now() < tc.until) {
      // second tap: send exactly the command armed by the first tap, only if the entity has not changed since
      this._tcClear();
      if (tc.k !== this._stc(id)) return;
      this._call(tc.cmd[0], tc.cmd[1], { entity_id: id });
      if (el) { el.classList.add('pend'); this._pend.set(el, Date.now()); }
      return;
    }
    if (risky && el) {
      this._tcClear();
      const sp = el.querySelector('span');
      const cmd = d === 'automation' || ['input_boolean', 'switch', 'light', 'fan', 'siren'].includes(d) ? [d, 'turn_off'] : ['homeassistant', 'turn_off'];
      this._tc = { id, el, until: Date.now() + 3000, txt: sp ? sp.textContent : '', k: this._stc(id), cmd };
      el.classList.add('cf'); if (sp) sp.textContent = this._t.tapC; el.title = this._t.tapCl; el.setAttribute('aria-label', this._t.tapCl);
      return;
    }
    if (d === 'automation') this._call('automation', s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: id });
    else if (['input_boolean', 'switch', 'light', 'fan', 'siren'].includes(d)) this._call(d, 'toggle', { entity_id: id });
    else this._call('homeassistant', 'toggle', { entity_id: id });
    if (el) { el.classList.add('pend'); this._pend.set(el, Date.now()); }
  }
  _tcClear() {
    const k = this._tc; this._tc = null; if (!k) return;
    k.el.classList.remove('cf'); k.el.removeAttribute('title'); k.el.removeAttribute('aria-label');
    const sp = k.el.querySelector('span'); if (sp && sp.textContent === this._t.tapC) sp.textContent = k.txt;
  }
  _url(p) { return this._hass && typeof this._hass.hassUrl === 'function' ? this._hass.hassUrl(p) : p; }

  /* ---------- auto discovery (sector "auto:") ---------- */
  /* Cheap signature first (entity count + registry object): rescan only when entities come or go.
     Returns true when the auto rows changed, so the card is rebuilt. */
  _autoCheck() {
    const h = this._hass; if (!this._c || !this._c.hasAuto || !h || !h.states) return false;
    const sig = Object.keys(h.states).length + '|' + (h.entities ? Object.keys(h.entities).length : 0);
    if (sig === this._autoSig && h.entities === this._autoReg) return false;
    this._autoSig = sig; this._autoReg = h.entities;
    let rows; try { rows = this._autoScan(); } catch (e) { rows = []; }
    const key = rows.map(r => r.sec + ':' + r.sensor + (r.include ? '+' : '-')).join();
    if (key === this._autoKey) return false;
    this._autoKey = key; this._auto = rows;
    return true;
  }
  _autoScan() {
    const c = this._c, st = this._hass.states, reg = this._hass.entities || {}, out = [];
    const known = new Set();
    c.sectors.forEach(s => s.items.forEach(i => [i.sensor, i.include, i.online].forEach(x => x && known.add(x))));
    c.sectors.forEach((s, si) => {
      const A = s.auto; if (!A || !A.dc.length) return;
      const rows = [];
      for (const id in st) {
        if (id.indexOf('binary_sensor.') !== 0 || known.has(id)) continue;
        const e = st[id]; if (!e || !e.attributes || !A.dc.includes(e.attributes.device_class)) continue;
        if (A.ex.some(r => r.test(id))) continue;
        const r = reg[id]; if (r && (r.hidden || r.hidden_by || r.entity_category)) continue;
        known.add(id);
        const inc = A.pre + id.slice(14);
        rows.push({ sensor: id, include: st[inc] ? inc : null, link: inc, auto: true, kind: s.kind, sec: si, sortName: this._autoName(id) });
      }
      rows.sort((a, b) => a.sortName.localeCompare(b.sortName, undefined, { sensitivity: 'base', numeric: true }));
      out.push(...rows);
    });
    return out;
  }
  /* friendly_name without a trailing " Porta", " Contact", " Window" or " Contatto" (when something meaningful is left) */
  _autoName(id) {
    const n = String(this._fn(id)).trim(), m = n.replace(/\s+(Porta|Contact|Window|Contatto)$/, '').trim();
    const r = m.length > 1 && /[\p{L}\p{N}]/u.test(m) ? m : n;
    return r.charAt(0).toUpperCase() + r.slice(1);
  }

  /* ---------- build (once per config) ---------- */
  _build() {
    const c = this._c, t = this._t, root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    this._w = []; this._feeds = []; this._ids = new Set(); this._d = null; this._tc = null;
    if (this._io) { this._io.disconnect(); this._io = null; }
    const ids = this._ids, add = (...a) => a.forEach(x => x && ids.add(x));
    add(c.alarm, c.delay, c.nvr, c.auto, c.intrusion, c.mute);
    const W = (key, paint, live) => { this._w.push({ key, paint, live, k: null, el: null }); return this._w.length - 1; };
    let sez = 0;
    const head = (code, title, wx) => `<div class="bh"><span class="cd">${code}</span><span class="sl">//</span><span class="bt">${ATC_esc(title)}</span>${wx != null ? `<span class="bx" data-w="${wx}"></span>` : ''}</div>`;
    const B = {};

    /* names + kinds used by the log */
    const meta = this._meta = {};
    meta[c.alarm] = { k: 'alarm' };
    if (c.delay) meta[c.delay] = { k: 'delay', name: t.delay };
    c.people.forEach(p => { add(p.entity); meta[p.entity] = { k: 'person', name: p.name }; });
    c.modes.forEach(m => { add(m.entity); meta[m.entity] = { k: 'mode', name: m.name, warn: this._warnState(m) }; });
    c.camsw.forEach(m => { add(m.entity); meta[m.entity] = { k: 'mode', name: m.name, warn: 'none' }; });
    this._items = [];
    c.sectors.forEach((s, si) => {
      s.items.forEach(it => {
        add(it.include, it.sensor, it.online);
        const x = { ...it, kind: s.kind, sec: si };
        this._items.push(x);
        if (it.include) meta[it.include] = { k: 'inc', name: it.name };
        if (it.sensor) meta[it.sensor] = { k: s.kind, name: it.name };
      });
      /* auto rows go after the configured ones (already sorted by name) */
      (this._auto || []).filter(a => a.sec === si).forEach(a => {
        add(a.include, a.sensor);
        this._items.push({ sensor: a.sensor, include: a.include, link: a.link, auto: true, kind: s.kind, sec: si });
        const nm = this._autoName(a.sensor);
        if (a.include) meta[a.include] = { k: 'inc', name: nm };
        meta[a.sensor] = { k: s.kind, name: nm };
      });
    });
    c.cameras.forEach(f => add(f.entity));

    /* core */
    if (this._has('core')) {
      const dcLv = [1, 2, 3, 4, 5].map(n => `<div class="lv l${n}" data-lv="${n}"><span class="k">DEFCON ${n}</span><span class="nm">${ATC_esc(t.dcN[n])}</span><span class="cd2"></span></div>`).join('');
      B.core = `<section class="blk core">${head(t.sez + ' ' + ATC_p2(++sez), t.bCore)}<div class="bb"><div class="cg">
        <div><div class="hero"><div class="radar" data-a="info" data-e="${ATC_esc(c.alarm)}" role="button" tabindex="0" aria-label="${ATC_esc(t.status)}"><div class="sweep"></div><span data-w="${W(() => this._armedKey(), el => { el.innerHTML = ATC_SHIELD(!this._armed); })}"></span></div>
          <div class="stx" aria-live="polite"><div class="lab">${ATC_esc(t.status)}</div><div data-w="${W(() => this._armedKey(), el => this._paintStatus(el))}"></div></div></div>
          <div class="dc" style="margin-top:12px" data-w="${W(() => this._dcKey(), el => this._paintDefcon(el), true)}"><div class="dch"><span>${ATC_esc(t.dcT)}</span><b></b></div><div class="lvs">${dcLv}</div><div class="dcm"></div></div></div>
        <div>
          <button class="arm" data-a="arm" data-w="${W(() => this._armBtnKey(), el => this._paintArm(el), true)}"><span class="fill"></span><span class="at"></span><span class="ah"></span><span class="bar"></span></button>
          <div class="kv kvc" style="margin-top:12px;border-top:0;padding-top:0"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="kl"><b>${ATC_esc(t.inAl)}</b><small>${ATC_esc(t.inAlS)}</small></div><span class="num" data-w="${W(() => this._items.map(x => this._st(x.include) + this._st(x.sensor)).join() + this._st(this._c.mute), el => { const n = this._d.items.filter(x => x.incOn).length; el.innerHTML = `${n}<small>/${this._d.items.filter(x => x.include).length}</small>`; })}"></span></div>
            <div class="ticks" data-w="${W(() => this._items.map(x => this._st(x.include) + this._st(x.sensor) + this._st(x.online)).join() + this._armedKey() + this._st(this._c.mute), el => this._paintTicks(el))}"></div></div>
          ${c.delay ? `<div class="kv"><div class="kl"><b>${ATC_esc(t.delay)}</b><small>${ATC_esc(t.delayS)}</small></div><div class="stp"><button data-a="dm" aria-label="-">−</button><span class="num" data-w="${W(() => this._st(c.delay), el => { const s = this._s(c.delay); el.innerHTML = ATC_bad(s) ? '—' : `${Math.round(+s.state)}<small>s</small>`; })}"></span><button data-a="dp" aria-label="+">+</button></div></div>` : ''}
          <div data-w="${W(() => this._st(c.auto) + this._st(c.mute) + c.people.length, el => this._paintNotes(el))}"></div>
        </div></div></div></section>`;
    }

    /* people */
    if (this._has('people') && c.people.length) {
      B.people = `<section class="blk">${head(t.sez + ' ' + ATC_p2(++sez), t.bPeople)}<div class="bb"><div class="ppl">${c.people.map((p, i) =>
        `<button class="op" data-a="info" data-e="${ATC_esc(p.entity)}" data-w="${W(() => this._stc(p.entity), el => this._paintPerson(el, p, i))}"></button>`).join('')}</div></div></section>`;
    }

    /* modes */
    const swRows = (list, warnOf) => list.map(m => `<div class="row" data-w="${W(() => this._st(m.entity), el => this._paintMode(el, m, warnOf(m)))}"><div class="rn" data-a="info" data-e="${ATC_esc(m.entity)}"><b></b>${m.desc ? `<small>${ATC_esc(m.desc)}</small>` : ''}</div><button class="sw" data-a="tog" data-e="${ATC_esc(m.entity)}"><i></i><span></span></button></div>`).join('');
    if (this._has('modes') && c.modes.length) B.modes = `<section class="blk">${head(t.sez + ' ' + ATC_p2(++sez), t.bModes)}<div class="rows">${swRows(c.modes, m => this._warnState(m))}</div></section>`;

    /* sectors */
    if (this._has('sectors')) c.sectors.forEach((s, si) => {
      const def = { door: t.kDoor, motion: t.kMotion, camera: t.kCam }[s.kind];
      const mine = this._items.filter(x => x.sec === si);
      B['s' + si] = `<section class="blk" data-kind="${s.kind}">${head(t.sett + ' ' + ATC_p2(si + 1), s.name || def, W(() => mine.map(x => this._st(x.include)).join(), el => { const n = mine.filter(x => this._st(x.include) === 'on').length; el.innerHTML = `<b>${n}</b>/${mine.filter(x => x.include).length} ${ATC_esc(t.incl)}`; }))}<div class="rows">${mine.length ? mine.map(x =>
        `<div class="row" data-w="${W(() => this._st(x.include) + this._stc(x.sensor) + this._st(x.online) + this._armedKey() + (x.auto ? '|' + this._fn(x.sensor) : ''), el => this._paintItem(el, x))}"><div class="rn" data-a="info" data-e="${ATC_esc(x.sensor || x.include || x.online)}"><b></b><div class="st"></div></div>${x.include ? `<button class="sw" data-a="tog" data-e="${ATC_esc(x.include)}"><i></i><span></span></button>` : x.auto ? `<span class="nw" title="${ATC_esc(t.nwT(x.link))}"><span>${ATC_esc(t.nw1)}</span><span>${ATC_esc(t.nw2)}</span></span>` : ''}</div>`).join('') : `<div class="row emp">${ATC_esc(t.none)}</div>`}</div></section>`;
    });

    /* feeds */
    if (this._has('feeds') && c.cameras.length) {
      const n = c.cameras.length;
      B.feeds = `<section class="blk feedsb">${head(t.sez + ' ' + ATC_p2(++sez), t.bFeeds)}<div class="bb"><div class="feeds">${c.cameras.map((f, i) => {
        this._feeds.push({ f, i, busy: 0, ok: false, fail: 0 });
        return `<div class="feed${(n % 2 && i === 0) ? ' wide' : ''}" data-a="info" data-e="${ATC_esc(f.entity)}" data-f="${i}" role="button" tabindex="0"><img alt=""><div class="ns"><b>${ATC_esc(t.noSig)}</b></div><div class="fbar"><span class="rec"><i></i>${t.rec}</span><span class="fn"></span><span class="ts"></span></div><div class="hud"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i></div></div>`;
      }).join('')}</div></div></section>`;
    }

    /* camera switches */
    if (this._has('camera_switches') && c.camsw.length) B.camsw = `<section class="blk">${head(t.sez + ' ' + ATC_p2(++sez), t.bCamSw)}<div class="rows">${swRows(c.camsw, () => 'none')}</div></section>`;

    /* log */
    if (this._has('log')) B.log = `<section class="blk">${head(t.sez + ' ' + ATC_p2(++sez), t.bLog, W(() => '', el => { el.textContent = t.last(c.logHours); }))}<ol class="log"><li><span>${ATC_esc(t.logLoad)}</span></li></ol></section>`;

    const header = this._has('header') ? `<header class="top"><div class="tl">${ATC_SHIELD(false).replace('var(--sf)', 'none')}<span class="ttl">${ATC_esc(c.name || t.title)}</span></div><div class="tr"><span class="clk">--:--:--</span><span class="dt"></span>${c.nvr ? `<span class="chip" data-a="info" data-e="${ATC_esc(c.nvr)}" data-w="${W(() => this._st(c.nvr), el => this._paintNvr(el))}"></span>` : ''}</div></header>` : '';

    const cm = [...root.children].filter(n => n.localName === 'card-mod');
    root.innerHTML = `<style>${ATC_CSS}</style><ha-card><div class="wrap">${header}<div class="cols"><div class="col"></div><div class="col"></div><div class="col"></div></div></div></ha-card>`;
    cm.forEach(n => root.appendChild(n));
    this._wrap = root.querySelector('.wrap');
    this._cols = [...root.querySelectorAll('.col')];
    this._blk = {};
    const tmp = document.createElement('div');
    Object.keys(B).forEach(k => { tmp.innerHTML = B[k]; this._blk[k] = tmp.firstElementChild; });
    Object.values(this._blk).forEach(b => b.querySelectorAll('[data-w]').forEach(el => { this._w[+el.dataset.w].el = el; }));
    root.querySelectorAll('.top [data-w]').forEach(el => { this._w[+el.dataset.w].el = el; });
    this._clk = root.querySelector('.clk'); this._dt = root.querySelector('.dt');
    if (this._blk.feeds) this._feeds.forEach(F => { F.el = this._blk.feeds.querySelector(`[data-f="${F.i}"]`); F.img = F.el.querySelector('img'); F.ts = F.el.querySelector('.ts'); F.fn = F.el.querySelector('.fn'); });
    this._logEl = this._blk.log && this._blk.log.querySelector('.log');
    this._log = null; this._logAt = 0; this._logKey = null;
    this._wire(root);
    this._built = true; this._n = 0;
    this._fit(); this._observeFeeds(); this._clock();
  }

  _wire(root) {
    if (!this._wired) { this._wired = true; this._wireRoot(root); }
    const arm = this._blk.core && this._blk.core.querySelector('.arm');
    if (arm) {
      const stop = () => { if (this._holdT) { clearTimeout(this._holdT); this._holdT = null; } arm.classList.remove('hold'); };
      arm.addEventListener('pointerdown', ev => {
        this._suppress = false;
        if (ev.button > 0 || this._sending || arm.disabled) return;
        stop(); void arm.offsetWidth; arm.classList.add('hold'); const want = this._armed ? 'off' : 'on', ent = this._c.alarm;
        this._holdT = setTimeout(() => { this._holdT = null; arm.classList.remove('hold'); this._suppress = true; this._fireArm(want, ent); }, 1500);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => arm.addEventListener(e, stop));
      arm.addEventListener('contextmenu', ev => ev.preventDefault());
    }
  }

  _wireRoot(root) {
    root.addEventListener('click', ev => {
      const el = ev.target.closest('[data-a]'); if (!el) return;
      const a = el.dataset.a, id = el.dataset.e;
      if (a === 'info') this._info(id);
      else if (a === 'tog') this._toggle(id, el);
      else if (a === 'arm') { if (this._suppress) { this._suppress = false; return; } this._armTap(); }
      else if (a === 'dm' || a === 'dp') this._step(a === 'dp' ? 1 : -1);
    });
    root.addEventListener('keydown', ev => {
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('[role="button"][data-a="info"]')) { ev.preventDefault(); this._info(ev.target.dataset.e); }
    });
  }

  _fit() {
    if (!this._built) return;
    const w = this.clientWidth || this.getBoundingClientRect().width || 380;
    const n = w >= 1060 ? 3 : w >= 700 ? 2 : 1;
    if (n === this._n) return;
    this._n = n; this._wrap.classList.remove('n1', 'n2', 'n3'); this._wrap.classList.add('n' + n);
    const c = this._c, sec = c.sectors.map((s, i) => 's' + i), camS = sec.filter((k, i) => c.sectors[i].kind === 'camera'), oth = sec.filter(k => !camS.includes(k));
    const h = Math.ceil(sec.length / 2);
    const L = n === 1 ? [['core', 'people', 'modes', ...sec, 'feeds', 'camsw', 'log']]
      : n === 2 ? [['core', 'people', 'modes', 'feeds', 'camsw'], [...sec, 'log']]
        : [['core', 'people', 'modes'], oth.length && camS.length ? oth : sec.slice(0, h), [...(oth.length && camS.length ? camS : sec.slice(h)), 'feeds', 'camsw', 'log']];
    this._cols.forEach((col, i) => (L[i] || []).forEach(k => { if (this._blk[k]) col.appendChild(this._blk[k]); }));
  }

  _observeFeeds() {
    if (this._io || !this._blk || !this._blk.feeds || !window.IntersectionObserver) return;
    this._io = new IntersectionObserver(es => { es.forEach(e => { this._feedVis = e.isIntersecting; }); if (this._feedVis) this._loadFeeds(); });
    this._io.observe(this._blk.feeds);
  }

  /* ---------- state ---------- */
  _st(id) { const s = this._s(id); return id ? (s ? s.state : 'x') : '-'; }
  _stc(id) { const s = this._s(id); return id ? (s ? s.state + '@' + s.last_changed : 'x') : '-'; }
  _armedKey() { return this._stc(this._c.alarm); }
  _warnState(m) { return m.warn === 'on' || m.warn === true ? 'on' : m.warn === 'none' || m.warn === false ? 'none' : 'off'; }

  _derive() {
    const A = this._s(this._c.alarm);
    this._armed = !!A && A.state === 'on';
    this._unk = ATC_bad(A);
    if (this._sending && this._armedKey() !== this._sentKey) this._sending = 0;
    if (this._seenKey !== undefined && this._seenKey !== this._armedKey()) { this._confirm = 0; this._want = null; if (this._holdT) { clearTimeout(this._holdT); this._holdT = null; } const ab = this._blk && this._blk.core && this._blk.core.querySelector('.arm'); if (ab) ab.classList.remove('hold'); }
    this._seenKey = this._armedKey();
    this._wrap.classList.toggle('armed', this._armed);
    this._wrap.classList.toggle('unk', this._unk);
    const muted = !!this._c.mute && this._st(this._c.mute) === 'on';
    this._d = {
      items: this._items.map(x => {
        const inc = this._s(x.include), s = this._s(x.sensor), on = this._s(x.online);
        let st;
        if (x.sensor) st = ATC_bad(s) ? 'na' : s.state === 'on' ? 'act' : 'ok';
        else if (x.online) st = ATC_bad(on) || on.state === 'off' ? 'na' : 'live';
        else st = 'none';
        const incOn = !!inc && inc.state === 'on';
        return { x, name: x.name || (x.auto ? this._autoName(x.sensor) : this._fn(x.sensor || x.include || x.online)), kind: x.kind, include: x.include, incOn, incBad: x.include && ATC_bad(inc), st, s, hot: this._armed && !muted && incOn && st === 'act' };
      })
    };
  }

  _tcCheck() { const k = this._tc; if (k && this._stc(k.id) !== k.k) { this._tcClear(); this._tcX = { id: k.id, until: k.until }; } }
  _update() {
    if (!this._built || !this._hass) return;
    this._tcCheck();
    let ch = false;
    for (const id of this._ids) { const s = this._hass.states[id]; if (s !== this._last[id]) { this._last[id] = s; ch = true; } }
    if (ch || !this._d) { this._derive(); this._render(false); this._logCheck(); }
    if (ch) this._loadFeeds(true);
  }

  _render(liveOnly) {
    for (const w of this._w) {
      if (!w.el || (liveOnly && !w.live)) continue;
      const k = w.key();
      if (k !== w.k) { w.k = k; try { w.paint(w.el); } catch (e) { /* never break the page */ } }
    }
  }

  /* ---------- painters ---------- */
  _paintStatus(el) {
    const t = this._t, A = this._s(this._c.alarm);
    el.innerHTML = `<div class="big" data-a="info" data-e="${ATC_esc(this._c.alarm)}">${this._unk ? t.unk : this._armed ? t.armed : t.disarmed}</div><div class="since">${!A ? ATC_esc(t.nf + ': ' + this._c.alarm) : !this._unk ? ATC_esc(t.since + ' ' + this._since(A.last_changed)) : '—'}</div>`;
  }

  _dcCalc() {
    const c = this._c, t = this._t, d = this._d, A = this._s(c.alarm);
    if (ATC_bad(A)) return { lv: 4, msg: t.m4 + t.wUnk + '.' };
    if (!this._armed) {
      const why = [], open = d.items.filter(i => i.incOn && i.kind === 'door' && i.st === 'act').map(i => i.name), na = d.items.filter(i => i.incOn && i.st === 'na').map(i => i.name);
      if (open.length) why.push(t.wOpen(open));
      if (na.length) why.push(t.wNa(na));
      { const pv = c.people.map(p => this._s(p.entity)).filter(s => !ATC_bad(s)); if (pv.length && !pv.some(s => s.state === 'home')) why.push(t.wAway); }
      return why.length ? { lv: 4, msg: t.m4 + why.join('; ') + '.' } : { lv: 5, msg: t.m5 };
    }
    if (c.mute && this._st(c.mute) === 'on') return { lv: 3, msg: t.m3m };
    const armedAt = Date.parse(A.last_changed) || 0;
    let tr = null, who = null;
    d.items.forEach(i => { if (i.incOn && i.st === 'act' && i.s) { const tc = Date.parse(i.s.last_changed); if (tc > armedAt && (tr === null || tc < tr)) { tr = tc; who = i.name; } } });
    const I = this._s(c.intrusion), run = !!I && Number(I.attributes.current) > 0, lt = I ? Date.parse(I.attributes.last_triggered || '') : NaN;
    if (lt > armedAt && (tr === null || lt < tr)) tr = lt;
    if (tr === null && !run) return { lv: 3, msg: t.m3 };
    const D = this._s(c.delay), dl = ATC_bad(D) ? 0 : Math.max(0, Number(D.state) || 0);
    const left = tr === null ? null : Math.max(0, Math.ceil((tr + dl * 1000 - Date.now()) / 1000));
    if (run || (left !== null && left > 0)) return { lv: 2, left, msg: t.m2(who, left == null ? null : ATC_mmss(left)) };
    return { lv: 1, msg: (I && I.state === 'on' ? t.m1 : t.m1off)(who, tr ? ATC_hm(new Date(tr)) : '') };
  }
  _dcKey() { if (!this._d) return ''; const r = this._dcCalc(); this._dc = r; return r.lv + '|' + r.left + '|' + r.msg; }
  _paintDefcon(el) {
    const r = this._dc || this._dcCalc();
    el.className = 'dc l' + r.lv;
    this._wrap.classList.toggle('dc1', r.lv === 1);
    el.querySelector('.dch b').textContent = 'DEFCON ' + r.lv;
    el.querySelectorAll('.lv').forEach(b => {
      const on = +b.dataset.lv === r.lv; b.classList.toggle('on', on);
      b.querySelector('.cd2').textContent = on && r.lv === 2 && r.left != null ? ATC_mmss(r.left) : '';
    });
    el.querySelector('.dcm').textContent = r.msg;
  }

  _armBtnKey() { return this._armedKey() + '|' + (this._confirm ? 1 : 0) + (this._sending ? 1 : 0); }
  _paintArm(el) {
    const t = this._t;
    el.disabled = this._unk;
    el.classList.toggle('cf', !!this._confirm && !this._sending);
    el.classList.toggle('snd', !!this._sending);
    el.querySelector('.at').textContent = this._sending ? t.send : this._confirm ? (this._armed ? t.cDis : t.cArm) : (this._armed ? t.disarm : t.arm);
    el.querySelector('.ah').textContent = this._sending ? t.hintS : this._confirm ? t.hintC : t.hint;
    if (this._confirm) { const b = el.querySelector('.bar'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }
  }
  _armTap() {
    if (this._sending || this._unk) return;
    if (this._confirm && Date.now() < this._confirm) { this._fireArm(this._want, this._wantE); return; }
    this._confirm = Date.now() + 3000; this._want = this._armed ? 'off' : 'on'; this._wantE = this._c.alarm; this._render(true);
  }
  _fireArm(want, id) {
    // sends the command chosen at the first tap (or at the start of the hold), on the entity of that moment
    if (!want || id !== this._c.alarm || want !== (this._armed ? 'off' : 'on')) { this._confirm = 0; this._want = null; this._render(true); return; }
    const d = id.split('.')[0];
    this._confirm = 0; this._want = null; this._sending = Date.now(); this._sentKey = this._armedKey();
    this._call(['input_boolean', 'switch'].includes(d) ? d : 'homeassistant', 'turn_' + want, { entity_id: id });
    this._render(true);
  }
  _step(dir) {
    const id = this._c.delay, s = this._s(id); if (ATC_bad(s)) return;
    const a = s.attributes, st = Number(a.step) || 15, mn = a.min != null ? +a.min : 0, mx = a.max != null ? +a.max : 300;
    const v = Math.min(mx, Math.max(mn, Math.round((Number(s.state) + dir * st) / st) * st));
    if (Number.isFinite(v) && v !== Number(s.state)) this._call('input_number', 'set_value', { entity_id: id, value: v });
  }

  _paintTicks(el) {
    el.innerHTML = this._d.items.filter(i => i.include).map(i => `<i class="${i.hot ? 'hot' : i.incOn ? (i.st === 'na' ? 'na' : 'on') : ''}"></i>`).join('');
  }
  _paintNotes(el) {
    const c = this._c, t = this._t, out = [];
    const names = c.people.map(p => p.name || this._fn(p.entity));
    if (c.auto) { const s = this._s(c.auto); out.push(s && s.state === 'on' && names.length ? `<p class="note"><i>▸</i><span>${ATC_esc(t.autoOn(names))}</span></p>` : `<p class="note w"><i>▲</i><span>${ATC_esc(t.autoOff)}</span></p>`); }
    if (c.mute && this._st(c.mute) === 'on') out.push(`<p class="note w"><i>▲</i><span>${ATC_esc(t.muted)}</span></p>`);
    el.innerHTML = out.join('');
  }
  _paintPerson(el, p, i) {
    const t = this._t, s = this._s(p.entity), name = p.name || this._fn(p.entity);
    let z, cls;
    if (ATC_bad(s)) { z = t.na; cls = 'la'; } else if (s.state === 'home') { z = t.home; cls = 'lg'; } else if (s.state === 'not_home') { z = t.away; cls = 'lf'; } else { z = s.state; cls = 'lf'; }
    const ini = name.replace(/[^\p{L}\p{N} ]/gu, '').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
    el.className = 'op ' + cls;
    el.innerHTML = `<span class="av">${ATC_esc(name.length > 1 && ini.length < 2 ? name.slice(0, 2).toUpperCase() : ini)}</span><span class="opi"><small>${t.op} ${ATC_p2(i + 1)}</small><b>${ATC_esc(name)}</b><span class="zn"><i class="led"></i><span>${ATC_esc(z)}</span></span>${s && !ATC_bad(s) ? `<em>${ATC_esc(t.since + ' ' + this._since(s.last_changed))}</em>` : ''}</span>`;
  }
  _paintMode(el, m, warn) {
    const t = this._t, s = this._s(m.entity), b = el.querySelector('.sw');
    el.querySelector('.rn b').textContent = m.name || this._fn(m.entity);
    b.classList.remove('pend', 'on', 'wn'); this._pend.delete(b);
    b.disabled = ATC_bad(s);
    if (ATC_bad(s)) { b.querySelector('span').textContent = '—'; return; }
    const on = s.state === 'on';
    if (warn !== 'none' && on === (warn === 'on')) b.classList.add('wn'); else if (on) b.classList.add('on');
    b.setAttribute('aria-pressed', on);
    b.querySelector('span').textContent = on ? t.on : t.off;
  }
  _paintItem(el, x) {
    const t = this._t, i = this._d.items.find(q => q.x === x) || {};
    el.className = 'row' + (i.hot ? ' hot' : '') + (x.include && !i.incOn ? ' ex' : '') + (x.auto && !x.include ? ' nl' : '');
    el.querySelector('.rn b').textContent = i.name;
    const W = { door: [t.closed, t.open], motion: [t.clear, t.det], camera: [t.clear, t.person] }[x.kind];
    let word, cls;
    if (i.st === 'na') { word = t.na; cls = 'la'; } else if (i.st === 'act') { word = W[1]; cls = i.hot ? 'lr' : 'lw'; } else if (i.st === 'ok') { word = W[0]; cls = 'lg'; } else if (i.st === 'live') { word = t.online; cls = 'lg'; } else { word = '—'; cls = 'ld'; }
    const since = i.s && !ATC_bad(i.s) ? this._since(i.s.last_changed) : '';
    const st = el.querySelector('.st'); st.className = 'st ' + cls;
    st.innerHTML = `<i class="led"></i>${ATC_esc(word)}${since ? `<em>· ${ATC_esc(since)}</em>` : ''}`;
    const b = el.querySelector('.sw'); if (!b) return;
    b.classList.remove('pend', 'on', 'wn'); this._pend.delete(b);
    b.disabled = !!i.incBad;
    b.classList.toggle('on', i.incOn);
    b.setAttribute('aria-pressed', i.incOn);
    b.querySelector('span').textContent = i.incBad ? '—' : i.incOn ? t.inc : t.exc;
  }
  _paintNvr(el) {
    const t = this._t, s = this._s(this._c.nvr), ok = s && s.state === 'on';
    el.className = 'chip ' + (ok ? 'lg' : 'la');
    el.innerHTML = `<i class="led"></i>${ATC_esc(this._c.nvrName || t.fg)} <b>${ok ? t.fgOn : ATC_bad(s) ? t.na : t.fgOff}</b>`;
  }

  /* ---------- feeds ---------- */
  _loadFeeds(stateOnly) {
    if (!this._hass || !this._feeds.length) return;
    const now = Date.now();
    this._feeds.forEach(F => {
      const s = this._s(F.f.entity), name = F.f.name || this._fn(F.f.entity);
      F.fn.textContent = name.toUpperCase();
      const pic = s && !ATC_bad(s) && s.attributes.entity_picture;
      if (!pic) { F.ok = false; F.el.classList.remove('live'); return; }
      if (stateOnly && F.loaded) return;
      if (!this._feedVis || document.hidden || (F.busy && now - F.busy < 20000)) return;
      F.busy = now; F.loaded = true;
      const im = new Image(), u = this._url(pic);
      im.alt = name;
      im.onload = () => { F.busy = 0; F.ok = true; F.fail = 0; im.onload = im.onerror = null; F.img.replaceWith(im); F.img = im; F.el.classList.add('live'); };
      im.onerror = () => { F.busy = 0; F.fail++; if (!F.ok || F.fail > 2) { F.ok = false; F.el.classList.remove('live'); } };
      im.src = u + (u.includes('?') ? '&' : '?') + '_=' + now;
    });
  }

  /* ---------- log ---------- */
  _logIds() {
    const c = this._c; if (c.logEnt) return c.logEnt;
    const s = new Set([c.alarm, c.delay, c.mute, ...c.people.map(p => p.entity), ...c.modes.map(m => m.entity), ...c.camsw.map(m => m.entity)]);
    this._items.forEach(x => { s.add(x.include); if (x.kind === 'door') s.add(x.sensor); });
    return [...s].filter(Boolean);
  }
  _logCheck() {
    if (!this._logEl) return;
    const k = this._logIds().map(id => { const s = this._s(id); return s ? s.last_changed + (s.attributes.last_triggered || '') : ''; }).join();
    if (k !== this._logKey) { this._logKey = k; this._logDirty = true; }
  }
  async _fetchLog() {
    const h = this._hass; if (!h || this._logBusy || !this._logEl || document.hidden) return;
    this._logBusy = true; this._logAt = Date.now(); this._logDirty = false;
    if (typeof h.callApi !== 'function') { this._log = 'err'; this._logBusy = false; this._paintLog(); return; }
    const end = new Date(), start = new Date(end.getTime() - this._c.logHours * 3600e3);
    try {
      const r = await h.callApi('GET', `logbook/${start.toISOString()}?entity=${this._logIds().join(',')}&end_time=${end.toISOString()}`);
      this._log = Array.isArray(r) ? r : [];
    } catch (e) { this._log = 'err'; }
    this._logBusy = false; this._paintLog();
  }
  _logLine(e) {
    const t = this._t, id = e.entity_id, m = this._meta[id] || {}, nm = m.name || this._fn(id) || e.name || id, s = e.state;
    if (s == null || s === '') return { txt: `${nm}: ${id && id.startsWith('automation.') ? t.ran : (e.message || '')}`, c: 'li' };
    if (s === 'unavailable' || s === 'unknown') return { txt: `${nm}: ${t.na}`, c: 'la' };
    switch (m.k) {
      case 'alarm': return s === 'on' ? { txt: t.aOn, c: 'lr' } : { txt: t.aOff, c: 'lg' };
      case 'person': return { txt: `${nm} ${s === 'home' ? t.atHome : s === 'not_home' ? t.out : t.at + ' ' + s}`, c: 'li' };
      case 'door': return { txt: `${nm}: ${s === 'on' ? t.open : t.closed}`, c: s === 'on' ? 'lw' : 'lg' };
      case 'motion': return { txt: `${nm}: ${s === 'on' ? t.det : t.clear}`, c: s === 'on' ? 'lw' : 'lg' };
      case 'camera': return { txt: `${nm}: ${s === 'on' ? t.person : t.clear}`, c: s === 'on' ? 'lw' : 'lg' };
      case 'inc': return { txt: `${nm}: ${s === 'on' ? t.incL : t.excL}`, c: s === 'on' ? 'lg' : 'li' };
      case 'delay': return { txt: `${nm}: ${Math.round(+s)} s`, c: 'li' };
      case 'mode': return { txt: `${nm}: ${s === 'on' ? t.onL : t.offL}`, c: s === m.warn ? 'la' : 'lg' };
      default: return { txt: `${nm}: ${s}`, c: 'li' };
    }
  }
  _paintLog() {
    const el = this._logEl, t = this._t; if (!el) return;
    if (this._log === 'err') { el.innerHTML = `<li class="la"><span>${ATC_esc(t.logErr)}</span></li>`; return; }
    if (!this._log) return;
    const when = e => typeof e.when === 'number' ? e.when * 1000 : Date.parse(e.when);
    const rows = this._log.filter(e => e && e.when != null).sort((a, b) => when(b) - when(a)).slice(0, this._c.logMax);
    if (!rows.length) { el.innerHTML = `<li><span>${ATC_esc(t.logEmpty)}</span></li><li class="cur"><time>&nbsp;</time><span></span></li>`; return; }
    let html = '', day = new Date().toDateString();
    rows.forEach(e => {
      const d = new Date(when(e)); if (isNaN(d)) return;
      if (d.toDateString() !== day) { day = d.toDateString(); const y = new Date(); y.setDate(y.getDate() - 1); html += `<li class="day"><span>── ${ATC_esc(day === y.toDateString() ? t.yest.toUpperCase() : ATC_p2(d.getDate()) + '/' + ATC_p2(d.getMonth() + 1))} ──</span></li>`; }
      const L = this._logLine(e);
      html += `<li class="${L.c}"><time>${ATC_hm(d)}:${ATC_p2(d.getSeconds())}</time><span>${ATC_esc(L.txt)}</span></li>`;
    });
    el.innerHTML = html + '<li class="cur"><time>&nbsp;</time><span></span></li>';
  }

  /* ---------- 1 s tick ---------- */
  _clock() {
    const t = this._t, d = new Date();
    if (this._clk) this._clk.textContent = ATC_hm(d) + ':' + ATC_p2(d.getSeconds());
    if (this._dt) this._dt.textContent = `${t.days[d.getDay()]} ${d.getDate()} ${t.mon[d.getMonth()]}`;
    const ts = ATC_hm(d) + ':' + ATC_p2(d.getSeconds());
    this._feeds.forEach(F => { if (F.ts) F.ts.textContent = ts; });
  }
  _onTick() {
    if (!this._built) return;
    const now = Date.now();
    this._clock();
    if (this._confirm && now > this._confirm) this._confirm = 0;
    if (this._tc && now > this._tc.until) this._tcClear();
    this._tcCheck();
    if (this._sending && now - this._sending > 8000) this._sending = 0;
    this._pend.forEach((t0, el) => { if (now - t0 > 6000) { el.classList.remove('pend'); this._pend.delete(el); } });
    if (this._hass && this._d) this._render(true);
    this._sec = (this._sec || 0) + 1;
    if (this._sec % this._c.refresh === 0) this._loadFeeds(false);
    if (this._logEl && this._hass && ((this._logDirty && now - this._logAt > 8000) || now - this._logAt > 60000 || (!this._log && now - this._logAt > 4000))) this._fetchLog();
  }
}

if (!customElements.get('tactical-alarm-card')) customElements.define('tactical-alarm-card', TacticalAlarmCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'tactical-alarm-card')) window.customCards.push({
  type: 'tactical-alarm-card', name: 'Tactical Alarm Card',
  description: 'The whole house-alarm page as one tactical console: arm / disarm, DEFCON 5-1 alert level, people, modes, sensor sectors with include switches, camera feeds and a 24 h event log. Italian and English labels.',
  preview: true
});
console.info('%c TACTICAL-ALARM-CARD %c ' + ATC_VERSION + ' ', 'background:#0d130f;color:#4be08a;font-weight:700', 'background:#4be08a;color:#0d130f');
