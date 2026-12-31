// 互動實驗室清單。unit：對應 content.js 的單元 id；file／poster：相對網站根目錄的路徑。
window.LABS = [
  {
    "id": "lab01_gate",
    "unit": "u01",
    "title": "量測紀錄守門員",
    "desc": "改一筆量測紀錄的欄位，看哪條放行規則亮起、為什麼、怎麼補救。",
    "tips": [
      "先按「正常」，再一次改一欄，看多了哪個規則碼。",
      "「故障：6 個違規」把 6 種錯誤分在三筆紀錄，逐筆修到沒有違規。",
      "手機會另開整頁，看完按上一頁或關閉分頁就能回來。"
    ],
    "file": "labs/lab01_gate.html",
    "poster": "labs/lab01_gate.jpg",
    "tool": "web"
  },
  {
    "id": "lab08_ss",
    "unit": "u08",
    "title": "SS 缺陷換算器",
    "desc": "同一個次臨界擺幅，介面缺陷和體缺陷可以有很多種分法，所以只能說「等效上限」。",
    "tips": [
      "拉「介面占比 fit」：轉移曲線不動，缺陷分配在動。",
      "把 SS 拉到下限以下，看公式為什麼不給答案。",
      "左圖是示意曲線，不是量測值。"
    ],
    "file": "labs/lab08_ss.html",
    "poster": "labs/lab08_ss.jpg",
    "tool": "web"
  },
  {
    "id": "lab11_current",
    "unit": "u11",
    "title": "假電流拆解台",
    "desc": "把絕緣漏電、位移電流、沒等穩和市電干擾分開看，再看它們合起來讓讀值變成什麼。",
    "tips": [
      "勾選 Guard，看絕緣漏電掉幾倍。",
      "改掃描速率，看哪一項跟著變。",
      "這是簡化模型；Guard 端點帶電，實作前先讀頁面上的提醒。"
    ],
    "file": "labs/lab11_current.html",
    "poster": "labs/lab11_current.jpg",
    "tool": "web"
  }
];
