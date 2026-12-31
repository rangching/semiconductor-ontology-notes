// ============================================================
//  固定規則與公式：首頁、工作台與 Node 測試共用。沒有 AI 參與計算，沒有對外連線。
//  任何結果都只代表「依這些規則沒有發現／發現違反」，不代表可以操作或安全。
// ============================================================
(function (root) {
"use strict";

/* ---------- CSV（含公式注入防護） ---------- */
function parseCSV(text) {
  const s = String(text).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const rows = []; let row = [], cell = "", q = false, quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"' && cell === "" && !quoted) { q = true; quoted = true; }
    else if (c === ",") { row.push(cell); cell = ""; quoted = false; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; quoted = false; }
    else cell += c;
  }
  if (q) throw new Error("CSV 的引號沒有成對");
  if (cell !== "" || row.length || quoted) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.length > 1 || r[0] !== "");
}
// 試算表會把 = + - @ 開頭的文字當公式執行（前面有空白或零寬字元也算）；匯出時補一個單引號，匯入時拿掉
const NUMERIC = /^-(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
const risky = v => { const t = v.replace(/^[\s\u200B-\u200D\u2060]+/, ""); return /^[\t\r\n]/.test(v) || /^[=+@＝＋－＠]/.test(t) || (/^-/.test(t) && !NUMERIC.test(t)) || (v[0] === "'" && risky(v.slice(1))); };
const guard = v => risky(v) ? "'" + v : v;
const unguard = v => v[0] === "'" && risky(v.slice(1)) ? v.slice(1) : v;
function toCSV(header, rows) {
  const enc = v => { v = guard(String(v ?? "")); return /[",;\t\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return "\uFEFF" + [header, ...rows].map(r => r.map(enc).join(",")).join("\r\n") + "\r\n";
}
function csvObjects(text, maxRow = Infinity, maxCol = Infinity) { // 先查列數與欄數再展開，避免小檔案吃掉大量記憶體
  const [head, ...body] = parseCSV(text);
  if (!head) return [];
  if (body.length > maxRow) throw new Error(`超過 ${maxRow} 筆上限。`);
  if (head.length > maxCol) throw new Error(`超過 ${maxCol} 欄上限。`);
  return body.map(r => Object.fromEntries(head.map((h, i) => [h.trim(), unguard(r[i] ?? "")])));
}

/* ---------- 數字（接受科學記號；看不懂就回傳 null，不猜） ---------- */
const num = v => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const s = String(v ?? "").normalize("NFKC").replace(/[,\s]/g, "").replace(/−/g, "-");
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)) return null;
  const n = Number(s); return Number.isFinite(n) ? n : null;
};

/* ---------- 日期：一律用年月日計算，不受裝置時區影響 ---------- */
const isDate = v => { const m = /^(2\d{3})-(\d{2})-(\d{2})$/.exec(v || ""); return !!m && +m[2] >= 1 && +m[2] <= 12 && new Date(Date.UTC(+m[1], m[2] - 1, +m[3])).getUTCDate() === +m[3]; };
const utc = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const addDays = (s, n) => new Date(utc(s) + n * 864e5).toISOString().slice(0, 10);
const diffDays = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const dayDate = (start, n) => isDate(start) ? addDays(start, n - 1) : ""; // 開始日算第 1 天

/* ---------- 物理常數（SI 2019 精確值；ε0 為 CODATA） ---------- */
const K_B = 1.380649e-23, Q_E = 1.602176634e-19, EPS0 = 8.8541878128e-12;
const ssMin = T => 1000 * Math.LN10 * K_B * T / Q_E; // mV/dec

/* ---------- 放行檢查（規格見 kit 的放行規則；Python 與 JavaScript 結果要一致） ---------- */
const PARAMS = ["SS", "Vth", "mobility", "Ion", "Ioff", "resistance_window"];
const MECHS = ["thermionic", "tunneling", "negative_capacitance"];
const SOURCES = ["measured", "simulated", "synthetic"];
const DEVICES = ["IGZOTFTDevice", "HfO2RRAMDevice"]; // 選填；有填就要在清單內
const UNITS = { SS: ["mV/dec", "V/dec"], Vth: ["V", "mV"], mobility: ["cm2/Vs"], Ion: ["A", "uA", "nA", "pA", "fA", "A/um"], Ioff: ["A", "uA", "nA", "pA", "fA", "A/um"] };
const BASE_REQ = ["record_id", "batch_id", "device_id", "instrument_id", "probe_id", "probe_registry_id", "probe_touchdowns", "probe_max_touchdowns", "dark_box_closed", "temperature_K", "parameter", "value", "unit", "mechanism", "source_class", "claimed_as_measured"];
const RW_REQ = ["hrs_ohm", "lrs_ohm", "hrs_read_V", "lrs_read_V"];
const NUM_FIELDS = ["temperature_K", "value", "hrs_ohm", "lrs_ohm", "hrs_read_V", "lrs_read_V"];
const BOOL_FIELDS = ["dark_box_closed", "claimed_as_measured"];
const COUNT_FIELDS = ["probe_touchdowns", "probe_max_touchdowns"];
const TRACE = ["raw_uri", "sha256", "calibration_date"];
const LABEL = {
  record_id: "紀錄編號", batch_id: "批號", device_id: "元件編號", instrument_id: "儀器編號", probe_id: "探針編號（量測時寫下）", probe_registry_id: "探針編號（登記表）",
  probe_touchdowns: "落針次數", probe_max_touchdowns: "落針上限", dark_box_closed: "黑箱門關閉", temperature_K: "量測溫度（K）", parameter: "參數", value: "數值", unit: "單位",
  mechanism: "導通機制", source_class: "資料來源類別", claimed_as_measured: "當成實測值回報", hrs_ohm: "高阻態電阻（Ω）", lrs_ohm: "低阻態電阻（Ω）",
  hrs_read_V: "高阻態讀取電壓（V）", lrs_read_V: "低阻態讀取電壓（V）", raw_uri: "原始檔位置", record: "整筆紀錄", sha256: "原始檔 SHA-256", calibration_date: "校正日期",
  device_type: "元件類型", delta_vth_V: "臨界電壓漂移 ΔVth（V）"
};
const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);
// 只由這些字元組成的字串視為空白；樣式和 Python 版（kit 的 release_rules.py）一致
const BLANK = /^[\s\x00-\x1f\x7f-\x9f\xad\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]*$/;
const blank = v => v === undefined || v === null || (typeof v === "string" && BLANK.test(v));
const finite = v => typeof v === "number" && Number.isFinite(v);
const ID_FIELDS = ["record_id", "batch_id", "device_id", "instrument_id", "probe_id", "probe_registry_id"];
const ALL_FIELDS = [...ID_FIELDS, ...COUNT_FIELDS, "dark_box_closed", "temperature_K", "parameter", "value", "unit", "mechanism", "source_class", "claimed_as_measured", ...RW_REQ, ...TRACE, "device_type"];
const ENUMS = { parameter: PARAMS, mechanism: MECHS, source_class: SOURCES, device_type: DEVICES };
const LOW_TEMP_CHECK_K = 200; // 低於這個溫度就提醒確認單位
const REL_TOL = 1e-9; // 只用來吸收浮點數誤差（例如 V/dec 換算成 mV/dec）
const show = v => { const t = JSON.stringify(v) ?? String(v); return t.length > 40 ? t.slice(0, 40) + "…" : t; };

function checkRecord(input, opts = {}) {
  const windowMin = finite(opts.windowMin) && opts.windowMin > 1 ? opts.windowMin : 10;
  const issues = [], add = (code, field, msg) => issues.push({ code, field, msg });
  const done = () => {
    const codes = issues.map(i => i.code).sort();
    return { status: codes.some(c => c.startsWith("V-")) ? "blocked" : codes.length ? "warning" : "clear", codes, issues };
  };
  if (!isObj(input)) { add("V-TYPE", "record", "紀錄必須是一個 JSON 物件（大括號），不能是陣列、文字或空值。"); return done(); }
  const raw = k => Object.hasOwn(input, k) ? input[k] : undefined;
  const p0 = raw("parameter");
  const required = [...ID_FIELDS, ...COUNT_FIELDS, "dark_box_closed", "temperature_K", "parameter", "source_class", "claimed_as_measured",
    ...(p0 === "resistance_window" ? RW_REQ : ["value", "unit"]), ...(p0 === "SS" ? ["mechanism"] : [])];
  const good = {}; // 型別正確、可以拿去算其他規則的欄位
  for (const k of ALL_FIELDS) {
    const v = raw(k);
    if (blank(v)) {
      if (required.includes(k)) add("V-MISSING", k, `缺少「${LABEL[k]}」（${k}）。`);
      else if (TRACE.includes(k)) add("W-TRACE", k, `缺少「${LABEL[k]}」（${k}），之後不容易追回原始資料。`);
      continue;
    }
    if (ID_FIELDS.includes(k) || k === "raw_uri" || k === "calibration_date") { if (typeof v === "string") good[k] = v; else add("V-TYPE", k, `「${LABEL[k]}」必須是文字，收到的是 ${show(v)}。`); }
    else if (BOOL_FIELDS.includes(k)) { if (typeof v === "boolean") good[k] = v; else add("V-TYPE", k, `「${LABEL[k]}」只接受 true 或 false（不加引號，也不能用 0／1），收到的是 ${show(v)}。`); }
    else if (NUM_FIELDS.includes(k)) { if (finite(v)) good[k] = v; else add("V-TYPE", k, `「${LABEL[k]}」必須是有限數值，收到的是 ${show(v)}。`); }
    else if (COUNT_FIELDS.includes(k)) {
      const low = k === "probe_touchdowns" ? 0 : 1;
      if (Number.isInteger(v) && v >= low) good[k] = v; else add("V-TYPE", k, `「${LABEL[k]}」必須是${low ? "正" : "非負"}整數，收到的是 ${show(v)}。`);
    } else if (Object.hasOwn(ENUMS, k)) {
      if (typeof v === "string" && ENUMS[k].includes(v)) good[k] = v;
      else { const hit = typeof v === "string" && ENUMS[k].find(a => a.toLowerCase() === v.trim().toLowerCase()); add("V-ENUM", k, `「${LABEL[k]}」的值 ${show(v)} 不在清單內${hit ? `，正確寫法是 ${hit}（不會自動改）` : `（可用：${ENUMS[k].join("、")}）`}。`); }
    } else good[k] = v; // unit 與 sha256 在下面檢查
  }
  const param = good.parameter, unit = good.unit;
  const unitOk = !!param && Object.hasOwn(UNITS, param) && typeof unit === "string" && UNITS[param].includes(unit);
  if (param && Object.hasOwn(UNITS, param) && Object.hasOwn(good, "unit") && !unitOk) add("V-UNIT", "unit", `${param} 的單位只接受 ${UNITS[param].join("、")}，收到的是 ${show(unit)}。`);
  if (good.probe_id !== undefined && good.probe_registry_id !== undefined && good.probe_id !== good.probe_registry_id) add("V-PROBE-ID", "probe_id", "量測時寫下的探針編號和登記表查到的不同。");
  const td = good.probe_touchdowns, mx = good.probe_max_touchdowns;
  if (td !== undefined && mx !== undefined) {
    if (td >= mx) add("V-PROBE-LIFE", "probe_touchdowns", `落針次數 ${td} 已達或超過上限 ${mx}。`);
    else if (5 * td > 4 * mx) add("W-PROBE-LIFE", "probe_touchdowns", `落針次數 ${td} 超過上限 ${mx} 的 80%，建議排定更換。`);
  }
  if (good.dark_box_closed === false) add("V-DARKBOX", "dark_box_closed", "量測時黑箱門沒有關閉。");
  const T = good.temperature_K, val = good.value;
  if (T !== undefined && T <= 0) add("V-TEMP", "temperature_K", "溫度（K）必須大於 0。");
  else if (T !== undefined && T < LOW_TEMP_CHECK_K) add("W-TEMP-CHECK", "temperature_K", `溫度只有 ${T} K，請確認是否把攝氏當成克耳文；若確為低溫量測，請附溫度計讀值。`);
  if ((param === "SS" || param === "mobility") && val !== undefined && val <= 0) add("V-VALUE", "value", `${param} 必須大於 0。`);
  if (param === "resistance_window") for (const k of ["hrs_ohm", "lrs_ohm"]) if (good[k] !== undefined && good[k] <= 0) add("V-VALUE", k, `「${LABEL[k]}」必須大於 0。`);
  if (param === "resistance_window") for (const k of ["hrs_read_V", "lrs_read_V"]) if (good[k] === 0) add("V-VALUE", k, `「${LABEL[k]}」不能是 0：0 V 讀不出電阻。`);
  if (param === "SS" && good.mechanism && unitOk && val > 0 && T > 0) {
    const mv = unit === "V/dec" ? val * 1000 : val, lim = ssMin(T);
    if (mv < lim * (1 - REL_TOL)) {
      if (good.mechanism === "thermionic") add("V-SS-LIMIT", "value", `熱離子元件的 SS ${fmtSig(mv)} mV/dec 低於 ${T} K 的下限 ${lim.toFixed(2)} mV/dec。請查單位、閘極漏電與掃描遲滯。`);
      else add("W-SS-STEEP", "value", `SS ${fmtSig(mv)} mV/dec 低於熱離子下限 ${lim.toFixed(2)} mV/dec。穿隧或負電容元件並非不可能，但要附正反掃遲滯、閘極漏電與可重複性的證據。`);
    }
  }
  if (param === "resistance_window") {
    const h = good.hrs_ohm, l = good.lrs_ohm, hv = good.hrs_read_V, lv = good.lrs_read_V;
    if (h > 0 && l > 0 && h / l <= windowMin * (1 + REL_TOL)) add("V-WINDOW", "hrs_ohm", `高低阻比 ${fmtSig(h / l)} 沒有大於 ${windowMin}（教學門檻）。`);
    if (hv !== undefined && lv !== undefined && hv !== lv) add("V-READ-V", "hrs_read_V", "高阻態與低阻態的讀取電壓不同，比值不能直接比較。");
  }
  if ((good.source_class === "simulated" || good.source_class === "synthetic") && good.claimed_as_measured === true) add("V-SOURCE", "claimed_as_measured", `來源是 ${good.source_class}，不可當成實測值回報。`);
  if (Object.hasOwn(good, "sha256") && !(typeof good.sha256 === "string" && /^[0-9a-fA-F]{64}$/.test(good.sha256))) add("V-HASH", "sha256", "SHA-256 必須是 64 個十六進位字元。");
  return done();
}
const STATUS_TEXT = { blocked: "隔離：有規則違反", warning: "待人工覆核", clear: "未發現規則違反" };
const DISCLAIMER = "只代表上面這些規則沒有擋下，不代表量測結果正確；仍以所屬單位環安規定與負責人核可為準。";

/* ---------- 漂移查詢：只列「待查線索」，不下原因（判定和 kit 的 drift.py 相同） ---------- */
function driftLeads(records, limit = 0.5) {
  const row = (r, delta, lead) => ({ record_id: r.record_id ?? null, batch_id: r.batch_id ?? null, device_id: r.device_id ?? null, delta_vth_V: delta, "待查線索": lead });
  if (!Array.isArray(records) || !records.length) return [row({}, null, "沒有任何紀錄，無法判斷")];
  const out = [];
  for (const r of records) {
    if (!isObj(r)) { out.push(row({}, null, "這筆紀錄不是 JSON 物件，無法判斷")); continue; }
    const d = r.delta_vth_V;
    if (d === undefined || d === null) { if (!PARAMS.filter(p => p !== "Vth").includes(r.parameter)) out.push(row(r, null, "缺 delta_vth_V，無法判斷")); continue; }
    if (typeof d === "number" && !Number.isNaN(d)) { if (Math.abs(d) > limit) out.push(row(r, d, `漂移量超過 ${limit} V`)); }
    else out.push(row(r, d, "delta_vth_V 不是有效數值，無法判斷"));
  }
  return out;
}

/* ---------- 估算公式（單位都是 SI：V、Ω、F、s、Hz） ---------- */
const iCoax = (V, Riso) => V / Riso;
const iGuard = (dVos, Riso) => Math.abs(dVos) / Riso;
const iDisp = (Cc, dVdt) => Cc * Math.abs(dVdt);
const residual = (t, rc) => Math.exp(-t / rc);
const settleTime = (rc, target) => -rc * Math.log(target);
const mainsResidual = (f, T) => { const x = Math.PI * f * T; return x === 0 ? 1 : Math.abs(Math.sin(x) / x); };

/* ---------- SS → 等效缺陷密度（cm 制） ---------- */
const coxPerCm2 = (epsR, toxNm) => EPS0 * epsR / (toxNm * 1e-9) / 1e4; // F/cm²
function ssDefect({ ss, T, epsR, toxNm, tchNm, fit }) {
  const bad = x => !finite(x);
  if ([ss, T, epsR, toxNm, tchNm, fit].some(bad)) return { ok: false, msg: "每一欄都要是數值。" };
  if (!(T > 0 && epsR > 0 && toxNm > 0 && tchNm > 0 && ss > 0)) return { ok: false, msg: "SS、溫度、介電常數與厚度都必須大於 0。" };
  if (!(fit >= 0 && fit <= 1)) return { ok: false, msg: "介面占比 fit 要在 0 到 1 之間。" };
  const lim = ssMin(T);
  if (ss < lim * (1 - 1e-9)) return { ok: false, lim, msg: `SS 低於 ${T} K 的熱離子下限 ${lim.toFixed(2)} mV/dec，這個公式不適用，不給負值。請先檢查量測與導通機制。` };
  const cox = coxPerCm2(epsR, toxNm), deq = Math.max(0, cox / Q_E * (ss / lim - 1));
  return { ok: true, lim, cox, deq, dit: fit * deq, nbulk: (1 - fit) * deq / (tchNm * 1e-7) };
}

/* ---------- 圖譜容量：元件數 × 循環數 × 每循環三元組 ---------- */
const triples = (dev, cyc, per) => [dev, cyc, per].every(x => finite(x) && x >= 0) ? dev * cyc * per : null;

/* ---------- 顯示 ---------- */
function fmtSig(x, d = 4) {
  if (!finite(x)) return "—";
  if (x === 0) return "0";
  const a = Math.abs(x);
  return a >= 1e5 || a < 1e-3 ? x.toExponential(2) : String(Number(x.toPrecision(d)));
}
const SI = [[1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"], [1e-15, "f"], [1e-18, "a"]];
function fmtA(i) { // 電流
  if (!finite(i)) return "—";
  if (i === 0) return "0 A";
  const [s, p] = SI.find(([v]) => Math.abs(i) >= v * 0.9995) || SI[SI.length - 1];
  return `${Number((i / s).toPrecision(3))} ${p}A`;
}

/* ---------- 個資與敏感字樣：只擋得到明顯樣式，不能代替人工判斷 ----------
   每組樣式第 1 個括號是前一個字元或標籤（不屬於要遮的部分）。 */
const PII = [
  ["身分證或居留證號", /(^|[^A-Za-z0-9])[A-Za-z][ -]?[1289](?:\d{8}|\d{2}[ -]\d{3}[ -]\d{3})(?!\d)/g],
  ["手機號碼", /(^|[^\d.A-Za-z-])(?:\+?886[ -]?|0)9\d{2}[ .-]?(?:\d{3}[ .-]?\d{3}|\d{2}[ .-]?\d{4})(?!\d)/g],
  ["市話號碼", /(^|[^\d.A-Za-z-])(?:\(0[2-8]\)[ ]?|0[2-8][ -])\d{3,4}[ -]?\d{4}(?![\d.])/g],
  ["工號或學號", /((?:工號|員工編號|員編|學號)\s*(?:為|是|[:：#])?\s*)[A-Za-z]{0,3}\d{4,}[\w-]*/g],
  ["電子郵件", /()[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}/g]
];
const SECRET = /機密|密件|營業秘密|confidential|internal use only|(?<![A-Za-z])NDA(?![A-Za-z])/i; // 只提醒，不遮蔽
const half = t => String(t ?? "").replace(/[\uFF0B\uFF0D\uFF0E\uFF10-\uFF19\uFF20-\uFF3A\uFF41-\uFF5A]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
const scrub = t => half(t).replace(/(?<![0-9a-fA-F])[0-9a-fA-F]{64}(?![0-9a-fA-F])/g, m => "_".repeat(m.length)); // SHA-256 不當成號碼
const piiHit = text => { const s = scrub(text); return (PII.find(p => s.search(p[1]) >= 0) || [""])[0]; };
const secretHit = text => { const m = SECRET.exec(half(text)); return m ? m[0] : ""; };
const piiRanges = text => { const s = scrub(text); return PII.flatMap(p => [...s.matchAll(p[1])].map(m => { const a = m.index + m[1].length, b = m.index + m[0].length; return { a, b, n: b - a }; })); };
const piiApply = (text, rs) => { let out = "", at = 0; for (const r of [...rs].sort((x, y) => x.a - y.a)) { if (r.b <= at) continue; out += text.slice(at, Math.max(at, r.a)) + (r.a >= at ? "［已遮蔽］" : ""); at = r.b; } return out + text.slice(at); };
const piiMask = text => piiApply(String(text ?? ""), piiRanges(text));
// 逐鍵編輯：記住命中的那一段，刪到一半也繼續遮
function piiTrack(prev, v) {
  const o = prev.v, hits = piiRanges(v); let p = 0, s = 0;
  while (p < o.length && p < v.length && o[p] === v[p]) p++;
  while (s < o.length - p && s < v.length - p && o[o.length - 1 - s] === v[v.length - 1 - s]) s++;
  const oe = o.length - s, ne = v.length - s, d = v.length - o.length;
  const old = prev.r.filter(({ a, b }) => !(p <= a && oe >= b)).map(({ a, b, n }) => ({
    a: a <= p ? a : a >= oe ? a + d : p,
    b: b === p && oe === p && /^\d/.test(half(v.slice(p, ne))) ? ne : b <= p ? b : b >= oe ? b + d : p, n
  })).filter(x => x.a < x.b && x.b - x.a <= x.n && half(v.slice(x.a, x.b)).replace(/[^A-Za-z0-9]/g, "").length > 4 && !hits.some(h => h.a < x.b && x.a < h.b));
  return { v, r: [...hits, ...old] };
}

/* ---------- 首頁互動：同一筆偏移散在三份紀錄（教學示意｜合成資料） ---------- */
const HERO = {
  symptom: "Vth 偏移 +0.96 V",
  records: [
    { id: "meas", src: "量測檔", key: "元件編號", node: "元件 TFT-F1", lines: ["元件 TFT-F1", "Vth 偏移 +0.96 V"] },
    { id: "probe", src: "探針登記表", key: "探針編號", node: "探針 TIP-03", lines: ["探針 TIP-03", "落針 1080／1000"] },
    { id: "box", src: "黑箱紀錄", key: "量測時間", node: "黑箱 SYN-BOX2", lines: ["黑箱 SYN-BOX2", "同一時段門沒關好"] }
  ]
};
function heroSay(on) {
  const miss = HERO.records.filter(r => !on.includes(r.id)), n = HERO.records.length - miss.length;
  if (!n) return "三份紀錄各寫各的。只看量測檔，看不出探針和黑箱當時的狀態。";
  if (miss.length) return `已接上 ${n} 份。還缺${miss.map(r => `${r.src}（用${r.key}對）`).join("、")}。`;
  return "三份紀錄接回同一筆量測了。探針超限、黑箱沒關是兩條待查線索，哪一條造成偏移，現在還不能下結論。要一次只改一個變因，加上參考元件重測；就算恢復正常，也不能單獨當證明。";
}

const api = { parseCSV, toCSV, csvObjects, guard, unguard, num, isDate, addDays, diffDays, dayDate,
  K_B, Q_E, EPS0, ssMin, PARAMS, MECHS, SOURCES, UNITS, LABEL, BASE_REQ, RW_REQ, NUM_FIELDS, BOOL_FIELDS, COUNT_FIELDS, TRACE, checkRecord, STATUS_TEXT, DISCLAIMER, driftLeads,
  iCoax, iGuard, iDisp, residual, settleTime, mainsResidual, coxPerCm2, ssDefect, triples, fmtSig, fmtA,
  piiHit, secretHit, piiMask, piiRanges, piiApply, piiTrack, HERO, heroSay };
root.RULES = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
