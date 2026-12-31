// 工作台的表單定義與分頁。計算在 rules.js，畫面在 work.js。
(function () {
"use strict";
const opt = (...a) => a.map(x => Array.isArray(x) ? x : [x, x]);
const F = (k, t, o = {}) => ({ k, t, ...o });
const R = window.RULES;
const L = R.LABEL;
const YN = opt(["", "請選擇"], ["true", "是（true）"], ["false", "否（false）"]);
const rec = (k, o) => F(k, L[k], o);

const records = {
  name: "紀錄身分卡", add: "新增一張卡", head: "record_id", sum: ["parameter", "batch_id"],
  d: "一筆量測一張卡。放行檢查照固定規則列出欄位缺漏、型別不對（例如數字欄填了文字）和規則違反，有問題的卡標成「隔離」或「待人工覆核」。卡片可存多張、匯出、列印。",
  fields: [
    rec("record_id", { ph: "例：SYN-R0001" }), rec("batch_id", { ph: "例：SYN-LOT-A" }), rec("device_id", { ph: "例：SYN-D07" }), rec("instrument_id", { ph: "例：SYN-SMU-1" }),
    rec("probe_id", { ph: "例：SYN-P12" }), rec("probe_registry_id", { ph: "登記表查到的編號" }),
    rec("probe_touchdowns", { type: "num" }), rec("probe_max_touchdowns", { type: "num", ph: "上限以探針規格書為準" }),
    rec("dark_box_closed", { type: "bool", o: YN }), rec("temperature_K", { type: "num", ph: "用 K，不是 °C；室溫約 300" }),
    rec("parameter", { o: opt(["", "請選擇"], ...R.PARAMS) }), rec("value", { type: "num", ph: "數字，可寫 1.2e-12" }),
    rec("unit", { ph: "SS 用 mV/dec；Vth 用 V" }), rec("mechanism", { o: opt(["", "請選擇（SS 必填）"], ["thermionic", "thermionic（熱離子）"], ["tunneling", "tunneling（穿隧）"], ["negative_capacitance", "negative_capacitance（負電容）"]) }),
    rec("source_class", { o: opt(["", "請選擇"], ["measured", "measured（實測）"], ["simulated", "simulated（模擬）"], ["synthetic", "synthetic（合成）"]) }),
    rec("claimed_as_measured", { type: "bool", o: YN }),
    rec("hrs_ohm", { type: "num", ph: "resistance_window 才要填" }), rec("lrs_ohm", { type: "num" }), rec("hrs_read_V", { type: "num", ph: "兩個阻態用同一電壓" }), rec("lrs_read_V", { type: "num" }),
    rec("raw_uri", { w: 2, ph: "檔案位置或連結" }), rec("sha256", { w: 2, ph: "檔案的 64 位十六進位碼" }), rec("calibration_date", { ph: "例：2027-01-05" }),
    rec("device_type", { o: opt(["", "選填"], ["IGZOTFTDevice", "IGZOTFTDevice（IGZO 薄膜電晶體）"], ["HfO2RRAMDevice", "HfO2RRAMDevice（氧化鉿電阻式記憶體）"]) }),
    rec("delta_vth_V", { type: "num", ph: "選填，保留正負號；放行檢查不看這欄" })
  ]
};

const good = {
  record_id: "SYN-R0001", batch_id: "SYN-LOT-A", device_id: "SYN-D07", instrument_id: "SYN-SMU-1", probe_id: "SYN-P12", probe_registry_id: "SYN-P12",
  probe_touchdowns: 320, probe_max_touchdowns: 1000, dark_box_closed: true, temperature_K: 300, parameter: "SS", value: 128.4, unit: "mV/dec",
  mechanism: "thermionic", source_class: "synthetic", claimed_as_measured: false,
  raw_uri: "SYN-raw/SYN-R0001.csv", sha256: "0123456789abcdef".repeat(4), calibration_date: "2027-01-05"
};
const faulty = {
  record_id: "SYN-R0002", batch_id: "SYN-LOT-A", device_id: "SYN-D08", instrument_id: "SYN-SMU-1", probe_id: "SYN-P12", probe_registry_id: "SYN-P21",
  probe_touchdowns: 1003, probe_max_touchdowns: 1000, dark_box_closed: false, temperature_K: 300, parameter: "SS", value: 45, unit: "mV/dec",
  mechanism: "thermionic", source_class: "simulated", claimed_as_measured: true, sha256: "abc123"
};

const LEAD = [
  F("what", "線索內容", { w: 2 }), F("src", "來源", { ph: "哪一份紀錄、誰的觀察（寫角色）" }), F("time", "時間", { ph: "2027-01-05 14:05" }),
  F("side", "支持或反對", { o: opt(["unknown", "還不清楚"], ["for", "支持某個猜想"], ["against", "反對某個猜想"]) }), F("next", "下一步", { w: 2 })
];
const anomalies = {
  name: "異常批證據單", add: "新增一張證據單", head: "batch_id", sum: ["device_id", "state"],
  d: "把現象、已量到的事實、待查線索和排除項目分開寫。這張單沒有「根因」欄：相關不等於因果。",
  fields: [
    F("batch_id", "批號"), F("device_id", "元件"), F("symptom", "現象", { area: 1, w: 2, ph: "看到什麼，含數值與單位" }),
    F("facts", "已量到的事實", { area: 1, w: 2, ph: "只寫量到的，不寫解讀" }), F("excluded", "排除項目", { area: 1, w: 2, ph: "排除了什麼、用什麼方法排除" }),
    F("state", "結論狀態", { o: opt(["none", "尚無結論"], ["support", "有支持證據"], ["reproduced", "已重現"]) })
  ],
  sub: { k: "leads", name: "待查線索", add: "新增線索", fields: LEAD },
  check: r => {
    const w = [];
    const forN = (r.leads || []).filter(x => x.side === "for").length;
    if (r.state === "support" && !forN) w.push("結論狀態是「有支持證據」，但沒有任何一條支持的線索。");
    if (r.state === "reproduced" && !String(r.facts || "").trim()) w.push("結論狀態是「已重現」，但「已量到的事實」是空的。請寫重現的條件與數值。");
    return w;
  },
  foot: "相關不等於因果：同時發生只是待查線索。要說某個因素造成現象，要一次只改一個變因、加控制元件，看能不能重現。重測恢復不能單獨當證明，偏壓或照光造成的偏移可能自己回復。"
};
const deviations = {
  name: "偏離紀錄", add: "新增一筆偏離", head: "plan", sum: ["timing"],
  d: "原定做法和實際做法不同時寫下來，事後看得出哪些決定是事前做的。",
  fields: [
    F("date", "日期", { type: "date" }), F("plan", "原定計畫", { area: 1, w: 2 }), F("actual", "實際做法", { area: 1, w: 2 }), F("why", "為什麼", { area: 1, w: 2 }),
    F("impact", "影響評估", { area: 1, w: 2, ph: "哪些結果受影響、怎麼處理" }), F("approver", "核可人角色（不填姓名）", { ph: "例：指導老師、實驗室安全負責人" }),
    F("timing", "是否事前決定", { o: opt(["", "未填"], ["before", "事前決定"], ["after", "事後追認"]) })
  ]
};
const inventory = {
  name: "資料盤點清冊", add: "新增一項資料", head: "name", sum: ["place", "store"],
  d: "列出實驗室手上有哪些資料、誰負責、能不能追回原始檔。",
  fields: [
    F("name", "資料名稱"), F("place", "位置類型", { o: opt(["", "請選擇"], "機台電腦", "個人電腦", "實驗室伺服器", "雲端", "紙本", "其他") }),
    F("format", "格式", { ph: "CSV、TXT、影像…" }), F("unit", "單位", { ph: "例：A、V、nm" }), F("role", "負責角色", { ph: "不填姓名" }), F("freq", "產生頻率", { ph: "例：每批一次" }),
    F("trace", "能否追到原始檔", { o: opt(["", "請選擇"], ["yes", "能"], ["no", "不能"], ["unsure", "不確定"]) }),
    F("store", "放圖譜或留檔案＋連結", { o: opt(["", "尚未決定"], ["graph", "放知識圖譜"], ["file", "留檔案＋連結"]) })
  ]
};

window.WORK_DATA = {
  lists: { records, anomalies, deviations, inventory },
  samples: { good, faulty },
  tabs: [
    { k: "home", t: "工作台首頁" },
    { k: "record", t: "紀錄身分卡", d: "一張卡記下一筆量測，即時列出缺漏、型別與規則違反。" },
    { k: "estimate", t: "漏電與穩定時間", d: "估算漏電、位移電流、穩定要等多久（RC＝電阻×電容）與市電干擾，和目標電流比較。" },
    { k: "ssdit", t: "SS／缺陷密度", d: "把次臨界擺幅（SS）換成缺陷密度的等效上限。" },
    { k: "route", t: "30／90／180 天路線", d: "任務、完成證據與四份自檢表。" },
    { k: "anomaly", t: "異常批證據單", d: "現象、事實、待查線索分開寫。" },
    { k: "deviation", t: "偏離紀錄", d: "原定與實際不同時，留下為什麼。" },
    { k: "inventory", t: "資料盤點清冊", d: "資料在哪、誰負責、能否追回原始檔。" },
    { k: "data", t: "備份與還原" }
  ]
};
})();
