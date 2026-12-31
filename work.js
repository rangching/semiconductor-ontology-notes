// ============================================================
//  工作台引擎：畫面、儲存、匯入匯出、列印。表單定義在 work_data.js 與 route_data.js，計算在 rules.js。
//  資料只寫入這台裝置瀏覽器的 localStorage；本檔沒有任何對外連線。
// ============================================================
(function () {
"use strict";
const R = window.RULES, DATA = window.WORK_DATA, ROUTE = window.ROUTE_DATA || { stages: [], checklists: [], note: "" };
const KEY = "semiconductor-ontology-notes-v1-work", APP = "semiconductor-ontology-notes";
const LISTS = DATA.lists;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MAXLEN = 2000, MAXROW = 500, MAXSUB = 50, MAXCOL = 60;
const TASKS = ROUTE.stages.flatMap(s => s.tasks), CHECKS = ROUTE.checklists.flatMap(c => c.items);
const PIINOTE = `<p class="notice" role="note"><b>不要輸入公司機密、未發表數據、個人資料。</b>填寫的內容會自動存在這台裝置的瀏覽器，不用按儲存，也不會上傳；換裝置前請先匯出備份。</p>`;
const SAFE_GUARD = `<div class="safety" role="note"><b>安全框｜Guard 帶電與高壓</b><p><b>把 Guard 當帶電端處理。</b>Guard（保護端）和 Force（施加電壓的輸出端）同電位，Force 有危險電壓時，Guard 也有。不徒手碰，也不把 Guard 接到地、機殼、其他輸出或另一個 Guard。電壓超過有效值 30 V 或峰值 42 V 時，要有完整包住待測物的安全屏蔽罩。</p><p><b>關閉輸出不等於已放電。</b>改接線、碰治具或開箱前，先移除電源，用合格的方式放掉電荷，再用量表確認沒有電壓。</p><p><b>不短接、不繞過互鎖</b>（蓋子或箱門打開時切掉高壓的裝置）。低電壓檔可能不受互鎖限制，能開輸出不代表沒有電擊風險。</p><p>本頁只做估算，不判定能不能操作；仍以儀器手冊、所屬單位環安規定與負責人核可為準。</p></div>`;

/* ============================== 資料與清洗 ============================== */
const EST = { V: "10", Riso: "1e12", dVos: "1", Cc: "0.1", dVdt: "100", target: "10", Rr: "1e11", Cr: "10", t: "7", res: "0.1", f: "60", nplc: "1" };
const SSD = { ss: "128.4", T: "300", epsR: "3.9", tox: "100", tch: "30", fit: "0" };
const CAP = { dev: "50", cyc: "1000000", per: "5" };
const BLANK = () => ({ v: 1, start: "", route: {}, checks: {}, lists: Object.fromEntries(Object.keys(LISTS).map(k => [k, []])), est: { ...EST }, ssd: { ...SSD }, cap: { ...CAP } });
const str = (v, n = MAXLEN) => (typeof v === "string" || typeof v === "number" || typeof v === "boolean" ? String(v) : "").slice(0, n);
const obj = x => !!x && typeof x === "object" && !Array.isArray(x);
const isTyped = f => f.type === "num" || f.type === "bool";
// 紀錄身分卡保留型別（數字、布林）與清單外的值，讓規則可以抓到型別與清單錯誤
function cleanVal(k, f, v) {
  if (k === "records") {
    if (isTyped(f) || f.o) { if (typeof v === "boolean" && f.type === "bool") return v; if (typeof v === "number" && f.type === "num" && Number.isFinite(v)) return v; }
    return str(v);
  }
  v = str(v, f.max || MAXLEN);
  if (f.o) { const hit = f.o.find(([a, b]) => a === v || b === v); return hit ? hit[0] : f.o[0][0]; }
  if (f.type === "date") return R.isDate(v) ? v : "";
  return v;
}
function cleanRow(k, r) {
  const L = LISTS[k], out = Object.fromEntries(L.fields.map(f => [f.k, cleanVal(k, f, obj(r) ? r[f.k] : "")]));
  if (L.sub) out[L.sub.k] = (obj(r) && Array.isArray(r[L.sub.k]) ? r[L.sub.k] : []).slice(0, MAXSUB).filter(obj).map(x => Object.fromEntries(L.sub.fields.map(f => [f.k, cleanVal("", f, x[f.k])])));
  return out;
}
const cleanRows = (k, a) => (Array.isArray(a) ? a : []).slice(0, MAXROW).filter(obj).map(r => cleanRow(k, r));
const pickStr = (def, x) => Object.fromEntries(Object.entries(def).map(([k, v]) => [k, obj(x) && (typeof x[k] === "string" || typeof x[k] === "number") ? str(x[k], 30) : v]));
function clean(x) {
  const s = BLANK(); if (!obj(x)) return s;
  s.start = R.isDate(str(x.start)) ? x.start : "";
  for (const [key, list, extra] of [["route", TASKS, "ev"], ["checks", CHECKS, "note"]]) if (obj(x[key])) for (const { id } of list) if (Object.hasOwn(x[key], id) && obj(x[key][id])) s[key][id] = { done: x[key][id].done === true, [extra]: str(x[key][id][extra], 300) };
  if (obj(x.lists)) for (const k in LISTS) s.lists[k] = cleanRows(k, x.lists[k]);
  s.est = pickStr(EST, x.est); s.ssd = pickStr(SSD, x.ssd); s.cap = pickStr(CAP, x.cap);
  return s;
}
let S, saveOk = true;
const load = () => {
  let raw = null; try { raw = localStorage.getItem(KEY); } catch (e) { /* 不允許儲存 */ }
  try { S = clean(JSON.parse(raw || "{}")); } catch (e) { S = BLANK(); try { localStorage.setItem(KEY + "-damaged", raw); } catch (_) { /* 沒有空間另存 */ } } // 讀不懂的舊資料先另存，不直接蓋掉
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; } catch (e) { saveOk = false; say("這台裝置的瀏覽器不允許儲存，離開頁面後內容會消失。請先匯出備份。", true); } };
load();
const done = msg => saveOk ? say(msg) : say("內容已載入畫面，但瀏覽器空間不足或不允許儲存。請先匯出備份。", true);
const full = (a, max, add = 1) => a.length + add > max && (say(`最多 ${max} 筆，沒有新增。請先匯出並整理舊資料。`, true), true);

/* ============================== 小工具 ============================== */
const pad = n => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const at = p => p.split(".").reduce((o, k) => o?.[k], S);
const put = (p, v) => { const a = p.split("."), k = a.pop(); a.reduce((o, x) => o[x] ??= {}, S)[k] = v; };
let toastT = 0;
function say(msg, bad) { const t = $("#wkSay"); if (!t) return; t.textContent = msg; t.className = "wk-say on" + (bad ? " bad" : ""); clearTimeout(toastT); toastT = setTimeout(() => t.className = "wk-say", bad ? 9000 : 3500); }
function download(name, text, type) { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([text], { type })); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
const tag = (cls, t) => `<span class="tag ${cls}">${esc(t)}</span>`;
const optT = (f, v) => f.o ? (f.o.find(o => o[0] === String(v))?.[1] ?? String(v ?? "")) : String(v ?? "");
const btn = (w, t, p = "", cls = "", more = "") => `<button type="button" class="btn ${cls}" data-w="${w}" data-p="${p}" ${more}>${esc(t)}</button>`;

function field(f, path, v, typed) {
  const id = "i-" + path.replace(/\./g, "-"), a = `id="${id}" data-b="${path}"`;
  let ctl;
  if (f.o) {
    const s = String(v ?? ""), rawStr = typed && f.type === "bool" && typeof v === "string" && v !== "", odd = rawStr || (s !== "" && !f.o.some(o => o[0] === s));
    ctl = `<select ${a}>${odd ? `<option value="__raw" selected>「${esc(s)}」${rawStr ? "是文字，不是布林值" : "不在清單內"}（請重選）</option>` : ""}${f.o.map(([x, y]) => `<option value="${esc(x)}" ${!odd && x === s ? "selected" : ""}>${esc(y || "請選擇")}</option>`).join("")}</select>`;
  } else if (f.area) ctl = `<textarea ${a} rows="2" maxlength="${f.max || MAXLEN}" placeholder="${esc(f.ph || "")}">${esc(v)}</textarea>`;
  else ctl = `<input type="${f.type === "date" ? "date" : "text"}" ${a} ${f.type === "date" ? 'max="9999-12-31"' : ""} ${f.type === "num" ? 'inputmode="decimal"' : ""} autocomplete="off" maxlength="${f.max || MAXLEN}" placeholder="${esc(f.ph || "")}" value="${esc(v)}">`;
  return `<div class="wk-f${f.w ? " w2" : ""}"><label for="${id}">${esc(f.t)}</label>${ctl}</div>`;
}

/* ============================== 紀錄身分卡的檢查 ============================== */
const toInput = r => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== ""));
const checkOf = r => R.checkRecord(toInput(r));
const STCLS = { blocked: "bad", warning: "warn", clear: "ok" };
function checkOut(r) {
  const c = checkOf(r), list = (p, t) => { const a = c.issues.filter(i => i.code.startsWith(p)); return a.length ? `<p class="wk-h">${t}（${a.length}）</p><ul class="wk-iss ${p === "V-" ? "v" : "w"}">${a.map(i => `<li><code>${esc(i.code)}</code> ${esc(i.msg)}</li>`).join("")}</ul>` : ""; };
  return `<p class="wk-st ${STCLS[c.status]}"><b>${esc(R.STATUS_TEXT[c.status])}</b></p>${list("V-", "違規")}${list("W-", "警告與待覆核")}<p class="dim">${esc(R.DISCLAIMER)}</p>`;
}
const recTag = r => { const c = checkOf(r); return tag(STCLS[c.status], R.STATUS_TEXT[c.status]); };
const anomOut = r => { const w = LISTS.anomalies.check(r); return `${w.length ? `<ul class="wk-iss w">${w.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<p class="dim">${esc(LISTS.anomalies.foot)}</p>`; };

/* ============================== 清單 ============================== */
let openCards = new Set();
const headOf = (k, r) => String(r[LISTS[k].head] ?? "").slice(0, 60) || "未命名";
const cardSum = (k, i) => { const L = LISTS[k], r = S.lists[k][i]; return `${k === "records" ? recTag(r) : ""}${L.sum.map(x => { const f = L.fields.find(y => y.k === x), v = optT(f, r[x]); return v && f.o ? `<span class="dim">${esc(v)}</span>` : v ? `<span class="dim">${esc(v.slice(0, 40))}</span>` : ""; }).join("")}`; };
const panelOf = (k, r) => k === "records" ? checkOut(r) : k === "anomalies" ? anomOut(r) : "";
function subView(k, i) {
  const L = LISTS[k], s = L.sub, P = `lists.${k}.${i}.${s.k}`, rows = S.lists[k][i][s.k];
  return `<div class="wk-sub"><h3>${esc(s.name)}（${rows.length}）</h3>${rows.map((x, j) => `<fieldset class="wk-row"><legend>第 ${j + 1} 條</legend><div class="wk-grid">${s.fields.map(f => field(f, `${P}.${j}.${f.k}`, x[f.k])).join("")}</div>${btn("subDel", "刪除這條線索", P, "small ghost", `data-i="${j}"`)}</fieldset>`).join("")}${btn("subAdd", s.add, P, "small")}</div>`;
}
function listView(k) {
  const L = LISTS[k], rows = S.lists[k], P = `lists.${k}`, none = rows.length ? "" : "disabled";
  return `<div class="wk-bar">${btn("add", L.add, k, "primary")}${k === "records" ? btn("sampleGood", "正常範例", k) + btn("sampleBad", "故障範例", k) : ""}${btn("csvIn", "匯入 CSV（取代）", k)}${btn("csvOut", "匯出 CSV", k, "", none)}${k === "records" ? btn("jsonIn", "匯入 JSON（附加）", k) + btn("jsonOut", "匯出 JSON", k, "", none) : ""}${btn("print", "列印", k, "", none)}</div>
  <div data-list="${k}">${rows.map((r, i) => `<details class="wk-card" data-card="${k}:${i}" ${openCards.has(k + ":" + i) ? "open" : ""}><summary><b data-o="${P}.${i}.h">${esc(headOf(k, r))}</b><span class="wk-sum" data-o="${P}.${i}.s">${cardSum(k, i)}</span></summary>
    <div class="wk-grid">${L.fields.map(f => field(f, `${P}.${i}.${f.k}`, r[f.k], k === "records")).join("")}</div>${L.sub ? subView(k, i) : ""}${L.check || k === "records" ? `<div class="wk-verdict" data-o="${P}.${i}.c" aria-live="polite">${panelOf(k, r)}</div>` : ""}
    <div class="wk-bar">${btn("del", "刪除這一筆", P, "small ghost", `data-i="${i}"`)}</div></details>`).join("") || `<p class="wk-empty">還沒有資料。按「${esc(L.add)}」開始${k === "records" ? "，或載入正常範例、故障範例看看檢查怎麼運作" : ""}。</p>`}</div>`;
}

/* ============================== 估算 ============================== */
const N = x => R.num(x);
const pct = (i, target) => target > 0 ? `${R.fmtSig(i / target * 100, 3)}%` : "—";
const needPos = a => a.every(x => x !== null && x > 0);
const EST_MUST = { V: "V 要填數值", Riso: "R_iso 要大於 0（可寫 1e12，不接受 T、G 等字首）", dVos: "ΔVos 要填數值", Cc: "Cc 不可小於 0", dVdt: "dV／dt 要填數值", target: "目標電流要大於 0", Rr: "R 要大於 0", Cr: "C 要大於 0", t: "等待時間不可小於 0", res: "容許殘量要在 0 和 100% 之間", f: "市電頻率要大於 0", nplc: "NPLC 要大於 0" };
const estBad = () => Object.keys(EST_MUST).filter(k => { const x = N(S.est[k]); return x === null || (["Riso", "target", "Rr", "Cr", "res", "f", "nplc"].includes(k) && x <= 0) || (["Cc", "t"].includes(k) && x < 0) || (k === "res" && x >= 100); });
const markEst = () => { if (!root || tab !== "estimate") return; const bad = estBad(); Object.keys(EST_MUST).forEach(k => { const e = $("#i-est-" + k, root); if (e) bad.includes(k) ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid"); }); };
function estOut() {
  const e = S.est, V = N(e.V), Riso = N(e.Riso), dv = N(e.dVos), cc = N(e.Cc), dvdt = N(e.dVdt), tg = N(e.target), rr = N(e.Rr), cr = N(e.Cr), t = N(e.t), res = N(e.res), f = N(e.f), nplc = N(e.nplc);
  const target = tg !== null && tg > 0 ? tg * 1e-12 : 0, rows = [];
  // 填錯時保留那一列並寫明原因，不讓一項電流靜靜消失
  const bad = estBad(), row = (n, keys, f) => { const b = keys.filter(k => bad.includes(k)); rows.push([n, b.length ? null : f(), b.map(k => EST_MUST[k]).join("；")]); };
  row("沒加 Guard 的絕緣漏電 V／R_iso", ["V", "Riso"], () => R.iCoax(Math.abs(V), Riso));
  row("加 Guard 後的殘餘漏電 |ΔVos|／R_iso", ["dVos", "Riso"], () => R.iGuard(dv * 1e-3, Riso));
  row("電壓變化時的位移電流 Cc·|dV／dt|", ["Cc", "dVdt"], () => R.iDisp(cc * 1e-12, dvdt));
  const tab = `<table class="wk-t"><thead><tr><th>項目</th><th>電流</th><th>占目標電流</th></tr></thead><tbody>${rows.map(([n, i, why]) => `<tr><td data-l="項目">${esc(n)}</td><td data-l="電流">${i === null ? `<span class="bad-t">未計算：${esc(why)}</span>` : R.fmtA(i)}</td><td data-l="占目標電流">${i !== null && target ? pct(i, target) : "—"}</td></tr>`).join("")}</tbody></table>`;
  let settle = `<p class="bad-t">RC 穩定時間：請填大於 0 的 R、C；等待時間不可小於 0；容許殘量要大於 0%、小於 100%。</p>`;
  if (needPos([rr, cr]) && t !== null && t >= 0 && res !== null && res > 0 && res < 100) {
    const rc = rr * cr * 1e-12;
    settle = `<p>RC＝<b>${R.fmtSig(rc)} s</b>。等 ${R.fmtSig(t)} s（${R.fmtSig(t / rc, 3)} 個 RC）後，離最終值還差 <b>${R.fmtSig(R.residual(t, rc) * 100, 3)}%</b>。要差在 ${R.fmtSig(res)}% 以內，至少等 <b>${R.fmtSig(R.settleTime(rc, res / 100), 3)} s</b>。</p>`;
  }
  let mains = `<p class="bad-t">市電干擾：請填大於 0 的市電頻率與 NPLC。</p>`;
  if (needPos([f, nplc])) {
    const T = nplc / f, m = R.mainsResidual(f, T);
    mains = `<p>NPLC＝${R.fmtSig(nplc)}，積分時間 <b>${R.fmtSig(T * 1000, 4)} ms</b>。理想情況下（積分時間內平均取樣），市電干擾剩 <b>${m < 1e-9 ? "0" : R.fmtSig(m, 3)}</b> 倍；1 是完全沒抵消，0 是完全抵消。NPLC 取整數時抵消最好；實際市電頻率會飄移，不會剛好是 0。</p>`;
  }
  return `<h3>漏電與位移電流</h3>${tab}<p class="dim">前兩項是二選一（沒加或有加 Guard），不能相加；位移電流只在電壓變化時出現。占比是和目標電流 ${tg !== null ? R.fmtSig(tg) : "—"} pA 比較。</p><h3>RC 穩定時間</h3>${settle}<h3>市電干擾</h3>${mains}`;
}
const estFields = [["V", "量測電壓 V（V）"], ["Riso", "絕緣電阻 R_iso（Ω）"], ["dVos", "Guard 失調電壓 ΔVos（mV）"], ["Cc", "耦合電容 Cc（pF）"], ["dVdt", "電壓變化率 dV／dt（V/s）"], ["target", "想量的目標電流（pA）"], ["Rr", "穩定時間的 R（Ω）"], ["Cr", "穩定時間的 C（pF）"], ["t", "等待時間 t（s）"], ["res", "容許殘量（%）"], ["f", "市電頻率 f（Hz）"], ["nplc", "積分時間 NPLC（市電週期數）"]];
const V = {};
const form = (ns, list) => `<div class="wk-grid">${list.map(([k, t]) => field(F(k, t, { type: "num" }), `${ns}.${k}`, S[ns][k])).join("")}</div>`;
const F = (k, t, o = {}) => ({ k, t, ...o });
V.estimate = () => `<h1>漏電與穩定時間估算</h1>${PIINOTE}<p>量很小的電流前，先估一下假電流（不是元件本身的電流）有多大、要等多久。這只是數量級估算，不能取代實測：開路底噪（不接元件時量到的電流）要自己量。預設值是教學示意｜合成資料。</p>
  <p class="dim">名詞：Guard（保護端）是和量測線同電位的屏蔽導體，用來減少絕緣漏電。ΔVos 是兩者沒對齊的電壓差，請查自己儀器的規格；預設 1 mV 是假設值，單元 11 的例子用的是規格上限 4 mV。RC 是電阻×電容，代表充放電有多慢。NPLC 是積分時間等於幾個市電週期。</p>
  ${form("est", estFields)}<div class="wk-verdict" data-o="est" aria-live="polite">${estOut()}</div>${SAFE_GUARD}<div class="wk-bar">${btn("resetEst", "回到示範值", "", "ghost")}${btn("print", "列印", "estimate")}</div>`;
function ssdOut() {
  const d = S.ssd, x = R.ssDefect({ ss: N(d.ss), T: N(d.T), epsR: N(d.epsR), toxNm: N(d.tox), tchNm: N(d.tch), fit: N(d.fit) });
  if (!x.ok) return `<p class="bad-t" role="alert">${esc(x.msg)}</p>`;
  return `<table class="wk-t"><tbody>${[["熱離子下限 SSmin(T)", `${x.lim.toFixed(2)} mV/dec`], ["單位面積閘極電容 Cox", `${R.fmtSig(x.cox * 1e9, 4)} nF/cm²`], ["等效缺陷密度上限 Deq", `${x.deq.toExponential(2)} cm⁻²eV⁻¹`], [`介面部分 Dit＝fit·Deq（fit＝${R.fmtSig(N(d.fit))}）`, `${x.dit.toExponential(2)} cm⁻²eV⁻¹`], ["體缺陷部分 Nbulk＝(1−fit)·Deq／t_ch", `${x.nbulk.toExponential(2)} cm⁻³eV⁻¹`]].map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</tbody></table>
  <p><b>Deq 是「等效上限」，不是缺陷的真實分布。</b>單靠一個 SS 分不出介面缺陷和體缺陷，fit 是你自己的假設。</p>
  <p class="dim">兩個前提：忽略空乏層電容；Nbulk 用薄膜近似，通道厚度要明顯小於屏蔽長度 √(εs／(q·Nbulk))（電場大約能伸進通道的深度）。兩者差不多大時，只能當粗估。</p>`;
}
const ssdFields = [["ss", "SS（mV/dec）"], ["T", "量測溫度 T（K）"], ["epsR", "閘介電層相對介電常數 εr"], ["tox", "閘介電層厚度 tox（nm）"], ["tch", "通道厚度 t_ch（nm）"], ["fit", "介面占比假設 fit（0–1）"]];
V.ssdit = () => `<h1>SS／缺陷密度換算</h1>${PIINOTE}<p>次臨界擺幅（SS）是元件剛要導通時，閘極電壓要增加多少，電流才變 10 倍；越小代表開關越陡。熱離子機制的元件，SS 有一個隨溫度改變的下限 SSmin（300 K 約 59.53 mV/dec）。超過下限的部分，可以換成缺陷密度的等效上限。穿隧與負電容元件不適用這個換算。預設值是教學示意｜合成資料。</p>
  <p class="dim">名詞：Deq 是把全部缺陷折算在一起的值；Dit 是介面缺陷密度（閘介電層和通道交界面上的缺陷）；Nbulk 是通道內部（體區）的缺陷密度。</p>
  <div class="fbox">Deq ＝ (Cox／q)·(SS／SSmin − 1)，SSmin ＝ 1000·ln10·k·T／q</div>${form("ssd", ssdFields)}<div class="wk-verdict" data-o="ssd" aria-live="polite">${ssdOut()}</div><div class="wk-bar">${btn("resetSsd", "回到示範值", "", "ghost")}${btn("print", "列印", "ssdit")}</div>`;

/* ============================== 路線 ============================== */
const dText = n => R.dayDate(S.start, n) || "";
const stRange = s => `${S.start ? `${dText(s.from)} 至 ${dText(s.to)} · ` : ""}完成 ${s.tasks.filter(t => S.route[t.id]?.done).length}／${s.tasks.length}`;
const ckCount = c => `完成 ${c.items.filter(i => S.checks[i.id]?.done).length}／${c.items.length}`;
const ckRow = (kind, id, text, sub, noteKey, rec, extra = "") => `<li><label class="wk-ck"><input type="checkbox" data-${kind}="${esc(id)}" ${rec?.done ? "checked" : ""}><span>${esc(text)}</span></label>${extra}<input type="text" data-${noteKey}="${esc(id)}" maxlength="300" autocomplete="off" aria-label="${esc(sub)}：${esc(text)}" placeholder="${esc(sub)}" value="${esc(rec?.[noteKey === "tev" ? "ev" : "note"] || "")}"></li>`;
V.route = () => `<h1>30／90／180 天路線</h1>${PIINOTE}<p>${esc(ROUTE.note || "")}</p>
  <div class="wk-inline">${field(F("start", "開始日期（算第 1 天）", { type: "date" }), "start", S.start)}</div>
  ${ROUTE.stages.map(s => `<section class="wk-sec"><h2>第 ${s.from}–${s.to} 天｜${esc(s.t)}</h2><p>${esc(s.goal)}</p><p class="dim" data-o="st.${esc(s.id)}">${stRange(s)}</p>
    <ul class="wk-list">${s.tasks.map(t => ckRow("task", t.id, t.t, "完成證據", "tev", S.route[t.id], `<span class="wk-side">${t.ev ? `<span class="dim">${esc(t.ev)}</span>` : ""}${t.go ? `<a href="#work/${esc(t.go)}">開啟${esc(DATA.tabs.find(x => x.k === t.go)?.t || "工具")}</a>` : ""}${t.u ? `<a href="#${esc(t.u)}">單元 ${+t.u.slice(1)}</a>` : ""}</span>`)).join("")}</ul></section>`).join("")}
  <h2>自檢表</h2>${ROUTE.checklists.map(c => `<section class="wk-sec"><h3>${esc(c.t)}</h3><p class="dim" data-o="ck.${esc(c.id)}">${ckCount(c)}</p><ul class="wk-list">${c.items.map(i => ckRow("check", i.id, i.t, "備註", "cnote", S.checks[i.id], i.hint ? `<span class="dim">${esc(i.hint)}</span>` : "")).join("")}</ul></section>`).join("")}
  <div class="wk-bar">${btn("print", "列印路線與自檢表", "route")}</div>`;

/* ============================== 清單工具頁 ============================== */
const EXTRA = {
  records: `<p>範例是 SYN- 開頭的合成資料（教學示意｜合成資料）。</p><p class="dim">名詞：SS（次臨界擺幅）是元件剛要導通時，閘極電壓要增加多少、電流才變 10 倍。Vth 是臨界電壓。Ion、Ioff 是導通與關閉電流。SMU（源量測單元）是能施加電壓並量電流的儀器。SHA-256 是用來核對檔案有沒有被改過的一串字元。</p>`,
  anomalies: "", deviations: "", inventory: ""
};
const listPage = (k, title) => `<h1>${esc(title)}</h1>${PIINOTE}<p>${esc(LISTS[k].d)}</p>${EXTRA[k]}${listView(k)}`;
V.record = () => listPage("records", "紀錄身分卡與放行檢查");
V.anomaly = () => listPage("anomalies", "異常批證據單");
V.deviation = () => listPage("deviations", "偏離紀錄");
function capOut() {
  const c = S.cap, t = R.triples(N(c.dev), N(c.cyc), N(c.per));
  return t === null ? `<p class="bad-t">三欄都要是不小於 0 的數值。</p>` : `<p>約 <span class="wk-big">${t.toExponential(2)}</span> 條三元組（元件數 × 循環數 × 每循環三元組）。</p><p class="dim">先問：這些資料點需要逐點查詢嗎？不需要的話，圖譜放摘要與檔案連結，逐點波形留在原始檔。</p>`;
}
V.inventory = () => `${listPage("inventory", "資料盤點清冊")}
  <section class="wk-sec"><h2>圖譜容量估算</h2><p>估一估把每個循環都寫進知識圖譜，會有多少條三元組。知識圖譜用「主詞、述詞、受詞」記一件事，一組叫一條。</p>${form("cap", [["dev", "元件數"], ["cyc", "每顆元件的循環數"], ["per", "每循環三元組數"]])}<div class="wk-verdict" data-o="cap" aria-live="polite">${capOut()}</div></section>`;

/* ============================== 首頁與備份 ============================== */
const EXP = KEY + "-exported";
const backupNote = link => {
  if (JSON.stringify(S) === JSON.stringify(BLANK()) && !window.NOTES?.used()) return "";
  let d = ""; try { d = localStorage.getItem(EXP) || ""; } catch (e) { /* 不允許儲存 */ }
  const n = R.isDate(d) ? Math.max(0, R.diffDays(d, today())) : null;
  return `<p>${n === null ? `${tag("warn", "提醒")} 還沒有匯出過備份。` : n > 7 ? `${tag("warn", "提醒")} 上次匯出備份是 ${n} 天前。` : `上次匯出備份：${n ? `${n} 天前` : "今天"}。`}${link ? ` <a href="#work/data">到備份與還原</a>` : ""}</p>`; };
const COUNTS = { record: () => S.lists.records.length, anomaly: () => S.lists.anomalies.length, deviation: () => S.lists.deviations.length, inventory: () => S.lists.inventory.length };
V.home = () => `<h1>工作台</h1>${PIINOTE}<p>把各單元的方法直接用在自己的實驗上。資料只存在這個瀏覽器；計算全用固定的公式和規則，沒有用 AI。</p>
  <div class="desk">${DATA.tabs.filter(x => x.d).map(x => `<a href="#work/${x.k}"><b>${esc(x.t)}</b><span class="dim">${esc(x.d)}</span>${COUNTS[x.k] ? `<span class="dim">已存 ${COUNTS[x.k]()} 筆</span>` : ""}</a>`).join("")}</div>${backupNote(true)}`;
const damaged = k => { try { return localStorage.getItem(k + "-damaged") || ""; } catch (e) { return ""; } };
const dmgHtml = (k, t) => k && damaged(k) ? `<p class="notice" role="note"><b>有一份讀不懂的舊${t}。</b>已另外保留，沒有刪除。${btn("badOut", "下載原始內容", k, "small")} ${btn("badDel", "刪除這份舊資料", k, "small ghost")}</p>` : "";
V.data = () => `<h1>備份與還原</h1><p>工作台內容與單元學習進度都只存在這台裝置的這個瀏覽器。清除瀏覽資料、換裝置或用無痕視窗，都會看不到。有些瀏覽器也會自動清掉太久沒用的網站資料。請定期匯出。</p>${backupNote()}
  <div class="wk-bar">${btn("allOut", "匯出全部資料", "", "primary")}${btn("allIn", "匯入備份檔")}${btn("allDel", "清除工作台資料", "", "ghost")}${btn("allDel2", "連學習進度一起清除", "", "ghost")}</div>${dmgHtml(KEY, "資料")}${dmgHtml(window.NOTES?.key, "學習進度")}
  <ul><li>備份檔包含工作台全部分頁，以及單元的前後測、練習、測驗、心得與背誦卡紀錄。</li><li>檔案是 JSON 文字檔，沒有加密，請放在所屬單位允許的位置。</li><li>匯入會取代目前的內容，開始前會先問一次。</li><li>同一個網域（${esc(location.host)}）下的其他網站也讀得到這些資料。</li><li>系統只會遮掉看起來像身分證號、手機、市話、電子郵件，以及標明「工號／學號」的號碼，並在看到「機密」等字樣時提醒。系統認不出姓名和機台序號，也判斷不了製程參數是不是機密，要自己把關。</li></ul>`;

/* ============================== 列印 ============================== */
const kv = (fs, d) => `<table class="kv"><tbody>${fs.map(f => `<tr><th>${esc(f.t)}</th><td>${esc(optT(f, d[f.k]))}</td></tr>`).join("")}</tbody></table>`;
const box = v => v ? "☑" : "☐";
function printView(p) {
  if (p === "estimate") return `<h1>漏電與穩定時間估算</h1>${kv(estFields.map(([k, t]) => F(k, t)), S.est)}${estOut()}`;
  if (p === "ssdit") return `<h1>SS／缺陷密度換算</h1>${kv(ssdFields.map(([k, t]) => F(k, t)), S.ssd)}${ssdOut()}`;
  if (p === "route") return `<h1>路線與自檢表</h1><p>開始日期：${esc(S.start || "＿＿＿＿")}</p>${ROUTE.stages.map(s => `<h2>第 ${s.from}–${s.to} 天｜${esc(s.t)}</h2><p>${stRange(s)}</p>${s.tasks.map(t => `<p>${box(S.route[t.id]?.done)} ${esc(t.t)}${S.route[t.id]?.ev ? `（證據：${esc(S.route[t.id].ev)}）` : ""}</p>`).join("")}`).join("")}${ROUTE.checklists.map(c => `<h2>${esc(c.t)}</h2>${c.items.map(i => `<p>${box(S.checks[i.id]?.done)} ${esc(i.t)}${S.checks[i.id]?.note ? `（${esc(S.checks[i.id].note)}）` : ""}</p>`).join("")}`).join("")}`;
  const L = LISTS[p]; if (!L) return "";
  return `<h1>${esc(L.name)}</h1>${S.lists[p].map(r => `<section><h2>${esc(headOf(p, r))}</h2>${kv(L.fields, r)}${L.sub ? `<h3>${esc(L.sub.name)}</h3><table class="prv"><thead><tr>${L.sub.fields.map(f => `<th>${esc(f.t)}</th>`).join("")}</tr></thead><tbody>${r[L.sub.k].map(x => `<tr>${L.sub.fields.map(f => `<td>${esc(optT(f, x[f.k]))}</td>`).join("")}</tr>`).join("")}</tbody></table>` : ""}${p === "records" ? checkOut(r) : p === "anomalies" ? anomOut(r) : ""}</section>`).join("")}`;
}
function fillPrint(p) {
  let a = $("#printArea"); if (!a) { a = document.createElement("div"); a.id = "printArea"; document.body.appendChild(a); }
  a.innerHTML = printView(p) + `<p class="pfoot">由個人學習整理網站產生，不是任何學校或公司的官方表單。列印前確認沒有機密、未發表數據或個人資料。</p>`;
}
const PRINTABLE = () => tab === "estimate" || tab === "ssdit" || tab === "route" || (TABLIST[tab] && S.lists[TABLIST[tab]].length);
const TABLIST = { record: "records", anomaly: "anomalies", deviation: "deviations", inventory: "inventory" };
window.addEventListener("beforeprint", () => { if (!root || !$("#wk", root) || $("#printArea")?.childNodes.length) return; if (PRINTABLE()) fillPrint(TABLIST[tab] || tab); });

/* ============================== 匯入 ============================== */
function pickFile(accept, cb) {
  const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.id = "wkFile"; i.hidden = true; $("#wkFile")?.remove(); document.body.appendChild(i);
  i.addEventListener("change", () => { const f = i.files[0]; i.remove(); if (!f) return; if (f.size > 5e6) return say("檔案超過 5 MB，沒有匯入。", true);
    f.arrayBuffer().then(buf => { let t; try { t = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch (e) { return say("檔案不是 UTF-8 編碼，沒有匯入（避免中文變成亂碼）。用 Excel 時請另存成「CSV UTF-8」再匯入。", true); }
      if (!root || !$("#wk", root)) return; if (stale) { stale = false; load(); openCards.clear(); redraw(); } try { cb(t); } catch (e) { say("匯入失敗：" + (e instanceof SyntaxError ? "檔案格式不正確。" : e.message), true); } }); });
  i.click();
}
// 匯入內容逐格檢查個資樣式；看到機密字樣要使用者再確認。回傳 false 代表使用者取消
function scanImport(x) {
  let secret = "";
  const walk = (v, where) => {
    if (typeof v === "string") { if (v.length > 4000) throw new Error(`${where}有一格太長（超過 4000 字），整份沒有匯入。`); const h = R.piiHit(v); if (h) throw new Error(`${where}看起來有${h}，整份沒有匯入。請先移除個人資料。`); secret ||= R.secretHit(v); }
    else if (Array.isArray(v)) v.forEach((y, i) => walk(y, `${where}第 ${i + 1} 筆，`)); else if (obj(v)) Object.values(v).forEach(y => walk(y, where));
  };
  walk(x, "");
  return !secret || confirm(`檔案裡有「${secret}」這類字樣。這個網站不適合放機密資料，確定要匯入嗎？`);
}
const CHK = ["檢查狀態", "規則碼"]; // 匯出時附上，匯入時略過
const csvHead = k => k === "records" ? LISTS[k].fields.map(f => f.k) : LISTS[k].fields.map(f => f.t);
function csvExport(k) {
  const L = LISTS[k], head = [...csvHead(k), ...(L.sub ? [L.sub.name] : []), ...(k === "records" ? CHK : [])];
  return R.toCSV(head, S.lists[k].map(r => [...L.fields.map(f => r[f.k]), ...(L.sub ? [JSON.stringify(r[L.sub.k])] : []), ...(k === "records" ? (c => [R.STATUS_TEXT[c.status], c.codes.join(" ")])(checkOf(r)) : [])]));
}
const BOOL = { true: true, false: false, TRUE: true, FALSE: false, 是: true, 否: false };
const typedFrom = (f, v) => { v = v.trim(); if (v === "") return ""; if (f.type === "bool") return Object.hasOwn(BOOL, v) ? BOOL[v] : v; if (f.type === "num") { const n = R.num(v); return n === null ? v : n; } return v; };
function csvImport(k, text) {
  const L = LISTS[k], raw = R.csvObjects(text, MAXROW, MAXCOL), f = L.fields, has = f.filter(x => raw[0] && (x.t in raw[0] || x.k in raw[0]));
  if (!raw.length) throw new Error("檔案裡沒有資料列。");
  if (has.length < 2) throw new Error(`欄位名稱對不上。第一列要寫欄位名稱「${csvHead(k).slice(0, 4).join("、")}…」，可以先匯出一份當範本。`);
  const rows = raw.map((r, n) => {
    const out = Object.fromEntries(f.map(x => { const v = r[x.k] ?? r[x.t] ?? ""; if (v.length > MAXLEN) throw new Error(`第 ${n + 1} 筆的「${x.t}」超過 ${MAXLEN} 字。整份沒有匯入。`);
      if (k === "records") return [x.k, typedFrom(x, v)];
      if (x.o && v.trim() && !x.o.some(o => o.includes(v.trim()))) throw new Error(`第 ${n + 1} 筆的「${x.t}」看不懂：「${v.slice(0, 20)}」。整份沒有匯入。`);
      if (x.type === "date" && v.trim() && !R.isDate(v.trim())) throw new Error(`第 ${n + 1} 筆的「${x.t}」日期請寫成 2027-03-31。整份沒有匯入。`);
      return [x.k, x.o ? v.trim() : v]; }));
    if (L.sub) { const s = r[L.sub.name] ?? r[L.sub.k] ?? ""; if (s.trim()) { let a; try { a = JSON.parse(s); } catch (e) { throw new Error(`第 ${n + 1} 筆的「${L.sub.name}」格式不正確。整份沒有匯入。`); } out[L.sub.k] = a; } }
    return out;
  });
  if (!scanImport(rows)) return;
  const old = S.lists[k].length, odd = Object.keys(raw[0]).filter(h => h && !CHK.includes(h) && h !== L.sub?.name && !f.some(x => x.t === h || x.k === h));
  const note = odd.length ? `\n\n看不懂、不會匯入的欄位：${odd.slice(0, 10).map(h => h.slice(0, 20)).join("、")}。` : "";
  if ((old || odd.length) && !confirm(`${old ? `匯入會取代目前的 ${old} 筆${L.name}` : `即將匯入 ${rows.length} 筆${L.name}`}，確定嗎？${note}`)) return;
  S.lists[k] = cleanRows(k, rows); openCards.clear(); save(); redraw(); done(`已匯入 ${rows.length} 筆${L.name}。`);
}
const envelope = (kind, x) => JSON.stringify({ app: APP, kind, v: 1, exported: new Date().toISOString(), ...x }, null, 2);
const parseJson = text => JSON.parse(text.replace(/^\uFEFF/, ""));
function readJson(text, kind) { const j = parseJson(text); if (!obj(j) || j.app !== APP || j.kind !== kind) throw new Error(kind === "all" ? "這不是這個網站的備份檔。" : "這不是這個網站匯出的紀錄檔。"); return j; }
const KITSHELL = ["records", "dataset_notice"]; // 工具包範例檔的外殼
function recordsFromJson(text) { // 本站匯出檔、工具包範例檔、紀錄陣列或單一紀錄（欄位名稱和工具包相同）
  const j = parseJson(text);
  const a = obj(j) && ((j.app === APP && j.kind === "records") || ("records" in j && Object.keys(j).every(k => KITSHELL.includes(k)))) ? j.records : Array.isArray(j) ? j : obj(j) && "record_id" in j ? [j] : null;
  if (!Array.isArray(a) || !a.length || !a.every(obj)) throw new Error("檔案裡沒有紀錄。可以匯入本站匯出的 JSON、練習工具包的範例檔、多筆紀錄的陣列 [ … ]，或單一筆紀錄 { … }。");
  a.forEach((r, i) => { const f = LISTS.records.fields.find(f => typeof r[f.k] === "string" && r[f.k].length > MAXLEN); if (f) throw new Error(`第 ${i + 1} 筆的「${f.t}」太長（超過 ${MAXLEN} 字），整份沒有匯入。`); });
  if (a.length > MAXROW) throw new Error(`超過 ${MAXROW} 筆上限。`);
  a.forEach((r, i) => { const k = LISTS.records.fields.map(f => f.k).find(k => r[k] !== null && typeof r[k] === "object"); if (k) throw new Error(`第 ${i + 1} 筆的 ${k} 是清單或物件。每一欄只能放一個值。`); });
  const known = LISTS.records.fields.map(f => f.k), n = a.findIndex(r => !Object.keys(r).some(k => known.includes(k)));
  if (n >= 0) throw new Error(`第 ${n + 1} 筆沒有認得的欄位，整份沒有匯入。`);
  return a;
}

/* ============================== 事件 ============================== */
let root = null, tab = "home", stale = false, drawing = false;
const redraw = sel => { const y = scrollY; W.view(root, tab); scrollTo({ top: y, behavior: "instant" }); if (sel) $(sel, root)?.focus({ preventScroll: true }); };
const setOut = (k, h) => { const e = root && $(`[data-o="${k}"]`, root); if (e && e.innerHTML !== h) e.innerHTML = h; };
function refresh(path) { // 只更新計算結果，不重畫輸入框
  const [a, b, i] = path.split(".");
  if (a === "lists") { const P = `lists.${b}.${i}`, r = S.lists[b][i]; setOut(P + ".h", esc(headOf(b, r))); setOut(P + ".s", cardSum(b, i)); setOut(P + ".c", panelOf(b, r)); }
  if (a === "start") ROUTE.stages.forEach(s => setOut("st." + s.id, stRange(s)));
  if (a === "est") { setOut("est", estOut()); markEst(); }
  if (a === "ssd") setOut("ssd", ssdOut());
  if (a === "cap") setOut("cap", capOut());
}
const fieldOf = path => { const p = path.split("."); if (p[0] !== "lists") return null; const L = LISTS[p[1]]; return p.length === 4 ? L.fields.find(f => f.k === p[3]) : L.sub?.fields.find(f => f.k === p[5]); };
const piiState = new WeakMap(), secretSaid = new WeakSet();
function onInput(e) {
  const el = e.target; if (drawing || !root || !root.contains(el) || !$("#wk", root)) return;
  if (el.id === "wkGo") { if (e.type === "change") location.hash = "#work/" + el.value; return; }
  if (freshen(el)) return; $("#printArea")?.replaceChildren();
  const D = el.dataset, v = el.type === "checkbox" ? el.checked : el.value;
  if (el.matches("select") && v === "__raw") return;
  let keep = v;
  if (typeof v === "string" && el.matches("input[type=text],textarea")) {
    const hit = R.piiHit(v), tr = R.piiTrack(piiState.get(el) || { v: "", r: [] }, v); piiState.set(el, tr);
    if (tr.r.length) { keep = R.piiApply(v, tr.r); el.setAttribute("aria-invalid", "true"); if (hit) say(`看起來像${hit}，存檔時已遮掉這一段。請把畫面上的號碼也刪掉。`, true); } else el.removeAttribute("aria-invalid");
    const sc = R.secretHit(v); if (sc && !secretSaid.has(el)) { secretSaid.add(el); say(`看到「${sc}」字樣。不要在這裡輸入公司機密或未發表數據。`, true); }
    if (!hit && el.maxLength > 0 && v.length >= el.maxLength) say(`這一格最多 ${el.maxLength} 字，已經到上限。`, true);
  }
  if (el.matches("input[type=date]") && v && !R.isDate(v)) keep = "";
  if (D.b) {
    const f = fieldOf(D.b);
    if (D.b.startsWith("lists.records.") && f && isTyped(f) && typeof keep === "string") keep = typedFrom(f, keep);
    if (at(D.b) === keep) return; put(D.b, keep); save(); refresh(D.b);
    if (el.matches("select") && el.querySelector('option[value="__raw"]')) el.querySelector('option[value="__raw"]').remove();
    return;
  }
  if (D.task) { S.route[D.task] = { ev: S.route[D.task]?.ev || "", done: v }; save(); ROUTE.stages.forEach(s => setOut("st." + s.id, stRange(s))); return; }
  if (D.tev) { S.route[D.tev] = { done: !!S.route[D.tev]?.done, ev: keep }; save(); return; }
  if (D.check) { S.checks[D.check] = { note: S.checks[D.check]?.note || "", done: v }; save(); ROUTE.checklists.forEach(c => setOut("ck." + c.id, ckCount(c))); return; }
  if (D.cnote) { S.checks[D.cnote] = { done: !!S.checks[D.cnote]?.done, note: keep }; save(); }
}
document.addEventListener("input", onInput); document.addEventListener("change", onInput);
document.addEventListener("toggle", e => { const k = e.target.dataset?.card; if (k) e.target.open ? openCards.add(k) : openCards.delete(k); }, true);
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-w]"); if (!b || !root || !root.contains(b)) return;
  if (freshen()) return;
  const p = b.dataset.p, i = +b.dataset.i, day = today(), list = S.lists[p];
  const addOne = r => { if (full(list, MAXROW)) return false; list.push(cleanRow(p, r)); openCards.add(`${p}:${list.length - 1}`); save(); redraw(`[data-card="${p}:${list.length - 1}"] summary`); return true; };
  const act = {
    add() { if (addOne({})) $(`#i-lists-${p}-${list.length - 1}-${LISTS[p].fields[0].k}`, root)?.focus({ preventScroll: true }); },
    sampleGood() { if (addOne(DATA.samples.good)) done("已加入正常範例（教學示意｜合成資料）。"); },
    sampleBad() { if (addOne(DATA.samples.faulty)) done("已加入故障範例（教學示意｜合成資料）。"); },
    del() { const a = at(p), k = p.split(".")[1]; if (!confirm(`確定要刪除「${headOf(k, a[i])}」嗎？刪除後無法復原。`)) return; a.splice(i, 1); openCards.clear(); save(); const n = Math.min(i, a.length - 1); redraw(n < 0 ? `[data-w="add"][data-p="${k}"]` : `[data-card="${k}:${n}"] summary`); },
    subAdd() { const a = at(p), k = p.split(".")[1]; if (full(a, MAXSUB)) return; a.push(Object.fromEntries(LISTS[k].sub.fields.map(f => [f.k, f.o ? f.o[0][0] : ""]))); save(); redraw(`#i-${p.replace(/\./g, "-")}-${a.length - 1}-${LISTS[k].sub.fields[0].k}`); },
    subDel() { const a = at(p); if (!confirm("確定要刪除這一條線索嗎？")) return; a.splice(i, 1); save(); redraw(); },
    csvOut() { download(`${LISTS[p].name}_${day}.csv`, csvExport(p), "text/csv"); say("已匯出 CSV。"); },
    csvIn() { pickFile(".csv,text/csv", t => csvImport(p, t)); },
    jsonOut() { download(`${LISTS[p].name}_${day}.json`, envelope("records", { records: list.map(toInput) }), "application/json"); say("已匯出 JSON。"); },
    jsonIn() { pickFile(".json,application/json", t => { const a = recordsFromJson(t); if (!scanImport(a) || full(S.lists[p], MAXROW, a.length)) return; S.lists[p].push(...cleanRows(p, a)); save(); redraw(); const known = LISTS.records.fields.map(f => f.k), lost = [...new Set(a.flatMap(r => Object.keys(r)))].filter(k => !known.includes(k)); done(`已匯入 ${a.length} 筆（加在原有資料後面）。${lost.length ? `身分卡沒有這些欄位，沒有匯入：${lost.slice(0, 5).join("、").slice(0, 120)}${lost.length > 5 ? "…" : ""}。` : ""}`); }); },
    print() { fillPrint(p); window.print(); },
    resetEst() { S.est = { ...EST }; save(); redraw('[data-w="resetEst"]'); },
    resetSsd() { S.ssd = { ...SSD }; save(); redraw('[data-w="resetSsd"]'); },
    badOut() { download(`無法讀取的舊資料_${day}.txt`, damaged(p), "text/plain"); },
    badDel() { if (confirm("確定要刪除這份讀不懂的舊資料嗎？無法復原。")) { localStorage.removeItem(p + "-damaged"); redraw(); done("已刪除。"); } },
    allOut() { download(`半導體自學站備份_${day}.json`, envelope("all", { data: S, notes: window.NOTES ? window.NOTES.get() : null }), "application/json"); try { localStorage.setItem(EXP, day); } catch (err) { /* 只影響提醒 */ } redraw('[data-w="allOut"]'); say("已匯出工作台與學習進度。"); },
    allIn() { pickFile(".json,application/json", t => { const j = readJson(t, "all"); if (j.v !== 1) throw new Error("備份檔的版本不符，沒有還原。"); if (!obj(j.data)) throw new Error("備份檔裡沒有工作台資料。");
      const recs = obj(j.data.lists) && Array.isArray(j.data.lists.records) ? j.data.lists.records : [], odd = recs.findIndex(r => obj(r) && LISTS.records.fields.some(f => r[f.k] !== null && typeof r[f.k] === "object"));
      if (odd >= 0) throw new Error(`第 ${odd + 1} 筆紀錄有欄位是清單或物件，沒有還原。每一欄只能放一個值。`); const n = clean(j.data), notes = obj(j.notes) && window.NOTES ? window.NOTES.clean(j.notes) : null;
      if (!scanImport([n.lists, n.route, n.checks, notes || {}])) return;
      const count = s => Object.keys(LISTS).map(k => `${LISTS[k].name} ${s.lists[k].length} 筆`).join("、"), c = count(n);
      if (!confirm(`備份檔有${c}${notes ? `，以及 ${Object.keys(notes).filter(k => k !== "_last").length} 個單元的學習進度` : "，沒有學習進度"}。匯入會取代目前的內容（${count(S)}），確定嗎？`)) return;
      S = n; openCards.clear(); save(); const ok = notes ? window.NOTES.set(notes) : true; redraw(); if (!ok) return say("工作台已還原，但學習進度存不下來。", true); done("已還原備份。"); }); },
    allDel() { if (confirm("確定要清除工作台的全部資料嗎？另外保留的舊資料也會一起刪除。無法復原，建議先匯出備份。")) wipe(false); },
    allDel2() { if (confirm("確定要清除工作台和全部單元的學習進度嗎？無法復原，建議先匯出備份。")) wipe(true); }
  };
  const wipe = notes => { try { localStorage.removeItem(KEY + "-damaged"); if (notes && window.NOTES) localStorage.removeItem(window.NOTES.key + "-damaged"); } catch (err) { /* 不允許儲存 */ } S = BLANK(); openCards.clear(); save(); if (notes) window.NOTES?.set({}); redraw(); done("已清除。"); };
  if (Object.hasOwn(act, b.dataset.w)) act[b.dataset.w]();
});
// 另一個分頁改了資料：重新讀取；正在輸入時不打斷
const editing = () => { const a = document.activeElement; return !!a && root.contains(a) && a.matches("input,select,textarea"); };
window.addEventListener("storage", e => {
  if (e.key !== KEY && e.key !== null) return;
  if (!root || !$("#wk", root)) return load();
  if (editing()) { stale = true; return say("另一個分頁改了資料。請先點這一頁的空白處，再繼續編輯。", true); }
  load(); openCards.clear(); redraw();
});
// 正在寫的那一格：所在的那一筆沒有被另一個分頁改過，才把剛打的字放回去
const freshen = el => {
  if (!stale) return false; stale = false;
  const b = el?.dataset?.b, up = b?.replace(/\.[^.]+$/, ""), was = up && JSON.stringify(at(up)), v = el?.value;
  load(); const card = up && /^lists\.(\w+)\.(\d+)/.exec(up), same = !!was && was === JSON.stringify(at(up));
  openCards.clear(); if (card && same) openCards.add(`${card[1]}:${card[2]}`);
  if (!root || !$("#wk", root)) return false; redraw();
  const now = same ? document.getElementById(el.id) : null;
  if (!now) { say("已載入另一個分頁的最新內容，剛才這一步沒有存下來，請再做一次。", true); return true; }
  now.value = v; now.focus({ preventScroll: true }); say("已載入另一個分頁的最新內容，你正在填的這一格有保留。"); onInput({ target: now, type: "input" }); return true;
};
document.addEventListener("focusout", () => setTimeout(() => { if (stale && root && !editing()) freshen(); }, 0));
window.addEventListener("hashchange", () => $("#printArea")?.replaceChildren());

const W = window.WORK = {
  view(app, t) {
    if (stale) { stale = false; load(); } $("#printArea")?.replaceChildren();
    root = app; tab = Object.hasOwn(V, t) ? t : "home";
    drawing = true; try { app.innerHTML = `<div id="wk"><nav class="wk-tabs" aria-label="工作台分頁">${DATA.tabs.map(x => `<a href="#work/${x.k}" class="${x.k === tab ? "on" : ""}" ${x.k === tab ? 'aria-current="page"' : ""}>${esc(x.t)}</a>`).join("")}</nav>
      <div class="wk-go"><label for="wkGo">工作台分頁</label><select id="wkGo">${DATA.tabs.map(x => `<option value="${x.k}" ${x.k === tab ? "selected" : ""}>${esc(x.t)}</option>`).join("")}</select></div>
      <div class="wk-body">${V[tab]()}</div><div id="wkSay" class="wk-say" role="status" aria-live="polite"></div></div>`; markEst(); } finally { drawing = false; }
    if (!saveOk) say("這台裝置的瀏覽器不允許儲存，請先匯出備份。", true);
  }
};
})();
