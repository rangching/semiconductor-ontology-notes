// 單元與系列內容，由建置程式產生。
window.SERIES = {
  "title": "半導體本體論與元件製程數位工程 自學及工作網站",
  "short": "半導體本體論自學站",
  "storeKey": "semiconductor-ontology-notes-v1",
  "heroTitle": "讓每一筆量測，都查得回去",
  "lead": "用 15 個單元學會把量測與製程資料寫清楚：是什麼意思、從哪裡來、錯的怎麼擋下。再用工作台把方法帶進實驗室。",
  "heroLabel": "量測檔、探針登記表、黑箱紀錄三份資料接回同一筆量測的示意圖",
  "license": "© 2026 本站作者，保留一切權利；引用的標準與文獻依各自授權",
  "contact": "https://github.com/rangching/semiconductor-ontology-notes/issues",
  "description": "半導體量測、製程與研究資料的自學單元與工作台：紀錄身分卡、放行檢查、漏電估算、異常批證據單。個人學習整理，非任何學校或公司的官方網站。",
  "phases": [
    {
      "id": 1,
      "name": "第一階段｜把意思說清楚",
      "range": "單元 1–3",
      "desc": "一個數字是什麼、從哪裡來：資料、元件物理量與本體的基本詞彙。"
    },
    {
      "id": 2,
      "name": "第二階段｜製程與製造",
      "range": "單元 4–7",
      "desc": "製程步驟、統計管制與設計規則，怎麼寫成接得起來的資料。"
    },
    {
      "id": 3,
      "name": "第三階段｜元件研究",
      "range": "單元 8–10",
      "desc": "薄膜電晶體、電阻式記憶體與缺陷鈍化的量測與判讀。"
    },
    {
      "id": 4,
      "name": "第四階段｜量測與追查",
      "range": "單元 11–12",
      "desc": "量得乾淨、追得回去；查到的先當待查線索。"
    },
    {
      "id": 5,
      "name": "第五階段｜判斷與責任",
      "range": "單元 13–15",
      "desc": "數據陷阱、AI 使用與研究倫理：結論禁不禁得起檢查。"
    }
  ],
  "disclaimer": "工具結果只代表依寫好的規則檢查，不代表可以操作或安全，一律以所屬單位環安規定與負責人核可為準。請不要輸入公司機密、未發表數據或個人資料。範例資料全部是合成資料；部分文字由 AI 協助製作。",
  "refs": [
    {
      "t": "BFO：ISO/IEC 21838-2:2021（標準文件需購買）",
      "url": "https://webstore.iec.ch/en/publication/72703"
    },
    {
      "t": "BFO 2020 本體檔（CC BY 4.0）",
      "url": "https://github.com/BFO-ontology/BFO-2020"
    },
    {
      "t": "IOF Core 等工業本體（CC BY 4.0）",
      "url": "https://github.com/iofoundry/ontology"
    },
    {
      "t": "OBI：生醫調查本體（CC BY 4.0）",
      "url": "https://obi-ontology.org/"
    },
    {
      "t": "IAO：資訊物件本體（CC BY 4.0）",
      "url": "https://github.com/information-artifact-ontology/IAO"
    },
    {
      "t": "W3C：OWL 2（依 W3C 文件授權）",
      "url": "https://www.w3.org/TR/owl2-overview/"
    },
    {
      "t": "W3C：SHACL（依 W3C 文件授權）",
      "url": "https://www.w3.org/TR/shacl/"
    },
    {
      "t": "W3C：SPARQL 1.1（依 W3C 文件授權）",
      "url": "https://www.w3.org/TR/sparql11-query/"
    },
    {
      "t": "W3C：PROV-O 溯源本體（依 W3C 文件授權）",
      "url": "https://www.w3.org/TR/prov-o/"
    },
    {
      "t": "SERC, Handbook on Digital Engineering with Ontologies, v2.0（概念以本站自己的話改寫，未引用原文與圖）"
    }
  ]
};

window.UNITS = [
  {
    "tier": "全站入門｜先看懂整張地圖",
    "tags": "量測紀錄、權威真實來源、知識圖譜、放行檢查、待查線索",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "偏了 0.96 V，為什麼要查三天"
      },
      {
        "t": 108,
        "title": "一個欄位沒記好，後面全卡住"
      },
      {
        "t": 195,
        "title": "資料放在六個地方，像六座孤島"
      },
      {
        "t": 294,
        "title": "同一個詞，兩種理解：A380 線束的例子"
      },
      {
        "t": 408,
        "title": "以哪一筆為準？不是蓋一個超大資料庫"
      },
      {
        "t": 514,
        "title": "大檔留原地，圖譜只記指標和特徵"
      },
      {
        "t": 627,
        "title": "元件結構越立體，資料越要對得齊"
      },
      {
        "t": 700,
        "title": "一台筆電起步：讓六個錯誤現形"
      }
    ],
    "formula": "SS_{\\min}=\\ln 10\\,\\dfrac{kT}{q}\\approx 0.198\\,T\\ \\text{mV/dec}",
    "pre": [
      {
        "q": "紀錄寫著 TFT-F1 的 Vth 偏移 +0.96 V。你能直接說元件壞了嗎？你會先去找哪些資料？",
        "a": "不能。偏移只是現象。先確認單位、資料來源（實測、模擬還是合成）、用哪支探針與落針次數、量測環境（黑箱有沒有關好、溫度），以及用哪個版本的程式算出 Vth。找到的可疑處叫「待查線索」，要改變條件重測才能判斷。"
      },
      {
        "q": "有人說：「建立權威真實來源，就是把所有資料倒進一個超大資料庫。」你同意嗎？",
        "a": "不同意。重點是說好「這件事以哪一筆為準」，並且追得到出處和版本。資料可以分散在原本的地方，靠識別碼與連結接起來。"
      },
      {
        "q": "一條 Id–Vg 曲線有幾千個點，原始檔也很大。要不要每個點都寫進知識圖譜？",
        "a": "通常不要。原始檔留在原處，圖譜只記量測條件、算出的特徵（例如 Vth、SS），加上原始檔的位置與 SHA-256。要看曲線時再回去開檔。"
      }
    ],
    "terms": [
      {
        "zh": "薄膜電晶體",
        "en": "Thin-Film Transistor",
        "c": "TFT",
        "d": "把通道做成一層薄膜的電晶體，顯示器裡很常見。本單元的例子是 a-IGZO（非晶銦鎵鋅氧化物）薄膜電晶體。"
      },
      {
        "zh": "臨界電壓",
        "en": "Threshold voltage",
        "m": "V_{th}",
        "d": "電晶體開始明顯導通的閘極電壓。取值的方法不只一種，紀錄要寫明用哪一種。"
      },
      {
        "zh": "次臨界擺幅",
        "en": "Subthreshold swing",
        "m": "SS",
        "d": "電流要變 10 倍，閘極電壓需要改變多少，單位 mV/dec。數字越小，開關越陡。熱放射機制在室溫有約 60 mV/dec 的下限。"
      },
      {
        "zh": "落針次數",
        "en": "Probe touchdown count",
        "d": "探針扎到晶片接觸墊上的累計次數。針尖會磨耗，所以要設上限並記錄。上限以探針規格書為準。"
      },
      {
        "zh": "黑箱",
        "en": "Dark box",
        "d": "量測時擋住外界光線的箱子。有些元件照到光，電性會跟著改變，所以要記下量測時黑箱有沒有關好。"
      },
      {
        "zh": "資料綱要",
        "en": "Schema",
        "c": "JSON Schema",
        "d": "規定一筆資料有哪些欄位、什麼型別、哪些必填。它管格式，不解釋詞的意思。"
      },
      {
        "zh": "本體",
        "en": "Ontology",
        "d": "一份共同定義：這個領域有哪些東西、彼此什麼關係。人看得懂，電腦也能照著推理。它是定義，不是資料庫。"
      },
      {
        "zh": "知識圖譜",
        "en": "Knowledge graph",
        "c": "主詞 關係 受詞",
        "d": "把事實拆成「主詞、關係、受詞」三格，稱為三元組。很多三元組連成一張網，就是知識圖譜。"
      },
      {
        "zh": "形狀約束語言",
        "en": "Shapes Constraint Language",
        "c": "SHACL",
        "d": "W3C 的標準，用來檢查知識圖譜資料有沒有缺欄或超出規定。只抓得到規則裡有寫的問題。"
      },
      {
        "zh": "權威真實來源",
        "en": "Authoritative Source of Truth",
        "c": "ASOT",
        "d": "大家說好以它為準、而且追得到版本與出處的資料與模型。不是把所有資料搬進同一個地方。"
      },
      {
        "zh": "資料來源類別",
        "en": "Source class",
        "c": "source_class",
        "d": "說明一個數值怎麼來的。本站工具只收 measured（實測）、simulated（模擬）、synthetic（合成）三種。"
      },
      {
        "zh": "檔案雜湊",
        "en": "Cryptographic hash",
        "c": "SHA-256",
        "d": "由檔案內容算出的一串固定長度字元，像指紋。檔案改了一個位元組，算出來就不同。"
      },
      {
        "zh": "放行檢查",
        "en": "Release check",
        "d": "資料送去分析之前，照固定規則檢查一次。結果只有三種：隔離、待人工覆核、未發現規則違反。"
      },
      {
        "zh": "待查線索",
        "en": "Lead",
        "d": "值得去查的可疑處。它和現象同時出現，但還沒有證明是原因。"
      }
    ],
    "points": [],
    "practice": {
      "intro": "教學示意｜合成資料。數字都是為了練習編的，門檻是教學門檻，不是任何實驗室的允收標準。建議用計算機或工作台。",
      "items": [
        {
          "q": "TFT-F1 在 300 K 量到 SS。熱放射機制的下限 SSmin 是多少 mV/dec？（取到小數第 2 位）",
          "a": 59.53,
          "tol": 0.05,
          "hint": "SSmin = ln10 × kT／q。k = 1.380649×10⁻²³ J/K，q = 1.602176634×10⁻¹⁹ C，最後乘 1000 換成 mV。",
          "explain": "kT／q 在 300 K 約 25.85 mV，再乘 ln10 ≈ 2.303，得到約 59.53 mV/dec。同一批合成資料裡，TFT-F1 另有一筆 SS＝42.3 mV/dec，低於這個下限，機制又寫熱放射（thermionic），所以要擋下。"
        },
        {
          "q": "探針 TIP-03 累計落針 1080 次，上限是 1000 次。這是上限的百分之幾？（只填數字）",
          "a": 108,
          "tol": 0.1,
          "hint": "落針次數除以上限，再乘 100。",
          "explain": "1080 ÷ 1000 × 100 = 108%。達到或超過上限就是違規（V-PROBE-LIFE）。超過 80% 但未滿 100% 只是警告（W-PROBE-LIFE）。超限代表這支針要查，還不代表偏移一定是它造成的。"
        },
        {
          "q": "有 50 顆元件，每顆做 1,000,000 次循環，每次循環記 5 個三元組。全部寫進知識圖譜，一共幾億個三元組？",
          "a": 2.5,
          "tol": 0.01,
          "hint": "三元組數 = 元件數 × 循環數 × 每循環三元組數。最後除以 100,000,000 換成「億」。",
          "explain": "50 × 1,000,000 × 5 = 250,000,000，也就是 2.5 億。每次循環都寫進圖譜就要這麼多三元組，所以逐次循環的原始資料通常留在檔案裡，圖譜只記位置、雜湊與摘要。"
        },
        {
          "q": "接上一題。改成每 1,000 次循環只記一筆摘要（每筆仍是 5 個三元組）。全量的三元組數是摘要做法的幾倍？",
          "a": 1000,
          "tol": 0.5,
          "hint": "摘要做法每顆元件只有 1,000,000 ÷ 1,000 = 1,000 筆。",
          "explain": "摘要是 50 × 1,000 × 5 = 250,000 個三元組。250,000,000 ÷ 250,000 = 1,000 倍。代價是細節要回原始檔查，所以摘要一定要附原始檔位置。"
        },
        {
          "q": "有人猜偏移是針尖接觸電阻造成的。假設在 1 nA 的電流下取 Vth，接觸電阻要多大，壓降才會到 0.96 V？（單位 MΩ）",
          "a": 960,
          "tol": 1,
          "hint": "用歐姆定律 R = V／I。1 nA = 10⁻⁹ A，1 MΩ = 10⁶ Ω。",
          "explain": "0.96 V ÷ 10⁻⁹ A = 9.6×10⁸ Ω = 960 MΩ。在低電流用定電流法取 Vth 時，一般的針尖接觸電阻幾乎沒影響，所以它不是預設答案（若改用高電流區外插，很差的接觸仍可能造成偏差）。偏壓應力、光照、殘留電荷也要一起列為候選，可用重新紮針和參考元件來分辨。"
        },
        {
          "q": "漂移查詢的規則是 |ΔVth| 大於 0.5 V 才列出。四筆紀錄的 ΔVth 是 +0.96、−0.96、+0.50、−0.31 V。會列出幾筆？",
          "a": 2,
          "tol": 0,
          "hint": "先取絕對值，再和 0.5 比。注意是「大於」，不是「大於等於」。",
          "explain": "+0.96 和 −0.96 的絕對值都是 0.96，會列出。0.50 沒有大於 0.5，−0.31 也沒有，所以是 2 筆。只比「大於 0.5」而不取絕對值，會漏掉負向漂移。"
        },
        {
          "q": "有人把室溫 27 °C 直接填進 temperature_K 欄位，變成 27 K。用 27 K 算出的 SSmin 是多少 mV/dec？（取到小數第 2 位）",
          "a": 5.36,
          "tol": 0.02,
          "hint": "SSmin 和溫度成正比。可以用 0.19842 × T 來算。",
          "explain": "0.19842 × 27 ≈ 5.36 mV/dec。下限一下子變得很低，42.3 mV/dec 這種可疑值反而會通過。所以檢查對大於 0、低於 200 K 的溫度另給提醒（W-TEMP-CHECK），請你確認單位。"
        },
        {
          "q": "電阻式記憶體元件的高阻態是 5040 Ω，低阻態是 1200 Ω。高低阻比是多少？（本站教學門檻是要大於 10）",
          "a": 4.2,
          "tol": 0.01,
          "hint": "比值 = HRS ÷ LRS。兩者要在同一個讀取電壓下量。",
          "explain": "5040 ÷ 1200 = 4.2，沒有大於 10，所以是 V-WINDOW 違規。這個 10 是教學門檻，實際專案要自己訂。"
        }
      ]
    },
    "notes": [
      {
        "h": "先講結論：查到的是線索，不是根因",
        "b": "\n<p><b>一個數字偏掉時，先把它的來歷接回來，再談原因。</b></p>\n<p>本單元全程用同一個例子（<b>教學示意｜合成資料</b>）。薄膜電晶體（TFT，通道是一層薄膜的電晶體）TFT-F1 的臨界電壓 Vth（開始明顯導通的閘極電壓）跑掉了：紀錄的數值是 1.38，偏移欄寫 +0.96 V，單位欄卻是空的。三份資料在三個人手上：</p>\n<table style=\"min-width:520px\"><thead><tr><th>手上的資料</th><th>看得到什麼</th><th>看不到什麼</th></tr></thead><tbody>\n<tr><td>量測檔</td><td>Vth 偏移 +0.96 V，單位欄是空的</td><td>針和黑箱當時的狀態</td></tr>\n<tr><td>探針登記表</td><td>TIP-03 落針 1080 次，上限 1000 次</td><td>這支針量過哪一筆</td></tr>\n<tr><td>環境紀錄</td><td>黑箱沒有關好</td><td>影響了多少</td></tr>\n</tbody></table>\n<p>接起來之後，你會得到兩條很可疑的線索：探針超限、黑箱沒關。但<b>可疑不等於原因</b>。偏壓應力、照光、殘留電荷也能讓 Vth 移動。</p>\n<p>要判斷，得換探針、關好黑箱再量。而且一次只改一個變因，加一顆參考元件，記下兩次量測隔多久。就算重測後恢復了，也不能直接說是量測失誤，因為偏壓或照光造成的偏移，有些本來就會自己回復。</p>"
      },
      {
        "h": "為什麼查三天：一張紀錄被拆散了",
        "b": "\n<p>「查三天」是教學情境，不是統計數字。慢的地方通常不在計算，而在<b>找資料、問人、猜對應關係</b>。要判斷這 0.96 V，至少要接回五條線。</p>\n<figure style=\"margin:8px 0\"><svg viewBox=\"0 0 360 356\" style=\"max-width:440px;width:100%;font-size:14px\" role=\"img\" aria-label=\"一筆 Vth 偏移紀錄要接回五項資料：單位空白、來源是合成資料、探針超過落針上限、黑箱沒關、版本沒有記錄\">\n<rect x=\"12\" y=\"8\" width=\"336\" height=\"52\" rx=\"8\" style=\"fill:var(--surface);stroke:var(--ink);stroke-width:2\"/>\n<text x=\"180\" y=\"30\" text-anchor=\"middle\" style=\"fill:var(--text);font-weight:700\">量測紀錄 SYN-F01-VTH</text>\n<text x=\"180\" y=\"50\" text-anchor=\"middle\" style=\"fill:var(--text)\">TFT-F1　Vth 偏移 +0.96 V</text>\n<path d=\"M32,60V318M32,98H62M32,153H62M32,208H62M32,263H62\" style=\"fill:none;stroke:var(--axis);stroke-width:2\"/>\n<path d=\"M32,318H62\" style=\"fill:none;stroke:var(--axis);stroke-width:2;stroke-dasharray:6 4\"/>\n<rect x=\"62\" y=\"76\" width=\"286\" height=\"44\" rx=\"6\" style=\"fill:var(--surface);stroke:var(--warn);stroke-width:2.5\"/>\n<rect x=\"62\" y=\"131\" width=\"286\" height=\"44\" rx=\"6\" style=\"fill:var(--surface);stroke:var(--accent);stroke-width:2\"/>\n<rect x=\"62\" y=\"186\" width=\"286\" height=\"44\" rx=\"6\" style=\"fill:var(--surface);stroke:var(--warn);stroke-width:2.5\"/>\n<rect x=\"62\" y=\"241\" width=\"286\" height=\"44\" rx=\"6\" style=\"fill:var(--surface);stroke:var(--warn);stroke-width:2.5\"/>\n<rect x=\"62\" y=\"296\" width=\"286\" height=\"44\" rx=\"6\" style=\"fill:var(--surface);stroke:var(--axis);stroke-width:2;stroke-dasharray:6 4\"/>\n<g style=\"fill:var(--text)\">\n<text x=\"74\" y=\"103\"><tspan style=\"font-weight:700\">單位</tspan>　數值 1.38 沒寫單位</text>\n<text x=\"74\" y=\"158\"><tspan style=\"font-weight:700\">來源</tspan>　synthetic（合成）</text>\n<text x=\"74\" y=\"213\"><tspan style=\"font-weight:700\">探針</tspan>　TIP-03 落針 1080／1000</text>\n<text x=\"74\" y=\"268\"><tspan style=\"font-weight:700\">環境</tspan>　黑箱沒關</text>\n<text x=\"74\" y=\"323\"><tspan style=\"font-weight:700\">版本</tspan>　哪版程式算的？沒記</text>\n</g>\n</svg><figcaption class=\"dim\">紅框：已看到的問題。銅色框：有記載。虛線框：紀錄裡沒有，要另外找。教學示意｜合成資料。</figcaption></figure>\n<p>只要有一條接不回來，你就只能靠記憶和猜測。解法不是事後更努力找，而是<b>存檔當下就寫齊</b>。</p>"
      },
      {
        "h": "資料在六個地方，像六座孤島",
        "b": "\n<p>研究和製造資料通常分散在六類地方。每一類自己都說得通，合在一起卻對不起來。</p>\n<table style=\"min-width:520px\"><thead><tr><th>資料放在哪</th><th>常見內容</th><th>容易斷掉的線</th></tr></thead><tbody>\n<tr><td>試算表</td><td>手抄批號、整理後的數值</td><td>改過哪一版、公式從哪來</td></tr>\n<tr><td>簡報與報告</td><td>挑過的圖和結論</td><td>原始檔是哪一個</td></tr>\n<tr><td>量測原始檔</td><td>儀器匯出的曲線</td><td>哪顆元件、哪支針、黑箱狀態</td></tr>\n<tr><td>TCAD 與模擬檔</td><td>用電腦模擬元件的輸入與結果</td><td>模擬值被當成實測值</td></tr>\n<tr><td>晶圓廠執行與監控系統</td><td>製程步驟、機台狀態</td><td>和實驗室的元件編號對不上</td></tr>\n<tr><td>良率與失效分析系統</td><td>缺陷位置、分析影像</td><td>追不回當時的製程條件</td></tr>\n</tbody></table>\n<p>孤島不一定要拆掉。先讓每一筆資料帶著<b>共同的編號</b>（批號、元件、儀器、探針），之後就接得起來。</p>"
      },
      {
        "h": "同一個詞，兩種理解",
        "b": "\n<p>空中巴士大型客機 A380 交付延宕，直接問題出在機上的線束（一大捆電線）。常見的說法是：德、西據點用設計軟體 CATIA V4，法、英據點用 V5，資料轉換出錯，加上線束設計變更跟不上，線接不到位。本體論領域另有一種引述：兩邊軟體對「孔洞」的表示方式不同。這是一種講法，不是唯一主因。當時的母公司 EADS 在 2006 年公布，2006–2010 年獲利影響累計約 48 億歐元。</p>\n<p>實驗室裡也會發生一樣的事。「Vth」可能用定電流法取，也可能用線性外插法取。「溫度 27」可能是 °C，也可能是 K。</p>\n<p>要解決這種問題，三樣工具各管一段，彼此互補：</p>\n<table style=\"min-width:520px\"><thead><tr><th>工具</th><th>它回答什麼</th><th>例子</th></tr></thead><tbody>\n<tr><td>資料綱要（Schema）</td><td>有哪些欄位、什麼型別、哪些必填</td><td>JSON Schema、SQL 資料表定義</td></tr>\n<tr><td>通訊標準</td><td>機台資料怎麼傳</td><td>SEMI 的 E30（GEM，設備通訊與控制模型）、E37（HSMS，高速訊息傳輸）</td></tr>\n<tr><td>本體</td><td>這個詞指什麼、和別的東西什麼關係</td><td>「這個 Vth 是哪顆元件、用哪種方法得到的」</td></tr>\n</tbody></table>\n<p>SEMI 還有 E142（基板圖）與 E164（設備資料擷取體系 EDA 的通用中繼資料，中繼資料就是「描述資料的資料」）。條文要購買，這裡只用到名稱層級。</p>"
      },
      {
        "h": "權威真實來源：不是一個超大資料庫",
        "b": "\n<p>權威真實來源（ASOT，Authoritative Source of Truth）常見兩個定義：</p>\n<ul>\n<li>某項資訊唯一、確定的來源，大家都參照它，避免用到過時或錯的資料。（美國太空軍 2021 年的願景文件）</li>\n<li>跨系統生命週期的模型與資料參考點，可追溯，並連結有版本控管的模型與資料。（美國國防部指令 DoDI 5000.97，2023 年）</li>\n</ul>\n<p>本站的解讀是「<b>邏輯上單一，實體上可以分散</b>」。這是我們的說法，不是原文用詞。重點是對每件事說好以哪一筆為準：落針次數看探針登記表；Vth 看指定版本的萃取程式算出的結果。</p>\n<p>順帶分清楚：美國系統工程研究中心（SERC）講數位工程的公開手冊、IEEE 的產業技術藍圖 IRDS、DoDI 5000.97，都<b>不是國際標準</b>。國際標準是 ISO、IEC 這類組織出版的文件；W3C 的推薦標準另外算一類。</p>"
      },
      {
        "h": "大檔留原地，圖譜只記指標和特徵",
        "b": "\n<p><b>圖譜擅長替資料補上脈絡，不擅長存大量原始資料。</b>SERC 手冊的機台資料示範也是這樣做：原始資料留在最適合的地方，只交換中繼資料與統計參數。這是一種示範做法，不是國際標準。</p>\n<table style=\"min-width:520px\"><thead><tr><th>資料</th><th>主要放哪裡</th><th>圖譜裡放什麼</th></tr></thead><tbody>\n<tr><td>Id–Vg 曲線的全部點</td><td>原始檔</td><td>檔案位置、SHA-256、Vth 與 SS</td></tr>\n<tr><td>TCAD 網格與輸出</td><td>模擬資料夾</td><td>哪一次模擬、用什麼參數、結果摘要</td></tr>\n<tr><td>探針、黑箱、校正</td><td>登記表與紀錄</td><td>編號、狀態、日期</td></tr>\n</tbody></table>\n<p>數量差很快：50 顆元件、每顆一百萬次循環、每次 5 個三元組，就是 2.5 億個三元組。</p>\n<p>圖譜還有一個陷阱。本體語言 OWL 的推理採「開放世界」：沒寫的事算<b>未知</b>，不算錯。所以漏填單位不會自己被抓到，要靠 SHACL 這類檢查：它只看手上的資料，缺必填值就判不符合。反過來，規則沒寫到的缺漏，SHACL 也會安靜通過。</p>\n<p><b>元件越立體，欄位越不能含糊。</b>先進元件的結構正在往立體發展：</p>\n<ul>\n<li><b>GAA（環繞式閘極）</b>：閘極把通道四面包住。</li>\n<li><b>背面供電</b>：把供電線路移到晶圓背面，減少正面後段金屬層裡訊號線和電源線搶空間。注意，前段製程（FEOL，做電晶體本身的階段）不含金屬導線。</li>\n<li><b>CFET</b>：把 n 型和 p 型電晶體上下堆疊。研究機構 imec 的藍圖把可能導入點放在 A7 節點，是否如期仍不確定。</li>\n</ul>\n<p>對資料來說，意思很簡單：「哪一顆元件」不夠用了，還要說得出哪一層、哪一面、哪一個步驟之後量的。欄位一含糊，後面就對不齊。</p>"
      },
      {
        "h": "紀錄身分卡：每一欄在防什麼錯",
        "b": "\n<p>紀錄身分卡就是一筆量測一張卡。每一欄都對著一種真的會發生的錯。</p>\n<table style=\"min-width:520px\"><thead><tr><th>欄位</th><th>防什麼錯</th></tr></thead><tbody>\n<tr><td>紀錄、批號、元件、儀器編號</td><td>不知道這個數字是誰的</td></tr>\n<tr><td>探針編號（量測時寫的＋登記表的）</td><td>記錯針；兩個不同就擋下</td></tr>\n<tr><td>落針次數與上限</td><td>針尖磨耗沒人發現</td></tr>\n<tr><td>黑箱是否關閉</td><td>照光影響；只收 true／false，不收加引號的 \"false\"</td></tr>\n<tr><td>溫度（K）</td><td>把 °C 當成 K</td></tr>\n<tr><td>參數、數值、單位</td><td>ss 和 SS 混寫、缺單位、V 和 mV 弄混</td></tr>\n<tr><td>導通機制（SS 必填）</td><td>分不出是量錯，還是穿隧、負電容這類陡坡元件</td></tr>\n<tr><td>來源類別、是否當成實測回報</td><td>模擬或合成值冒充實測</td></tr>\n<tr><td>高低阻值與讀取電壓</td><td>電阻比不能比較；0 V 讀不出電阻</td></tr>\n<tr><td>原始檔位置、SHA-256、校正日期</td><td>之後追不回原始資料</td></tr>\n</tbody></table>\n<p>身分卡目前沒有「版本」欄，放行檢查也不查。取 Vth 的方法、程式名稱與版本，請寫在原始檔旁的說明檔。</p>\n<p>資料來源類別（實測、模擬、合成）講的是「數值怎麼來的」。引用文獻講的是「這句話的依據」。兩件事分開記。</p>"
      },
      {
        "h": "放行檢查的三種狀態",
        "b": "\n<table style=\"min-width:520px\"><thead><tr><th>狀態</th><th>意思</th><th>例子</th></tr></thead><tbody>\n<tr><td><b>隔離</b>（blocked）</td><td>有違規，查清楚再用</td><td>黑箱沒關；熱放射元件 SS 低於下限</td></tr>\n<tr><td><b>待人工覆核</b>（warning）</td><td>沒有違規，但要有人看</td><td>落針超過上限的 80%；穿隧元件 SS 低於下限</td></tr>\n<tr><td><b>未發現規則違反</b>（clear）</td><td>寫在規則裡的都沒抓到</td><td>乾淨批的三筆</td></tr>\n</tbody></table>\n<p>溫度欄填成大於 0、低於 200 K 時，檢查會多給一個警告，請你確認是不是把 °C 當成 K。</p>\n<p>工具裡沒有「可以操作」或「安全」這種結果。<b>沒有發現規則違反，仍以所屬單位環安規定與負責人核可為準。</b></p>\n<p><b>它抓不到什麼：</b></p>\n<ul>\n<li>一開始就把來源標錯，例如把模擬值標成實測。</li>\n<li>不會打開原始檔，比對 SHA-256 是否真的相符。</li>\n<li>校正日期只看有沒有填，不判斷是否過期。</li>\n<li>規則沒寫到的問題。</li>\n</ul>\n<p>漂移查詢也一樣：|ΔVth| 大於 0.5 V（教學門檻）會列成<b>待查線索</b>，正負號保留。它只告訴你「這筆值得查」，不告訴你為什麼。</p>"
      },
      {
        "h": "一台筆電起步：今天就能做的三件事",
        "b": "\n<p>不需要伺服器，一台筆電的瀏覽器就能開始。</p>\n<ol>\n<li><b>看一次紅燈。</b>打開 <a href=\"#work/record\">紀錄身分卡</a>，按「故障範例」讀每一則訊息，再按「正常範例」比較。</li>\n<li><b>盤點手上的資料。</b>到 <a href=\"#work/inventory\">資料盤點清冊</a>，寫下三項資料放在哪、誰負責、追不追得回原始檔。</li>\n<li><b>把 0.96 V 寫成證據單。</b>到 <a href=\"#work/anomaly\">異常批證據單</a>，現象、已量到的事實、待查線索分開寫；重測前，結論狀態留在「尚無結論」。</li>\n</ol>\n<p>想跑指令版，可在<a href=\"#home\">首頁</a>的工作台區塊下載 Python 練習工具包。裡面的故障批有三筆紀錄，共亮 10 則違規，歸起來是 6 個不同的問題：探針超限、黑箱沒關、缺單位、SS 低於下限、模擬冒充實測、記憶體高低阻比不足。試著想：哪些違規靠更正紀錄就能解決、哪些要重量、哪些只能照實隔離？不能改數字讓它通過。</p>\n<p>請用合成編號練習，不要輸入公司機密、未發表數據或個人資料。</p>"
      }
    ],
    "quiz": [
      {
        "q": "TFT-F1 的 Vth 偏了 +0.96 V。查到探針落針超限，而且黑箱沒關。這時最合適的說法是？",
        "o": [
          "根因是探針磨耗，因為落針次數已經超過上限",
          "根因是黑箱沒關，因為照光會讓 Vth 改變",
          "兩者都是待查線索，要改變條件重測才能判斷",
          "既然有兩個問題，可以直接判定元件是好的"
        ],
        "a": 2,
        "w": "超限和未關黑箱都和偏移同時出現，但同時出現不等於因果。也不能反過來認定元件沒問題。要一次改一個變因重測，並加參考元件。"
      },
      {
        "q": "關於權威真實來源（ASOT），下列哪個說法最合適？",
        "o": [
          "說好每件事以哪一筆為準，可追溯版本；資料可以分散",
          "把所有系統的資料複製到同一個超大資料庫",
          "以最後一次存檔的那一份為準，舊版直接覆蓋",
          "由 ISO 指定的某一套資料庫軟體"
        ],
        "a": 0,
        "w": "重點是「以誰為準」和「追得回版本」。全部搬進一個資料庫，或讓新檔蓋掉舊檔，都沒有解決這兩件事。ASOT 也不是某套指定的軟體。"
      },
      {
        "q": "要表達「這個 Vth 是哪顆元件、用什麼方法得到的，和其他量有什麼關係」，主要靠哪一個？",
        "o": [
          "SEMI E37（HSMS）訊息傳輸標準",
          "JSON Schema 的必填欄位設定",
          "把欄位名稱改成更長、更完整的英文",
          "本體：定義詞指什麼、彼此什麼關係"
        ],
        "a": 3,
        "w": "通訊標準管資料怎麼傳，Schema 管欄位與型別。詞指什麼、彼此什麼關係，是本體的工作。三者互補，不是互相取代。"
      },
      {
        "q": "一筆紀錄漏填單位。下列哪個說法正確？",
        "o": [
          "OWL 推理會直接判它是錯的，因為沒寫就是假",
          "OWL 把沒寫的事當成未知；要靠有寫必填規則的 SHACL 抓出缺漏",
          "只要匯入知識圖譜，漏填就會自動被補上",
          "SHACL 不用寫任何規則，也會抓到所有缺漏"
        ],
        "a": 1,
        "w": "OWL 採開放世界假設，沒寫出來的事是「未知」。SHACL 只看手上的資料，但只抓規則裡有寫到的缺漏。"
      },
      {
        "q": "Id–Vg 量測有大量取樣點。知識圖譜裡最適合放什麼？",
        "o": [
          "每一個取樣點各寫成三元組，才不會遺失資訊",
          "只放一張曲線的截圖",
          "量測條件、Vth 等特徵，加上原始檔位置與 SHA-256",
          "什麼都不放，有原始檔就夠了"
        ],
        "a": 2,
        "w": "圖譜記脈絡、特徵和指回原檔的指標。全部取樣點會讓圖譜暴增；只放截圖或完全不放，之後都查不回來。"
      },
      {
        "q": "紀錄寫：300 K、熱放射、SS = 42.3 mV/dec，來源是 simulated，卻標成「當成實測值回報」。檢查結果應該是？",
        "o": [
          "隔離：SS 低於下限，而且模擬值冒充實測",
          "未發現規則違反：模擬值本來就可以低於理論下限",
          "只有警告：SS 越小代表元件越好",
          "只要補上單位就可以通過"
        ],
        "a": 0,
        "w": "300 K 的熱放射下限約 59.53 mV/dec。模擬值也不能豁免物理檢查，更不能當實測回報。SS 小得超過下限時要懷疑資料，不是慶祝。"
      },
      {
        "q": "紀錄寫穿隧（tunneling）元件，300 K 的 SS = 45 mV/dec，其他欄位都齊全。本站工具會怎麼處理？",
        "o": [
          "直接隔離：任何元件都不能低於 60 mV/dec",
          "視為正常，不需要任何佐證",
          "自動把機制改成熱放射再檢查",
          "給警告：要附正反掃遲滯、閘極漏電與可重複性證據"
        ],
        "a": 3,
        "w": "穿隧與負電容元件可以突破熱放射下限，但不代表任何這類樣品都會低於 60。工具不擋下，只要求佐證，也不會替你改欄位。"
      },
      {
        "q": "放行檢查顯示「未發現規則違反」。這代表什麼？",
        "o": [
          "量測結果正確，可以直接寫進論文",
          "寫在規則裡的問題沒有抓到；資料仍可能有錯",
          "儀器和實驗操作都安全",
          "原始檔內容已經和 SHA-256 比對過"
        ],
        "a": 1,
        "w": "檢查只涵蓋寫好的規則。它不打開原始檔比對雜湊，也抓不到一開始就標錯的來源，更不代表操作安全。"
      },
      {
        "q": "背面供電主要想緩解哪個問題？",
        "o": [
          "前段製程的金屬導線太少",
          "電晶體的 SS 無法低於 60 mV/dec",
          "正面後段金屬層裡訊號線和電源線搶空間",
          "探針落針次數增加太快"
        ],
        "a": 2,
        "w": "背面供電把供電線路移到晶圓背面。前段製程（FEOL）是做電晶體本身的階段，不含金屬導線。"
      }
    ],
    "next": "單元 2：看懂元件裡的物理量，並把它們寫成不會混淆的資料",
    "estDur": "預計約 15 分鐘（影片製作中）",
    "no": 1,
    "id": "u01",
    "phase": 1,
    "level": "full",
    "title": "偏了 0.96 V：是元件壞了、探針磨了，還是黑箱沒關？",
    "hook": "同一顆 TFT 的 Vth 偏了 0.96 V：是元件壞了、探針磨了，還是黑箱沒關？三份資料在三個人手上。",
    "goals": [
      "能說明 Vth 偏移 +0.96 V 為什麼只是現象，並列出判斷前要接回哪五項資料（單位、來源、探針、環境、版本）",
      "能分清資料綱要、通訊標準與本體各管什麼，並說出權威真實來源不是一個超大資料庫",
      "能判斷一項資料該寫進知識圖譜，還是留在原始檔，並估算三元組數量",
      "能讀懂紀錄身分卡的三種檢查結果，也知道這套檢查抓不到什麼"
    ],
    "write": {
      "q": "用自己的話寫一段給同學：TFT-F1 偏了 0.96 V，你目前知道什麼、還不知道什麼、下一步做什麼？（約 5 句）",
      "ex": "TFT-F1 的 Vth 比基準偏 +0.96 V（教學示意｜合成資料），紀錄裡單位是空的。探針 TIP-03 落針 1080 次，超過上限 1000；量測時黑箱沒關。這兩件事是待查線索，還不能說是原因。下一步先補單位與來源，再一次改一個條件重測（換探針，或關好黑箱），同時量一顆參考元件並記下間隔時間。",
      "check": [
        "把現象（量到什麼、單位是否清楚）和猜想分開寫",
        "用「待查線索」，沒有把任何一項寫成根因",
        "下一步一次只改一個變因，並提到參考元件或量測間隔",
        "有註明這是教學示意的合成資料"
      ]
    },
    "refs": [
      {
        "t": "SERC, Handbook on Digital Engineering with Ontologies, v2.0（概念以本站自己的話改寫，未引用原文與圖）"
      },
      {
        "t": "W3C：SHACL（形狀約束語言）",
        "url": "https://www.w3.org/TR/shacl/"
      },
      {
        "t": "W3C：OWL 2 概觀",
        "url": "https://www.w3.org/TR/owl2-overview/"
      },
      {
        "t": "Ionescu & Riel, Nature 479, 329 (2011)，穿隧電晶體",
        "url": "https://doi.org/10.1038/nature10679"
      },
      "Salahuddin & Datta, Nano Lett. 8, 405 (2008)，負電容電晶體，doi:10.1021/nl071804g",
      {
        "t": "Nomura et al., Nature 432, 488 (2004)，a-IGZO 薄膜電晶體",
        "url": "https://doi.org/10.1038/nature03090"
      },
      {
        "t": "Lee et al., Sci. Rep. 5, 14902 (2015)，氧化物電晶體臨界電壓偏移的回復",
        "url": "https://doi.org/10.1038/srep14902"
      },
      {
        "t": "IEEE Spectrum：Manufacturing Mayday（A380 線束）",
        "url": "https://spectrum.ieee.org/aerospace/aviation/manufacturing-mayday"
      },
      {
        "t": "imec：monolithic CFET 與邏輯技術節點",
        "url": "https://www.imec-int.com/en/articles/performance-boosters-scale-monolithic-cfet-across-multiple-logic-technology-nodes"
      }
    ],
    "read": "閱讀與練習約 45 分鐘"
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "SS 只有 42.3，是超強的開關嗎？"
      },
      {
        "t": 104,
        "title": "閘壓一加，電子要翻的坡就變矮"
      },
      {
        "t": 187,
        "title": "坡降一格，電流就變 10 倍"
      },
      {
        "t": 284,
        "title": "真的元件，為什麼通常比下限大"
      },
      {
        "t": 385,
        "title": "同一個 42.3，換個溫度就翻盤"
      },
      {
        "t": 508,
        "title": "一句筆記，拆成五格"
      },
      {
        "t": 623,
        "title": "記錯格子，會出什麼事"
      },
      {
        "t": 724,
        "title": "掀開最後兩格：溫度和來源"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "費米能階",
        "en": "Fermi level",
        "m": "E_F",
        "d": "熱平衡下，佔據機率剛好是 1/2 的能量基準。它不是電子的平均能量。"
      },
      {
        "zh": "有效狀態密度",
        "en": "Effective density of states",
        "m": "N_c",
        "d": "把導帶中可坐的位置折算成位於 Ec 的一個濃度。矽在 300 K 常見取值 2.82 或 2.86×10¹⁹ cm⁻³，差在導帶有效質量取 1.08 或 1.09 倍電子質量。"
      },
      {
        "zh": "遷移率",
        "en": "Mobility",
        "m": "\\mu",
        "d": "單位電場下載子的平均漂移速度。受散射限制，會隨溫度與摻雜改變。"
      },
      {
        "zh": "臨界電壓",
        "en": "Threshold voltage",
        "m": "V_{th}",
        "d": "通道開始明顯導通的閘壓。萃取方法不同，數值就不同，報告時要寫方法。"
      },
      {
        "zh": "次臨界擺幅",
        "en": "Subthreshold swing",
        "m": "SS=\\left(\\dfrac{d\\log_{10}I_D}{dV_G}\\right)^{-1}",
        "d": "次臨界區電流變 10 倍所需的閘壓，單位 mV/dec，越小代表開關越陡。"
      },
      {
        "zh": "傾向",
        "en": "Disposition",
        "d": "BFO 中在特定條件下才表現出來的性質。功能是傾向的子類。"
      },
      {
        "zh": "場所",
        "en": "Site",
        "d": "BFO 的一種非物質實體，用來描述孔、腔、槽。不拿來標薄膜區域或界面。"
      }
    ],
    "points": [
      "閘壓不是想省就能省。次臨界擺幅（SS，電流變 10 倍要加的閘壓）在熱放射機制下最小是 ln10·kT/q：295 K 為 58.5、300 K 為 59.5、400 K 為 79.4 mV/dec。前提是載子靠熱越過能障，元件內部沒有電壓放大。",
      "實際元件通常高於下限，因為閘壓有一部分被空乏層電容與界面缺陷分掉。穿隧電晶體（TFET）與負電容電晶體（NC-FET）可以低於下限，但要附雙向掃描的遲滯、閘極漏電與重複性證據；也不是每顆這類元件都做得到。",
      "算載子數之前，先問能不能用波茲曼近似。300 K 的矽，導帶底 Ec 比費米能階 EF 高 3kT 時，電子濃度約 1.4×10¹⁸ cm⁻³，近似約多估 2%。濃度等於有效狀態密度 Nc（取 2.86×10¹⁹ cm⁻³）時，EF 已高於 Ec 約 0.35 kT，會多估三成以上，要改用費米–狄拉克統計。「3kT」只是慣用界線。",
      "平衡時沒有淨電流，是漂移（電場推）與擴散（濃度差推）互相抵銷，不是載子不動。升溫使聲子（晶格振動）散射變強；以聲學聲子散射為主時，遷移率約按溫度的負 3/2 次方下降，但不是所有材料、所有溫區都適用。",
      "晶體結構別混為一談。GaN 常見的是纖鋅礦（wurtzite）結構；4H-SiC 同樣是六方晶系，堆疊順序卻是 ABCB，不是纖鋅礦。",
      "寫進知識圖譜要先分類。電洞是價帶電子「缺位」的描述，不是物質實體，也不是 BFO 的非物質實體；BFO 沒有現成類別，要選一種建法並寫明。薄膜體區是物質的一部分，前界面是邊界，兩者都不是 Site。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 2,
    "id": "u02",
    "level": "overview",
    "phase": 1,
    "title": "元件物理的底線：載子、能帶與閘極控制",
    "hook": "閘壓要加多少，電流才變 10 倍？",
    "goals": [
      "能說出次臨界擺幅（SS）的下限怎麼隨溫度改變，以及它的前提。",
      "能判斷什麼時候不能再用波茲曼近似。",
      "能用 BFO（Basic Formal Ontology，基本形式本體）分清材料、邊界與模型描述。"
    ],
    "refs": [
      {
        "t": "CODATA 2022 基本物理常數速查表（NIST）",
        "url": "https://physics.nist.gov/cuu/pdf/wallet_2022.pdf"
      },
      "Ionescu, A. M. & Riel, H. (2011). Tunnel field-effect transistors as energy-efficient electronic switches. Nature, 479, 329. doi:10.1038/nature10679",
      "Salahuddin, S. & Datta, S. (2008). Use of negative capacitance to provide voltage amplification for low power nanoscale devices. Nano Letters, 8, 405. doi:10.1021/nl071804g",
      "ISO/IEC 21838-2:2021 Top-level ontologies — Part 2: Basic Formal Ontology (BFO)",
      {
        "t": "BFO 2020 官方儲存庫",
        "url": "https://github.com/BFO-ontology/BFO-2020"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "漏填單位，推理機卻說「一致」"
      },
      {
        "t": 98,
        "title": "空白代表什麼？OWL 的開放世界"
      },
      {
        "t": 190,
        "title": "SHACL 當守門員：缺了就擋"
      },
      {
        "t": 297,
        "title": "兩支探針的謎題：說好只用一支"
      },
      {
        "t": 397,
        "title": "沒亮燈，是沒事，還是沒檢查到？"
      },
      {
        "t": 509,
        "title": "晶圓是物，退火是過程"
      },
      {
        "t": 629,
        "title": "借用別人的詞彙：前綴和版本要鎖住"
      },
      {
        "t": 712,
        "title": "寫下自己的第一條規則"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "資源描述框架",
        "en": "Resource Description Framework (RDF)",
        "d": "用「主詞、謂詞、受詞」三元組描述事實的 W3C 資料模型。"
      },
      {
        "zh": "國際化資源識別碼",
        "en": "Internationalized Resource Identifier (IRI)",
        "d": "圖譜裡每個類別、屬性與個體的全球唯一名稱。前綴寫錯，資料就接不到一起。"
      },
      {
        "zh": "推理機",
        "en": "Reasoner",
        "d": "依本體的公理推出隱含事實、檢查是否有邏輯矛盾的程式。它不負責檢查欄位有沒有填。"
      },
      {
        "zh": "開放世界假設",
        "en": "Open-world assumption",
        "d": "沒有寫出來的事情當作未知，而不是假。OWL 採用這個假設。"
      },
      {
        "zh": "形狀約束語言",
        "en": "Shapes Constraint Language",
        "c": "SHACL",
        "d": "替資料圖寫「這類節點應該長什麼樣」的 W3C 標準，不符合就列入驗證報告。"
      },
      {
        "zh": "受控清單",
        "en": "Controlled vocabulary",
        "d": "事先列出允許的名稱或代碼，清單以外的值直接退回。"
      },
      {
        "zh": "具現節點",
        "en": "Reifier",
        "c": "rdf:reifies",
        "d": "代表某句三元組的節點，用來替那句話加來源或時間。提到一句話，不等於主張它成立。"
      },
      {
        "zh": "頂層本體",
        "en": "Top-level ontology",
        "d": "只規定物、過程、性質等最通用分類的本體，供各領域本體往下延伸。"
      }
    ],
    "points": [
      "漏填單位卻回「一致」，不是推理機壞了。OWL 採開放世界假設：沒寫的事是「未知」，不是「假」，找不到矛盾就算一致。要抓漏填，用 SHACL：它只看手上的資料，缺必填值就判不符合。",
      "SHACL 只抓形狀有寫到的缺漏。沒寫必填，或規則沒選到那個節點，就會安靜通過。例如規則只認名稱剛好是 SS 的參數，寫成全名就不檢查。做法：參數名稱用受控清單，缺欄位一律當違規。",
      "嚴重度要寫對位置。sh:severity 是「形狀」的屬性，寫在 sh:sparql 約束節點裡會被忽略，結果一律算違規。改對位置設成 sh:Warning，sh:conforms 仍是 false；要讓警告不擋流程，程式得自己看嚴重度（pySHACL 有 allow_warnings=True）。",
      "兩個常見誤解。OWL 的基數限制（例如恰好一個單位）不是必填欄位檢查。OWL 也不假設名字不同就是不同東西：沒宣告 owl:differentFrom，兩個名字可能指同一物。",
      "先分物與過程：晶圓是物，退火是過程。ISO/IEC 21838 是頂層本體（最上層通用分類）的系列標準，BFO（Basic Formal Ontology）、DOLCE、TUpper 都在內。本系列選用 BFO 2020，它不是唯一選擇。",
      "接外部詞彙要鎖版本。IOF（Industrial Ontologies Foundry，工業本體社群）現行類別的 IRI 位於 https://spec.industrialontologies.org/ontology/construct/ 之下，舊前綴會接不上。RDF 1.2 的三元組詞項只能放在受詞位置；2026-11-16 版仍是候選推薦草案。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 3,
    "id": "u03",
    "level": "overview",
    "phase": 1,
    "title": "本體與檢查：推理歸推理，抓漏歸抓漏",
    "hook": "漏填單位，推理機為什麼說「一致」？",
    "goals": [
      "能說出 OWL（Web Ontology Language，網路本體語言）推理與 SHACL（Shapes Constraint Language，形狀約束語言）驗證各回答什麼問題。",
      "能指出一條檢查規則在哪些情況會安靜通過。",
      "能分清物與過程，並寫明採用的本體與版本。"
    ],
    "refs": [
      {
        "t": "W3C Shapes Constraint Language (SHACL)",
        "url": "https://www.w3.org/TR/shacl/"
      },
      {
        "t": "W3C RDF 1.2 Concepts and Abstract Data Model（草案，引用時寫版本日期）",
        "url": "https://www.w3.org/TR/rdf12-concepts/"
      },
      "ISO/IEC 21838 Top-level ontologies：Part 1 要求（2021）、Part 2 BFO（2021）、Part 3 DOLCE（2023）、Part 4 TUpper（2023）",
      {
        "t": "BFO 2020 官方儲存庫",
        "url": "https://github.com/BFO-ontology/BFO-2020"
      },
      {
        "t": "IOF Ontology 版本發布頁",
        "url": "https://github.com/iofoundry/ontology/releases/"
      },
      "Systems Engineering Research Center (SERC). Handbook on Digital Engineering with Ontologies, v2.0（公開手冊，非國際標準）"
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "58＋238，為什麼不是 296"
      },
      {
        "t": 108,
        "title": "五站快覽：一片晶圓經過了什麼"
      },
      {
        "t": 231,
        "title": "氧化層越厚，長得越慢"
      },
      {
        "t": 339,
        "title": "只寫「濕氧 30 分鐘」，下一站接不回去"
      },
      {
        "t": 449,
        "title": "誰在加工，誰只扶著晶圓"
      },
      {
        "t": 577,
        "title": "清潔算不算製造？看它改變了什麼"
      },
      {
        "t": 665,
        "title": "佈植與退火：劑量不是濃度，先後也要寫"
      },
      {
        "t": 764,
        "title": "七張卡接起來，整片晶圓追得回去"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "製造過程",
        "en": "Manufacturing process",
        "d": "依計畫把投入材料轉換或改變的過程。只沖掉表面微粒的清潔，本系列另外歸一類。"
      },
      {
        "zh": "熱氧化的線性－拋物線模型",
        "en": "Deal–Grove model",
        "m": "x^2 + Ax = B(t + \\tau)",
        "d": "薄時厚度約隨時間線性增加，厚時約隨時間開根號增加。τ 是把起始厚度換算成的等效時間。"
      },
      {
        "zh": "熱預算",
        "en": "Thermal budget",
        "d": "晶圓累積承受的溫度與時間。只看最高溫不夠。"
      },
      {
        "zh": "數值孔徑",
        "en": "Numerical aperture (NA)",
        "m": "\\mathrm{CD} = k_1 \\lambda / \\mathrm{NA}",
        "d": "投影鏡頭收光角度的指標。CD 是可做出的特徵尺寸，k1 是製程係數。"
      },
      {
        "zh": "焦深",
        "en": "Depth of focus (DOF)",
        "d": "晶圓高低偏離最佳焦面時，圖形仍可接受的範圍。"
      },
      {
        "zh": "電漿鞘層",
        "en": "Plasma sheath",
        "d": "電漿與晶圓表面之間的薄區。區內電場把正離子朝表面加速，蝕刻因此有方向性。"
      },
      {
        "zh": "投影射程與射程偏差",
        "en": "Projected range and straggle",
        "m": "R_p,\\ \\Delta R_p",
        "d": "離子停下位置的平均深度，與深度分散的標準差。"
      },
      {
        "zh": "散粒雜訊",
        "en": "Shot noise",
        "m": "\\sigma_N / N = 1/\\sqrt{N}",
        "d": "光子或離子一顆一顆到達造成的計數起伏。顆數 N 越少，相對起伏越大。"
      }
    ],
    "points": [
      "先分清誰做什麼。本系列的教學分類：工具對晶圓施加作用（如曝光的光束），機台供應能量並控制條件，治具承載與定位（如靜電吸盤），併入薄膜的氧氣算原料。IOF Core（IOF 核心本體）沒有工具、機台、治具三個同名類別，它分設備角色（參與但不被消耗）、原料角色與耗材角色。",
      "氧化兩段要接算，不能相加。氧化層越厚，氧要走的路越長，長得越慢。1000 °C、<100> 矽：乾氧 1 小時得 58.1 nm，接著濕氧 0.5 小時到 268 nm。裸矽單獨濕氧 0.5 小時約 238 nm，直接相加會多算成 296 nm。前提：乾氧的起始厚度取 25 nm，這是配合薄膜區的模型修正值，不是晶圓上真的有 25 nm。",
      "曝光能畫多細，看波長 λ 與數值孔徑 NA。取 k1＝0.30：ArF 浸潤式（NA 1.35）半間距約 42.9 nm，EUV（極紫外光，13.5 nm）NA 0.33 約 12.3 nm，High-NA（NA 0.55）約 7.4 nm。代價是焦深：NA 從 0.33 到 0.55，理論焦深約剩三分之一（k2＝0.5 時約 60 → 20 nm）。",
      "EUV 的光子少，隨機誤差大。同樣劑量下，13.5 nm 的光子數約只有 193 nm 的 1/14。劑量 30 mJ/cm² 時，每 nm² 平均只打到約 20 顆，被光阻吸收的更少。顆數少，相對起伏就大，線邊緣因此較粗。加劑量可改善，但曝光變慢。",
      "佈植要分清劑量與濃度。劑量是每 cm² 打進多少離子；峰值濃度是每 cm³ 有多少，高斯近似下約等於劑量 ÷（2.5 × 射程偏差）。合成示例：1×10¹⁵ cm⁻²、偏差 20 nm，峰值約 2×10²⁰ cm⁻³。之後要退火修復晶格、活化摻質；時間越長，摻質擴散越遠，所以淺接面常用毫秒級退火。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 4,
    "id": "u04",
    "level": "overview",
    "phase": 2,
    "title": "前段製程：晶圓、氧化、微影、電漿與佈植",
    "hook": "乾氧長了 58 nm，再濕氧半小時，為什麼是 268 nm，而不是兩段相加的 296 nm？（模型估算）",
    "goals": [
      "能把一個製程步驟拆成工具、機台、治具與原料，並知道這和 IOF（Industrial Ontologies Foundry，工業本體社群）現行類別的差別。",
      "能用起始厚度接算兩段熱氧化，並寫出模型前提。",
      "能估算曝光的半間距與焦深趨勢，並寫出用了哪組 k1 與 NA。"
    ],
    "disclaimer": "安全提醒：HF（氫氟酸，含稀釋液與緩衝蝕刻液）沾到皮膚可能當下不痛；佈植等製程會用劇毒氣體（如砷化氫）；電漿與佈植設備帶高壓。操作前要完成訓練並取得授權，一切以所屬單位環安規定與負責人核可為準。",
    "refs": [
      "B. E. Deal and A. S. Grove, General relationship for the thermal oxidation of silicon, J. Appl. Phys. 36, 3770 (1965). doi:10.1063/1.1713945",
      "R. C. Jaeger, Introduction to Microelectronic Fabrication, 2nd ed., Prentice Hall（氧化參數表）",
      "M. A. Lieberman and A. J. Lichtenberg, Principles of Plasma Discharges and Materials Processing, 2nd ed., Wiley (2005). doi:10.1002/0471724254",
      {
        "t": "ASML：EUV lithography systems（NA 0.33 與 0.55 機台規格）",
        "url": "https://www.asml.com/en/products/euv-lithography-systems"
      },
      {
        "t": "IOF Ontology 官方儲存庫（Core 模組）",
        "url": "https://github.com/iofoundry/ontology"
      },
      {
        "t": "CDC NIOSH Pocket Guide：Arsine",
        "url": "https://www.cdc.gov/niosh/npg/npgd0040.html"
      },
      {
        "t": "CDC NIOSH 緊急應變卡：Hydrofluoric Acid",
        "url": "https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750030.html"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "第一名的銅，到了 12 nm 卻墊底"
      },
      {
        "t": 90,
        "title": "挖、鋪、填、磨：導線怎麼做出來"
      },
      {
        "t": 171,
        "title": "挖得準：先看最薄、最快的那一點"
      },
      {
        "t": 263,
        "title": "越深越難到底：100 個分子剩幾個"
      },
      {
        "t": 379,
        "title": "溝填滿了還在：它是場所，不是材料"
      },
      {
        "t": 473,
        "title": "銅要先穿外套，路又更窄了"
      },
      {
        "t": 581,
        "title": "同一條溝，換三種金屬"
      },
      {
        "t": 738,
        "title": "磨平，再把這條線寫下來"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "雙鑲嵌",
        "en": "Dual damascene",
        "d": "先在介電層蝕出導線溝與連通孔，一次填入銅，再磨掉多餘部分。"
      },
      {
        "zh": "蝕刻選擇比",
        "en": "Etch selectivity",
        "m": "S = R_{\\text{target}} / R_{\\text{under}}",
        "d": "目標材料蝕刻速率除以不該被蝕材料的速率。越大，下層越保得住。"
      },
      {
        "zh": "深寬比",
        "en": "Aspect ratio (AR)",
        "m": "\\mathrm{AR} = \\text{depth} / \\text{diameter}",
        "d": "孔或溝的深度除以開口寬度。定義不同，公式不能混用。"
      },
      {
        "zh": "原子層沉積",
        "en": "Atomic layer deposition (ALD)",
        "d": "輪流通入反應物，每次反應自行停止，一圈長固定的一小層。"
      },
      {
        "zh": "場所",
        "en": "Site",
        "d": "孔、槽、腔這類由周圍物體界定的非物質實體。和晶圓平坦度量測的 site（量測分區）同字不同義。"
      },
      {
        "zh": "電子平均自由徑",
        "en": "Electron mean free path",
        "d": "電子兩次散射之間平均走的距離。常用塊材值：銅約 39.9 nm、鉬 11.2 nm、釕 6.6 nm。"
      },
      {
        "zh": "阻障層",
        "en": "Diffusion barrier",
        "d": "包在銅外面、防止銅擴散的薄層。它導電差，又佔掉導線截面。"
      },
      {
        "zh": "碟陷",
        "en": "Dishing",
        "d": "研磨後金屬中間比周圍低下去的凹陷。"
      }
    ],
    "points": [
      "蝕刻看四件事：速率、選擇比、均勻度、非等向性（往下蝕得比往旁快多少）。選擇比要用最不利的位置算。合成示例：膜厚 100 nm ±5%、速率 ±5%、選擇比 20。等最厚最慢處蝕完，最薄最快處的下層已少約 1.1 nm，這還沒另加過蝕刻時間。",
      "孔越深，氣體分子越難到底。深寬比（AR＝深度 ÷ 直徑）1、10、50 時，分子穿過圓直管的比例約 51%、11%、2.5%。前提是理想模型：孔壁只反彈、不黏附。深孔鍍膜常改用 ALD（原子層沉積）：表面反應做完就停，用時間換覆蓋；通氣時間仍要夠長。",
      "孔是場所，銅是物質。BFO（Basic Formal Ontology，基本形式本體）把孔、腔這類場所歸為 Site（非物質實體）；矽、介電層和填進去的銅才是物質。資料要分開記：孔的深寬比是幾何，銅的電阻率跟材料與結構有關。",
      "線很窄時，銅不一定最好。阻障層佔掉截面，電子撞表面與晶界也更頻繁。模型估算（深寬比 2、表面完全漫反射、晶粒大小等於導體寬、晶界反射係數銅與鉬 0.30、釕 0.32；銅有 2 nm 阻障層，鉬與釕沒有；塊材電阻率銅 1.68、鉬 5.30、釕 7.10 µΩ·cm，平均自由徑 39.9、11.2、6.6 nm）：12 nm 寬時銅 17.74、鉬 11.07、釕 11.92 µΩ·cm；線寬低於 18.93 nm 時鉬勝過銅，低於 16.69 nm 時釕勝過銅。這不是量測值；12 nm 已小於銅的平均自由徑，公式是往外推，只看趨勢。釕的塊材值隨晶粒排列而異，改用文獻的另一個值 7.6，12 nm 時約 12.8，仍低於銅。拿掉阻障層，同一個模型的銅是 8.10，反而比鉬低：銅輸在「線窄，又要包阻障層」。阻障層改成 1.5 nm，鉬勝過銅的分界就移到約 16 nm。鉬勝過銅目前只查到模型估算；釕有部分實驗支持，但比較條件不一。",
      "表面磨平才能往上疊。CMP（化學機械研磨）的速率一階上與壓力、相對速度成正比；寬金屬的中間容易凹下（碟陷），圖案密的地方整片可能被多磨掉（侵蝕）。銅對銅混合鍵合（介電層與銅墊直接接合）要求更嚴：2026 年一篇回顧整理的常見目標是銅凹陷 5 nm 以下、表面粗糙度常低於 0.3 nm（均方根），退火時銅膨脹把凹陷補上。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 5,
    "id": "u05",
    "level": "overview",
    "phase": 2,
    "title": "後段製程：蝕刻、薄膜、金屬導線與研磨",
    "hook": "導線只剩 12 nm 寬時，塊材電阻率最低的銅，為什麼輸給鉬和釕？（模型估算）",
    "goals": [
      "能用速率、選擇比、均勻度、非等向性描述一次蝕刻，並算出最不利位置的損失。",
      "能分清孔洞這個場所，和填進去的金屬這種物質。",
      "能說出窄導線電阻上升的兩個原因，比較時寫出所用參數。"
    ],
    "disclaimer": "安全提醒：蝕刻與清洗會用 HF（氫氟酸）與特殊氣體，電漿設備帶高電壓。用氧電漿蝕刻釕會生成揮發性的四氧化釕（RuO₄），劇毒且是強氧化劑，尾氣處理與開腔清潔都要有防護。一切以所屬單位環安規定與負責人核可為準。",
    "refs": [
      "D. Gall, Electron mean free path in elemental metals, J. Appl. Phys. 119, 085101 (2016). doi:10.1063/1.4942216",
      "S. Dutta et al., Finite size effects in highly scaled ruthenium interconnects, IEEE Electron Device Lett. 39, 268 (2018). doi:10.1109/LED.2017.2788889",
      "D. Gall, The search for the most conductive metal for narrow interconnect lines, J. Appl. Phys. 127, 050901 (2020). doi:10.1063/1.5133671",
      "A. F. Mayadas and M. Shatzkes, Electrical-resistivity model for polycrystalline films, Phys. Rev. B 1, 1382 (1970). doi:10.1103/PhysRevB.1.1382",
      "D. J. Santeler, New concepts in molecular gas flow, J. Vac. Sci. Technol. A 4, 338 (1986). doi:10.1116/1.573923",
      "S. M. George, Atomic layer deposition: an overview, Chem. Rev. 110, 111 (2010). doi:10.1021/cr900056b",
      {
        "t": "Lee et al., Chemical–mechanical polishing challenges and dishing control in hybrid Cu/SiO2 bonding: a review, Korean J. Met. Mater. 64, 350 (2026). doi:10.3365/KJMM.2026.64.4.350",
        "url": "https://doi.org/10.3365/KJMM.2026.64.4.350"
      },
      {
        "t": "V. Vartanian et al., Characterization of Plasma-Etched RuO2 Substrates（Electrochemical Society 第 201 次會議，摘要 686）",
        "url": "https://www.electrochem.org/dl/ma/201/pdfs/0686.pdf"
      },
      {
        "t": "BFO 2020 官方儲存庫",
        "url": "https://github.com/BFO-ontology/BFO-2020"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "偏了 0.12 V，良率圖卻沒動靜"
      },
      {
        "t": 108,
        "title": "走上千步，有兩條線不能踩"
      },
      {
        "t": 195,
        "title": "圖上這一點，是誰做出來的？"
      },
      {
        "t": 289,
        "title": "線畫在哪裡，才不會整天亂叫？"
      },
      {
        "t": 383,
        "title": "會記得前面的圖，多快會叫？"
      },
      {
        "t": 526,
        "title": "沒超過管制界限，就符合規格嗎？"
      },
      {
        "t": 635,
        "title": "晶片切小，就一定贏嗎？"
      },
      {
        "t": 741,
        "title": "電晶體越疊越高，裡面怎麼看得到？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "管制界限",
        "en": "Control limit",
        "d": "由穩定期資料算出的界線。超出代表製程可能變了，不代表產品一定不符合規格。"
      },
      {
        "zh": "製程能力指數",
        "en": "Process capability index (Cpk)",
        "m": "C_{pk} = \\min\\left(\\frac{\\mathrm{USL}-\\mu}{3\\sigma}, \\frac{\\mu-\\mathrm{LSL}}{3\\sigma}\\right)",
        "d": "穩定製程的平均離最近的規格界限（USL 上限、LSL 下限）有幾個 3σ。"
      },
      {
        "zh": "指數加權移動平均圖",
        "en": "EWMA control chart",
        "m": "z_i = \\lambda x_i + (1-\\lambda) z_{i-1}",
        "d": "把舊資料以遞減權重累積起來，小而持續的偏移較容易浮現。"
      },
      {
        "zh": "平均連串長度",
        "en": "Average run length (ARL)",
        "d": "平均抽幾批才第一次告警。沒偏移時越長越好，有偏移時越短越好。"
      },
      {
        "zh": "負二項良率模型",
        "en": "Negative binomial yield model",
        "m": "Y = \\left(1 + \\frac{D_0 A}{\\alpha}\\right)^{-\\alpha}",
        "d": "考慮缺陷成群的良率模型。α 越大越接近 Poisson 模型。"
      },
      {
        "zh": "已知良品晶粒",
        "en": "Known good die (KGD)",
        "d": "封裝前已測過、確認堪用的裸晶粒。"
      },
      {
        "zh": "靜電自然長度",
        "en": "Electrostatic natural length",
        "m": "\\lambda = \\sqrt{\\varepsilon_{ch}\\, t \\cdot \\mathrm{EOT} / (n\\, \\varepsilon_{ox})}",
        "d": "汲極電場伸進通道的尺度。t 是通道厚度，n 是等效閘極數。一階模型，不含量子效應。"
      },
      {
        "zh": "互補場效電晶體",
        "en": "Complementary FET (CFET)",
        "d": "n 型與 p 型電晶體上下堆疊以省面積。研究機構藍圖從 A7（製程節點代號）起導入，實際時間仍未定。"
      }
    ],
    "points": [
      "整合時先守兩條線。第一，後面步驟的熱，前面做好的結構要承受得住：越往後溫度上限越低，後段金屬常見約 400 °C（依製程而定），而且要看溫度加時間。第二，銅在矽裡擴散很快，碰銅與不碰銅的機台、晶圓盒要分開。",
      "缺陷密度 D₀ 乘晶粒面積 A，決定良率的大方向。Poisson 模型假設缺陷均勻隨機：D₀A＝0.5 時良率 60.7%。實際缺陷常成群，可用負二項模型：聚集參數 α＝2 時是 64%。缺陷擠在少數晶粒上，完好的晶粒反而多。",
      "小晶片要先測再組，好處才拿得到。合成示例（D₀＝0.25 /cm²、α＝2、各晶粒獨立）：8 cm² 大晶粒良率 25%，2 cm² 小晶片 64%。不先測就把 4 顆組起來，全好的機率約 17%，反而更低。先用測試挑出已知良品，每套耗用的矽面積才從 32 降到 12.5 cm²；實際還要算測試漏網與封裝良率。",
      "抓小偏移要比快慢，也要比誤報。合成資料：σ＝0.08 V，偏 0.12 V 就是 1.5σ。單點 3σ 的 Shewhart 圖平均約 15 批才告警；EWMA（指數加權移動平均，λ＝0.2、L＝3）、Shewhart 加 WECO（Western Electric 公司的多點判讀規則）都約 5 批（從一開始就偏移起算）。沒偏移時，三者平均約 370、550、92 批誤報一次。告警是待查線索，不是根因。",
      "管制界限問「製程有沒有變」，用製程自己的資料算；規格界限問「產品符不符合規格」，由設計訂。Cpk（製程能力指數）只對規格界限算，而且製程要先穩定。合成示例：規格 0.08–0.72 V、σ＝0.08 V，平均在正中央的 0.40 V 時 Cpk＝1.33；偏 0.12 V 到 0.52 V，就剩 0.83。",
      "元件往立體走：FinFET（鰭式電晶體）→ GAA（閘極環繞）奈米片 → CFET（互補元件上下堆疊）。靜電自然長度 λ 越短，越有利縮短閘極。一階估算：片厚 5 nm、寬 15–45 nm、EOT（等效氧化層厚度）0.8 nm 的奈米片，λ 約 2.1–2.3 nm，比鰭厚 6 nm 的 FinFET（2.68 nm）短約 13–21%。寬片接近雙閘極，不能套用四面閘極的最好情況。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 6,
    "id": "u06",
    "level": "overview",
    "phase": 2,
    "title": "製程整合、統計管制、立體元件與先進封裝",
    "hook": "機台偷偷偏了 0.12 V，多久才會發現？（合成資料）",
    "goals": [
      "能用缺陷密度與晶粒面積估良率，並指出小晶片比較的前提。",
      "能同時用偵測延遲和誤警報間隔比較兩種管制圖。",
      "能分清管制界限和規格界限，並說出 Cpk 的前提。"
    ],
    "refs": [
      {
        "t": "NIST/SEMATECH e-Handbook：管制圖與 WECO 規則",
        "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm"
      },
      {
        "t": "NIST/SEMATECH e-Handbook：製程能力指數",
        "url": "https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm"
      },
      "J. M. Lucas and M. S. Saccucci, Exponentially weighted moving average control schemes, Technometrics 32, 1 (1990). doi:10.1080/00401706.1990.10484583",
      "J. A. Cunningham, The use and evaluation of yield models in integrated circuit manufacturing, IEEE Trans. Semicond. Manuf. 3, 60 (1990). doi:10.1109/66.53188",
      "Y. Feng and K. Ma, Chiplet actuary, Proc. 59th ACM/IEEE Design Automation Conference (2022). doi:10.1145/3489517.3530428",
      "A. A. Istratov and E. R. Weber, Physics of copper in silicon, J. Electrochem. Soc. 149, G21 (2002). doi:10.1149/1.1421348",
      "J.-P. Colinge, Multiple-gate SOI MOSFETs, Solid-State Electron. 48, 897 (2004). doi:10.1016/j.sse.2003.12.020",
      {
        "t": "imec：monolithic CFET 的微縮與導入節點",
        "url": "https://www.imec-int.com/en/articles/performance-boosters-scale-monolithic-cfet-across-multiple-logic-technology-nodes"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "光罩送出前，能先知道做不出來嗎"
      },
      {
        "t": 120,
        "title": "停機的曝光機，還是曝光機嗎"
      },
      {
        "t": 215,
        "title": "能力是有方向的數字"
      },
      {
        "t": 314,
        "title": "前兩道閘門：線寬與包覆邊距"
      },
      {
        "t": 404,
        "title": "後三道閘門：深寬比、溫度、探針墊"
      },
      {
        "t": 522,
        "title": "探針墊那格忘了填，會怎麼樣"
      },
      {
        "t": 633,
        "title": "規格寫好了，誰來證明"
      },
      {
        "t": 736,
        "title": "通孔裡有空洞，算壞了嗎"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "傾向",
        "en": "Disposition",
        "d": "由物體的物理構造決定、在適當條件下才會表現出來的性質，例如導線的電遷移傾向。"
      },
      {
        "zh": "功能",
        "en": "Function",
        "d": "傾向的一種：人造物因設計、生物因演化而具備的構造所支持的作用。"
      },
      {
        "zh": "角色",
        "en": "Role",
        "d": "由情境或指派賦予、拿掉後不改變物理構造的身分，例如對照組試片。"
      },
      {
        "zh": "製造能力",
        "en": "Manufacturing capability",
        "d": "在指定條件下能做到、且有人在意的事。實務上要附數值範圍與量測依據。"
      },
      {
        "zh": "設計規則檢查",
        "en": "Design rule check (DRC)",
        "d": "把設計圖形和製程的限制值逐項比對。通過只代表未發現規則違反。"
      },
      {
        "zh": "深寬比",
        "en": "Aspect ratio",
        "d": "孔的深度除以開口寬度。數字越大，孔越窄越深，越難挖到底、填滿。"
      },
      {
        "zh": "包覆邊距",
        "en": "Enclosure margin",
        "d": "上下層圖形重疊時，外層多留的寬度，用來容許對準偏差。"
      },
      {
        "zh": "疊對誤差",
        "en": "Overlay error",
        "d": "這一層圖形相對前一層的位置偏差。"
      }
    ],
    "points": [
      "停機待修的曝光機還是曝光機。功能來自設計目的，構造還能實現就還在；角色是情境給的，例如暫時拿去放校準片；能力是有人在意、能在某些條件下做到的事。IOF Core 把能力（Capability）歸在傾向（disposition）之下。另有學術論文主張「所有功能都是能力」，但 IOF Core 沒有這樣宣告。",
      "製造能力是一組有方向的限制值。合成示例：線寬至少 2.0 µm、包覆邊距至少 1.5 µm、深寬比最多 2.5、製程溫度最高 400 °C、探針墊（量測針尖接觸的金屬區）至少 80 µm。所以 1.2 µm 的洞、550 °C 的步驟都要擋。把開口加寬，會同時改善線寬與深寬比。注意方向：疊對誤差是上限；包覆邊距是下限，要蓋得住最大的疊對誤差。",
      "缺資料不能放行。用查詢找違規時，設計少填一個欄位，整列就對不上，違規反而直接通過，所以「查到 0 筆」不等於沒問題。用 SHACL（Shapes Constraint Language，形狀約束語言）時，必要欄位（含指定哪條製程線）都要寫 sh:minCount 1，各項限制分開寫。通過只代表「未發現規則違反」，不代表一定做得出來。",
      "SysML v2（系統建模語言第 2 版）是 OMG（Object Management Group，物件管理組織）2025 年發布的正式規格，可用文字或圖形寫需求、設計（零件定義）與驗證。文字模型方便比對版本。模型寫得通，不等於需求已達成：驗證時要接上實際的製程值與量測值，結果除了通過與不通過，還要留「無法判定」。",
      "缺陷、故障、失效分開記。本系列把缺陷定為材料或結構偏離設計，例如接觸孔裡的孔洞。依 IEC（國際電工委員會）詞彙，失效是失去按要求執行能力的事件；故障是因內部狀態而做不到的狀態，失效之後留下故障。有缺陷不一定會失效。",
      "追溯要能從論文的一張圖走回去：量測紀錄 → 製程紀錄 → 光罩版本 → 原始需求。每一段都要有對得上的識別碼與時間。查到相關紀錄只叫待查線索，不叫根因。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 7,
    "id": "u07",
    "level": "overview",
    "phase": 2,
    "title": "製造能力、可製造性檢查、系統模型與缺陷追溯",
    "hook": "光罩送出前，電腦能不能先告訴你：這個 1.2 μm 的洞做不出來？（合成資料）",
    "goals": [
      "能分清功能、角色與製造能力，並寫出能力的數值與成立條件。",
      "能寫出缺資料也會擋下的設計檢查。",
      "能分清缺陷、故障、失效，並把一次異常接回設計與製程紀錄。"
    ],
    "refs": [
      {
        "t": "BFO 2020 官方儲存庫（ISO/IEC 21838-2）",
        "url": "https://github.com/BFO-ontology/BFO-2020"
      },
      {
        "t": "IOF Ontology 官方儲存庫（Core 模組）",
        "url": "https://github.com/iofoundry/ontology"
      },
      {
        "t": "J. Beverley, D. Limbaugh, E. Merrell, P. M. Koch, B. Smith, Capabilities: An Ontology",
        "url": "https://arxiv.org/abs/2405.00183"
      },
      {
        "t": "W3C Shapes Constraint Language (SHACL)",
        "url": "https://www.w3.org/TR/shacl/"
      },
      {
        "t": "OMG Systems Modeling Language (SysML) 2.0 規格",
        "url": "https://www.omg.org/spec/SysML/2.0/"
      },
      {
        "t": "IEC 60050-192 國際電工詞彙：可信賴度（failure、fault）",
        "url": "https://electropedia.org/iev/iev.nsf/IEVref_xref/en:192-03-01"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "燈都關了，電流怎麼還在？"
      },
      {
        "t": 98,
        "title": "原子排得亂，電子照樣跑得快"
      },
      {
        "t": 167,
        "title": "照光時，多出來的電子從哪來？"
      },
      {
        "t": 282,
        "title": "關燈之後，亮點怎麼熄滅？"
      },
      {
        "t": 403,
        "title": "用 SS 數缺陷，數到的是什麼？"
      },
      {
        "t": 502,
        "title": "SS 小的那顆，缺陷一定比較少嗎？"
      },
      {
        "t": 625,
        "title": "到底要等多久，才能開始量？"
      },
      {
        "t": 729,
        "title": "讀論文、寫紀錄：先把條件對齊"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "非晶銦鎵鋅氧化物",
        "en": "a-IGZO",
        "d": "非晶氧化物半導體，常作薄膜電晶體（TFT）通道，能在低熱預算下製作。"
      },
      {
        "zh": "閘極介電層電容",
        "en": "Gate dielectric capacitance",
        "m": "C_{ox}=\\varepsilon/t_{ox}",
        "d": "單位面積的閘極電容。介電常數高、厚度薄，電容就大。"
      },
      {
        "zh": "介面缺陷密度",
        "en": "Interface trap density",
        "m": "D_{it}",
        "d": "通道與介電層交界處，單位面積、單位能量的缺陷數。以 cm⁻²eV⁻¹ 表示時，對應電容是 q·Dit。"
      },
      {
        "zh": "等效缺陷密度上限",
        "en": "Equivalent trap density (upper bound)",
        "m": "D_{eq}",
        "d": "把 SS 超出下限的部分全部算成缺陷得到的值，介面與體缺陷混在一起。"
      },
      {
        "zh": "持續光電導",
        "en": "Persistent photoconductivity (PPC)",
        "d": "停止照光後，導電度長時間維持偏高的現象。"
      },
      {
        "zh": "響應度",
        "en": "Responsivity",
        "m": "R=I_{ph}/P_{in}",
        "d": "每瓦入射光產生多少光電流，單位 A/W。要和偏壓、光功率、波長一起報。"
      },
      {
        "zh": "比偵測度",
        "en": "Specific detectivity",
        "m": "D^{*}",
        "d": "扣除面積與頻寬影響後的偵測能力，單位 Jones。雜訊用推算值時，結果可能偏樂觀。"
      },
      {
        "zh": "低頻雜訊 Hooge 模型",
        "en": "Hooge model of 1/f noise",
        "d": "用遷移率漲落解釋 1/f 雜訊的經驗模型。"
      }
    ],
    "points": [
      "a-IGZO（非晶銦鎵鋅氧化物）沒有長程晶格，電子仍跑得快，因為傳導帶主要由銦的 5s 軌域組成，球形軌域對鍵角紊亂不敏感。它用於高解析 LCD 與 OLED 背板，部分取代非晶矽；開關仍受熱放射極限，室溫 SS 下限約 60 mV/dec。",
      "由 SS 算出的缺陷密度是「等效上限」：Deq＝Dit＋tch·Nbulk＝(Cox/q)(SS/SSmin−1)。單一 SS 分不出介面缺陷與體缺陷，公式也忽略空乏層電容。體缺陷寫成 tch·Nbulk 是薄膜近似，通道厚度要明顯小於屏蔽長度才成立。",
      "比 SS 之前，先比閘極電容與溫度。300 K 下，SS 128.4 mV/dec、SiO₂ 100 nm 的 Deq 約 2.49×10¹¹ cm⁻²eV⁻¹；SS 95、HfO₂ 20 nm（εr 取 20）卻是 3.29×10¹²。SS 較小的那顆，等效上限反而大約 13 倍。",
      "關燈後電流降不回原值，叫持續光電導（PPC）。已發表元件的衰減超過 1800 秒，固定靜置 5–10 分鐘不保證回到基線。量測前監測暗電流與臨界電壓（Vth），達到事先訂的漂移判準才量，並記下靜置時間與照光史。曲線變平不等於回到基線：判準要同時看「離基線多遠」和「又變了多少」。",
      "兩篇 IGZO 日盲紫外光電晶體研究可看出取捨趨勢：一顆零閘壓響應度 3.2×10⁵ A/W、D* 1.4×10¹⁶ Jones，衰減超過 1800 秒（加同步閘極脈衝後小於 25 µs）；另一顆低氧空缺元件為 215 A/W、6.0×10¹⁵ Jones、1.2 ms。兩篇摘要都沒寫光功率，第二篇也沒寫閘壓，條件沒對齊，不能拿來排名，也不能當因果證明。引用 D* 前先查雜訊是否實測。",
      "缺陷模型分兩層寫。氧空缺部位、氫、過氧化物組態是「承載者」；「能捕捉或放出電子」才是傾向。薄膜體區、背通道、近汲極區是物質的一部分，不是 BFO（Basic Formal Ontology，基本形式本體）的 Site（孔、槽這類非物質場所）。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 8,
    "id": "u08",
    "level": "overview",
    "phase": 3,
    "title": "a-IGZO 薄膜電晶體：缺陷、光電流與讀數的界線",
    "hook": "關燈半小時，電流為什麼回不去？",
    "goals": [
      "能說出由次臨界擺幅（SS，電流變 10 倍要加的閘壓）算缺陷密度時，算得到什麼、分不出什麼。",
      "能設計照光後的量測前檢查，而不是只靠固定靜置時間。",
      "能列出比較兩篇光電元件數據前要對齊的條件。"
    ],
    "disclaimer": "紫外光（UV）安全：低壓汞燈主要輸出 254 nm。角膜炎症狀常在 6–12 小時後才出現，當下沒感覺不代表沒事。使用封閉遮光箱並設開蓋即停，配戴對應波長的護目與皮膚遮蔽；光源是否產生臭氧依原廠規格確認。曝露限值依標準與單位規定；仍以所屬單位環安規定與負責人核可為準。",
    "refs": [
      "Nomura, K. et al. (2004). Room-temperature fabrication of transparent flexible thin-film transistors using amorphous oxide semiconductors. Nature, 432, 488. doi:10.1038/nature03090",
      "Yao et al. (2024). Amorphous IGZO MIS phototransistor with HfO₂ gate dielectrics for high sensitivity solar-blind ultraviolet detection. IEEE Trans. Electron Devices, 71, 6743. doi:10.1109/TED.2024.3457573",
      "Yao et al. (2026). The effect of oxygen vacancy on ultraviolet response of IGZO phototransistor. IEEE Trans. Electron Devices, 73, 449. doi:10.1109/TED.2025.3633650",
      "NIOSH Publication 2009-105（254 nm 紫外線曝露限值的出處；本單元不引用數值）"
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "升溫之後，兩條線越靠越近"
      },
      {
        "t": 91,
        "title": "三層薄膜，怎麼記住 0 和 1？"
      },
      {
        "t": 172,
        "title": "讀取窗口，要怎麼量才算數？"
      },
      {
        "t": 287,
        "title": "是誰把窗口吃掉的？"
      },
      {
        "t": 401,
        "title": "同一批數據，為什麼兩張圖都是直線？"
      },
      {
        "t": 532,
        "title": "三道關卡：換溫度、換厚度、反推介電常數"
      },
      {
        "t": 646,
        "title": "擬合之前，先寫什麼會推翻我"
      },
      {
        "t": 745,
        "title": "一顆分得出，一整批呢？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "電阻式記憶體",
        "en": "Resistive random-access memory",
        "c": "RRAM",
        "d": "用薄膜電阻的高低來存資料的記憶體。本單元的例子是 HfO₂（氧化鉿）薄膜。"
      },
      {
        "zh": "高阻態與低阻態",
        "en": "High / low resistance state",
        "c": "HRS / LRS",
        "d": "元件的兩個電阻狀態，分別代表兩個資料值。"
      },
      {
        "zh": "讀取窗口",
        "en": "Read window",
        "m": "R_{HRS}/R_{LRS}",
        "d": "高阻值除以低阻值。越接近 1 越難分辨。兩個值要在同一讀取電壓、同一溫度下量。"
      },
      {
        "zh": "活化能",
        "en": "Activation energy",
        "m": "E_a",
        "d": "描述電導對溫度有多敏感的能量。把 ln G（電導取自然對數）對 1/(kT) 作圖（k 是波茲曼常數），斜率的負值就是它。"
      },
      {
        "zh": "蕭特基發射",
        "en": "Schottky emission",
        "d": "載子靠熱能越過電極與絕緣層之間的能量障礙。"
      },
      {
        "zh": "普爾－法蘭克發射",
        "en": "Poole–Frenkel emission",
        "c": "PF",
        "d": "卡在絕緣層陷阱裡的載子，在電場幫忙下靠熱能跳出來。"
      },
      {
        "zh": "空間電荷限制電流",
        "en": "Space-charge-limited current",
        "c": "SCLC",
        "d": "注入的電荷多到自己形成電場，反過來限制後面的電流。"
      },
      {
        "zh": "光頻介電常數",
        "en": "Optical dielectric constant",
        "m": "\\varepsilon_{opt}\\approx n^2",
        "d": "變化太快、離子跟不上時的介電常數，約等於折射率 n 的平方，比低頻量到的靜態值小。"
      }
    ],
    "points": [
      "教學示意｜合成資料：讀取電壓 0.1 V，溫度從 300 K 升到 420 K，高阻由 204,815.8 Ω 掉到 9,144.4 Ω，低阻由 1,194.5 Ω 掉到 862.5 Ω。高低阻比從約 171 倍剩 10.6 倍。高阻態對溫度敏感得多，所以窗口是被它吃掉的。分 0 和 1 的電流界線（參考線）也要顧到使用溫度：固定在 300 K 倍數上的正中間 6.4 µA 時，400 K 的高阻讀到 7.4 µA，會被認成低阻，那時窗口還有約 15 倍；改固定在 420 K 的正中間 35.6 µA，這顆合成元件冷熱都讀得對。",
      "這組資料的活化能 0.28 eV 與 0.03 eV，是產生資料時就設好的；擬合只是把它找回來。它示範算法，不能證明任何元件的物理機制。真實元件也不要把直線外推到沒量過的溫度。",
      "一條漂亮的直線證明不了機制。至少換幾個溫度、換幾種膜厚、再反推介電常數。無陷阱或單一能階淺陷阱的 SCLC，同一電壓下電流密度和厚度的 3 次方成反比；陷阱能量呈指數分布時會隨厚度掉得更快，不能只因為不是 3 次方就排除 SCLC。",
      "介電常數要用對。蕭特基與 PF 用光頻值，拿該材料的 n² 來比（SiO₂ 約 2.1，HfO₂ 約 3.6–4.4，TiO₂ 約 6 以上），不要套一個通用範圍。SCLC 用靜態值。同一批資料換一組座標要重新擬合，反推值不會固定差 4 倍。",
      "先寫好推翻條件，例如「活化能的 95% 信賴區間下限低於預設值」或「熱活化模型擬合輸給其他模型」。耐久度要看多顆元件、各循環的高低阻分布，不只挑最好的一顆。差異「不顯著」只表示證據不足，不等於沒有效應。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 9,
    "id": "u09",
    "phase": 3,
    "level": "overview",
    "title": "讀取窗口與漏電機制：一條直線還不算證據",
    "hook": "升溫後，記憶體還分得出 0 和 1 嗎？",
    "goals": [
      "能在同一讀取電壓下算高低阻比，並說明升溫為什麼讓讀取窗口變小；報窗口時附上溫度、讀取電壓、顆數與最差值",
      "能列出判斷薄膜漏電機制要做的三道檢查：換溫度、換厚度、反推介電常數",
      "能在擬合前寫下什麼結果會推翻自己的假說"
    ],
    "refs": [
      "F.-C. Chiu, “A Review on Conduction Mechanisms in Dielectric Films,” Advances in Materials Science and Engineering, 2014. DOI: 10.1155/2014/578168",
      "E. W. Lim and R. Ismail, “Conduction Mechanism of Valence Change Resistive Switching Memory: A Survey,” Electronics, 4(3), 586–613, 2015. DOI: 10.3390/electronics4030586",
      "P. Mark and W. Helfrich, “Space-Charge-Limited Currents in Organic Crystals,” Journal of Applied Physics, 33(1), 205–215, 1962. DOI: 10.1063/1.1728487",
      "M. Lanza et al., “Standards for the Characterization of Endurance in Resistive Switching Devices,” ACS Nano, 15(11), 17214–17231, 2021. DOI: 10.1021/acsnano.1c06980（研究社群的建議，不是國際標準）"
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "變好了，功勞算誰的？"
      },
      {
        "t": 89,
        "title": "不能再烤，才請來二氧化碳"
      },
      {
        "t": 210,
        "title": "同樣的壓力，一加熱會怎樣？"
      },
      {
        "t": 322,
        "title": "開高壓之前，先過這一關"
      },
      {
        "t": 403,
        "title": "多做幾組，功勞才拆得開"
      },
      {
        "t": 520,
        "title": "多 4 分，算不算合作？"
      },
      {
        "t": 650,
        "title": "換成透明電極，好壞重新算"
      },
      {
        "t": 743,
        "title": "曲線貼得很準，答案就只有一個嗎？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "超臨界流體",
        "en": "Supercritical fluid",
        "c": "SCF",
        "d": "溫度和壓力都超過臨界點的流體。氣體和液體的分界消失，性質介於兩者之間。CO₂ 的臨界點約 31 °C、7.38 MPa。"
      },
      {
        "zh": "缺陷鈍化",
        "en": "Defect passivation",
        "d": "讓材料裡會抓住載子或造成漏電的缺陷變得不活躍。"
      },
      {
        "zh": "熱預算",
        "en": "Thermal budget",
        "d": "元件在製程中承受的溫度與時間的累積。要算全部步驟，不只最後一道。"
      },
      {
        "zh": "共溶劑",
        "en": "Co-solvent",
        "d": "少量混進超臨界 CO₂ 的另一種物質，例如水氣或氧氣，用來參與反應或幫忙溶解。"
      },
      {
        "zh": "協同作用",
        "en": "Interaction effect",
        "m": "G5-G3-G4+G2",
        "d": "兩個因子一起用的效果，超過各自效果直接相加的部分。"
      },
      {
        "zh": "半導體元件模擬",
        "en": "Technology computer-aided design",
        "c": "TCAD",
        "d": "用電腦解半導體方程式，模擬製程與元件電性。"
      },
      {
        "zh": "透明導電氧化物",
        "en": "Transparent conducting oxide",
        "c": "TCO",
        "d": "又透光又導電的氧化物薄膜，例如 ITO（氧化銦錫）、AZO（摻鋁氧化鋅）、GZO（摻鎵氧化鋅）。"
      },
      {
        "zh": "Haacke 品質因子",
        "en": "Haacke figure of merit",
        "m": "\\phi=T^{10}/R_s",
        "d": "同時看穿透率 T 與片電阻 Rs 的指標，越大越好。它不包含穩定性。"
      }
    ],
    "points": [
      "高壓安全先過關：只用合格、有額定值的壓力容器並裝洩壓裝置，要有通風與氣體偵測。CO₂ 快速洩壓會急冷，並積在低處排擠氧氣；濃度高時 CO₂ 本身也會傷人，只量氧氣不夠。換成氮氣一樣有窒息風險。可燃、毒性、氧化性氣體另有要求。NH₃ 遇 CO₂ 會生成固態胺基甲酸銨，可能堵住管路與洩壓路徑。能不能做，以所屬單位環安規定與負責人核可為準。",
      "協同作用看四組相減 G5 − G3 − G4 + G2，並附信賴區間。G2 是同溫常壓惰性氣體，G3 只加共溶劑（分壓要和 G5 相同），G4 只用高壓 CO₂，G5 兩個都用。教學示意｜合成資料：四組依序 10、14、16、20，G5 比單一因子最好的一組多 4，但 20 − 14 − 16 + 10 = 0，95% 信賴區間約 −3.5 到 +3.5：這組資料看不出協同，但看不出不等於沒有。",
      "反應物分壓要對等。常壓組的反應物分壓通常遠低於高壓組，差距可能只是濃度效應。要另做 G6：同溫、同反應物分壓、不含 CO₂ 的高壓氣體組。G5 勝過 G6，才比較能說 CO₂ 本身有貢獻。",
      "超臨界不等於像液體。純 CO₂ 同在 20.7 MPa，120 °C 的密度約 417 kg/m³，300 °C 只剩約 198 kg/m³，行為已接近理想氣體（這是物性比較，不是製程條件建議）。高溫下看到改善，要先扣掉再加熱、氧氣（共溶劑）與高壓氣體的作用。高壓 CO₂ 組和高壓氮氣組都是超臨界，只比這兩組，分不開「超臨界」和「高壓」。",
      "TCAD 曲線貼得漂亮，不代表參數正確。單一條 Id–Vg（汲極電流對閘極電壓）曲線，常有很多組缺陷參數都擬合得好。要加上變溫、多頻電容–電壓、不同通道長度等獨立量測來收斂；模擬值和實測值分開存。",
      "無銦不等於沒有關鍵原料：鎵和鋁都在歐盟的關鍵原料清單上，銦反而不在。比較透明導電膜時，穿透率（影片說的透光率）88%、片電阻 12 Ω/□ 的膜，品質因子約 0.023 Ω⁻¹；81%、6.5 Ω/□ 約 0.019 Ω⁻¹。片電阻低很多的那片反而較差。濕熱穩定性要另外測。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 10,
    "id": "u10",
    "phase": 3,
    "level": "overview",
    "title": "超臨界流體鈍化與透明導電膜：改善是誰造成的",
    "hook": "真的是超臨界的功勞嗎？",
    "disclaimer": "安全提醒：高壓與超臨界實驗有爆裂、窒息、中毒與火災風險。本單元只講實驗設計與判讀，不提供任何操作條件。動手前要完成所屬單位訓練並取得授權，一律以所屬單位環安規定與負責人核可為準。",
    "goals": [
      "能用四組相減判斷高壓 CO₂ 與共溶劑有沒有協同作用，並看懂它的信賴區間",
      "能說明同樣壓力下升溫，超臨界 CO₂ 為什麼越來越不像液體",
      "能指出單一條 Id–Vg 曲線常常定不出唯一的缺陷參數",
      "能說出高壓實驗的主要危害，以及由誰核可"
    ],
    "refs": [
      {
        "t": "NIST Chemistry WebBook：流體熱物性（CO₂ 臨界點與密度）",
        "url": "https://webbook.nist.gov/chemistry/fluid/"
      },
      "R. Span and W. Wagner, “A New Equation of State for Carbon Dioxide …,” Journal of Physical and Chemical Reference Data, 25(6), 1509–1596, 1996. DOI: 10.1063/1.555991",
      {
        "t": "HSE（英國健康安全署）：CO₂ 重大危害",
        "url": "https://www.hse.gov.uk/carboncapture/major-hazard.htm"
      },
      {
        "t": "PubChem：Ammonium carbamate（胺基甲酸銨）",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/Ammonium-carbamate"
      },
      "G. Haacke, “New figure of merit for transparent conductors,” Journal of Applied Physics, 47(9), 4086–4089, 1976. DOI: 10.1063/1.323240",
      "C.-T. Tsai et al., “A low temperature fabrication of HfO₂ films with supercritical CO₂ fluid treatment,” Journal of Applied Physics, 103(7), 074108, 2008. DOI: 10.1063/1.2844496",
      "J. H. Noh et al., “Reversible change in electrical and optical properties in epitaxially grown Al-doped ZnO thin films,” Journal of Applied Physics, 104(7), 073706, 2008. DOI: 10.1063/1.2987472",
      {
        "t": "Regulation (EU) 2024/1252（歐盟關鍵原料法，附件 II）",
        "url": "https://eur-lex.europa.eu/eli/reg/2024/1252/oj"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "螢幕上寫 10 pA，是誰的電流？"
      },
      {
        "t": 85,
        "title": "絕緣這麼好，怎麼還會漏電？"
      },
      {
        "t": 172,
        "title": "不換絕緣，怎麼讓漏電變小？"
      },
      {
        "t": 267,
        "title": "Guard 包在外面，就是接地嗎？"
      },
      {
        "t": 349,
        "title": "掃描一加快，11 pA 又回來了？"
      },
      {
        "t": 465,
        "title": "數字一直跳，要等多久才能記？"
      },
      {
        "t": 601,
        "title": "曲線怪怪的，先懷疑誰？"
      },
      {
        "t": 701,
        "title": "結果怎麼寫，別人才接得下去？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "電源量測單元",
        "en": "Source Measure Unit (SMU)",
        "d": "能輸出電壓或電流、同時量回另一個量的儀器。"
      },
      {
        "zh": "保護端",
        "en": "Guard",
        "d": "由儀器驅動到與訊號端幾乎同電位的導體，讓絕緣兩端沒有壓差、減少漏電。它帶電，不是接地。"
      },
      {
        "zh": "互鎖",
        "en": "Interlock",
        "d": "治具蓋或屏蔽箱打開時切斷高壓的裝置。儀器腳位不能取代另外設計的人員保護迴路。"
      },
      {
        "zh": "位移電流",
        "en": "Displacement current",
        "m": "I\\approx C\\,\\dfrac{dV}{dt}",
        "d": "電壓變化時對電容充放電的電流，掃得越快越大。"
      },
      {
        "zh": "積分時間（市電週期數）",
        "en": "Number of Power Line Cycles (NPLC)",
        "d": "一次讀值積分幾個市電週期。整數倍能抵銷市電干擾，但量得比較慢。"
      },
      {
        "zh": "限流值",
        "en": "Compliance",
        "m": "I_{cc}",
        "d": "儀器嘗試守住的電流上限。瞬間仍可能超過。"
      },
      {
        "zh": "擴充不確定度",
        "en": "Expanded uncertainty",
        "m": "U=k\\,u_c",
        "d": "合成標準不確定度乘上涵蓋因子 k。報告時要寫 k 與估算依據。"
      },
      {
        "zh": "國際計量詞彙",
        "en": "International Vocabulary of Metrology (VIM)",
        "d": "量測名詞的國際定義文件，引用時寫版本號。"
      }
    ],
    "points": [
      "先估假電流，再相信讀值。10 V 跨在 1 TΩ 的絕緣上就漏 10 pA（10⁻¹¹ A）。以 Keithley 2636B 的 SMU（Source Measure Unit，電源量測單元）規格估：Guard 偏移電壓小於 4 mV（電流小於 10 mA 時），殘漏最多約 4 fA（4×10⁻¹⁵ A），改善約 2500 倍。機型不同就查自己的規格，並實測開路時的讀值。",
      "掃太快會看到假遲滯。位移電流約等於電容乘上電壓變化率，例如 0.1 pF、100 V/s 就是 10 pA。只看迴圈方向分不出它和電荷捕捉；改掃描速率，看迴圈寬度是否約正比於速率。拉長積分時間 NPLC（以市電週期為單位）可壓市電干擾，解不了漏電與介電吸收。也要等讀值穩定再記：把迴路簡化成一個電阻乘一個電容，1 GΩ × 100 pF 的時間常數是 0.1 秒：等 1 個時間常數到約 63%，等 7 個差不到千分之一。實際線路剛加電壓時，常先衝出一股電流再慢慢退，這個簡化模型沒有算進去；所以要看讀值的中心停了沒有，不要只背秒數。",
      "曲線偏了，先列候選再測。0.96 V 的壓降在 10 µA 需要約 96 kΩ，在 1 nA 需要約 960 MΩ；所以用低電流定電流法取 Vth（臨界電壓）時，接觸電阻通常不是首要嫌疑。偏壓應力、光照、殘留電荷都列為待查線索，用重新紮針與參考元件分辨。高電流區線性外插時，差的接觸仍可能造成偏差。",
      "限流（compliance）不保證不過衝。限流電路要時間反應，寄生電容在 forming／SET（電阻式記憶體第一次導通／寫成低阻）瞬間放電，實際電流可能超過設定值。限流元件緊鄰待測物（例如一顆電晶體串一顆記憶體的 1T1R）可減少寄生電容。",
      "不確定度的 A 類、B 類分的是評估方法，不是隨機與系統誤差。例：量 10 次、標準差 0.019 V，得 A 類 0.0060 V；B 類 0.0040 V；兩者不相關時合成 0.0072 V，乘 k＝2 得 0.014 V。本例有效自由度約 19，要講 95% 時 k 約 2.09；若只有 10 次重複量的 A 類（自由度 9），k 約 2.26。名詞定義引用要寫版本：至 2026-12-31，VIM（國際計量詞彙）現行版是第 3 版，第 4 版尚未發布。",
      "Guard 帶電：它和 Force 同電位，不是接地。超過 30 Vrms／42 Vpeak 要用完整包住待測物的屏蔽罩並接互鎖。關掉輸出不等於已放電。實際作業以所屬單位環安規定與負責人核可為準。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 11,
    "id": "u11",
    "level": "overview",
    "phase": 4,
    "title": "微弱電流量測：假電流、Guard 與不確定度",
    "hook": "螢幕上的 10 pA 是元件的嗎？",
    "goals": [
      "能用歐姆定律估出漏電流，判斷讀值裡可能混了多少假電流。",
      "能改變掃描速率，分辨讀值裡的位移電流。",
      "能說明 Guard 端為什麼要當帶電端處理。",
      "能寫出附單位、來源與不確定度的量測結果。"
    ],
    "disclaimer": "高壓與 Guard 帶電安全：Guard 端與 Force（Output HI）同電位，Force 有危險電壓時 Guard 也有。把 Guard 視同帶電端，不可徒手碰，也不接到地、機殼、其他輸出或另一個 Guard。接地屏蔽、機殼接地、互鎖缺一不可，互鎖不得短接或繞過；能開輸出不代表沒有電擊風險。關閉輸出不等於已放電：改接線前移除電源，用合格方式放掉電容與纜線的電荷，用量表確認無電壓後才碰。靜電腕帶會讓身體接地，高壓作業是否配戴由單位安全負責人決定。以上不是完整作業程序，仍以所屬單位環安規定與負責人核可為準。",
    "refs": [
      {
        "t": "Keithley 2636B 規格書",
        "url": "https://download.tek.com/document/SPEC-2636B_B_May2013.pdf"
      },
      {
        "t": "Keithley Series 2600 Reference Manual（Guard 與互鎖警語）",
        "url": "https://download.tek.com/manual/2600S-901-01(C-Jan2008)(Ref).pdf"
      },
      {
        "t": "Keithley 2606B Reference Manual（輸出關閉模式與安全屏蔽）",
        "url": "https://download.tek.com/manual/2606B-901-01C_Nov_2021_Reference.pdf"
      },
      {
        "t": "Keysight B1500A Configuration and Connection Guide",
        "url": "https://www.keysight.com/us/en/assets/9018-03610/reference-guides/9018-03610.pdf"
      },
      {
        "t": "JCGM 100:2008 量測不確定度表示指引（GUM）",
        "url": "https://www.bipm.org/documents/20126/2071204/JCGM_100_2008_E.pdf"
      },
      {
        "t": "BIPM JCGM 出版品頁（VIM 現行版）",
        "url": "https://www.bipm.org/en/committees/jc/jcgm/publications"
      },
      "Hartung, W. et al. (2015). In-Situ Measurements of the Secondary Electron Yield in an Accelerator Environment: Instrumentation and Methods. Nuclear Instruments and Methods in Physics Research A, 783, 95–109. doi:10.1016/j.nima.2015.01.092",
      "Kinoshita, K. et al. (2008). Reduction in the reset current in a resistive random access memory consisting of NiOx brought about by reducing a parasitic capacitance. Applied Physics Letters, 93, 033506. doi:10.1063/1.2959065"
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "曲線往左跑，查詢卻說 0 筆"
      },
      {
        "t": 111,
        "title": "門檻寫 0.5，為什麼抓不到？"
      },
      {
        "t": 205,
        "title": "問同一台儀器，撈出一整串"
      },
      {
        "t": 301,
        "title": "回來兩列，就是兩次異常？"
      },
      {
        "t": 385,
        "title": "溫度查到 0 筆，就是沒事？"
      },
      {
        "t": 523,
        "title": "量測前載台 61 度，就是它？"
      },
      {
        "t": 664,
        "title": "交給電腦天天查，就不會漏？"
      },
      {
        "t": 774,
        "title": "下次看到 0 筆，先問四件事"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "知識圖譜",
        "en": "Knowledge graph",
        "d": "用節點與關係記下「誰、用什麼、何時、得到什麼」，讓資料能跨檔案查詢。"
      },
      {
        "zh": "數位執行緒",
        "en": "Digital thread",
        "d": "用一致的識別碼把設計、製程、量測與維護紀錄串起來，可以前後追溯。"
      },
      {
        "zh": "中繼資料",
        "en": "Metadata",
        "d": "描述資料的資料，例如誰在何時用哪台儀器量、原檔在哪裡。"
      },
      {
        "zh": "雜湊值",
        "en": "Hash",
        "c": "SHA-256",
        "d": "由檔案內容算出的固定長度指紋。內容一改就不同，用來核對原檔是否被動過。"
      },
      {
        "zh": "語意提升",
        "en": "Semantic lifting",
        "d": "把 JSON、CSV 這類資料轉成帶明確類別與關係的圖譜資料。"
      },
      {
        "zh": "SPARQL 查詢語言",
        "en": "SPARQL",
        "c": "SELECT ... WHERE",
        "d": "查詢 RDF（三元組資料模型）的 W3C 標準語言。串脈絡用它，查必填缺漏交給 SHACL。"
      },
      {
        "zh": "世界協調時間",
        "en": "Coordinated Universal Time",
        "c": "UTC",
        "d": "各地時間換算的共同基準，臺灣時間比它快 8 小時。紀錄器常用 UTC 寫檔，比對前要先換算。"
      },
      {
        "zh": "資料模型定義語言",
        "en": "LinkML",
        "d": "用一份 YAML 定義類別與欄位，再產生 SHACL 等其他格式的工具。"
      }
    ],
    "points": [
      "大檔留原處，圖譜只記脈絡與特徵。美國系統工程研究中心（SERC）公開手冊的機台資料示範，只交換中繼資料與統計參數，低階原始資料不寫進三元組資料庫。圖譜裡再留原檔位置與雜湊值，之後才找得回、核得對。這是做法示範，不是國際標準。",
      "查到的只是待查線索。只憑「同一台儀器」把維護紀錄接到量測，不比時間、不比探針，乾淨的批次也會帶出無關紀錄。一筆量測配兩筆紀錄還會變成兩列，不代表兩次異常。查詢要限時間窗（例如量測前 24 小時），並接到同一個載台或分析儀、探針與當時的環境。時刻要連時區一起記：對錯時區可能查到 0 筆，也可能查到錯的那一筆。",
      "篩漂移要看絕對值。用臨界電壓偏移量 ΔVth 的絕對值大於 0.5 V（教學門檻）來篩，才不會漏掉負向漂移（例如 −0.62 V 或 −0.96 V）；輸出保留正負號。查到 0 筆，只代表「這樣問，沒有查到」，不代表沒有異常：先檢查門檻、編號、時間範圍，再問有沒有人記。",
      "重測恢復不是鐵證。氧化物薄膜電晶體受偏壓或照光後的臨界電壓偏移，移除應力後可能部分甚至幾乎全部回復，快慢從數十秒到數千秒以上。換針、關門後恢復正常，不能單獨證明原本是量測失誤。一次改一個變因、加控制元件、記下兩次量測的間隔。",
      "有檢查規則不等於沒有死角。手寫規則可能因旗標被刪、參數名稱改了大小寫、單位亂填而放行。LinkML 產生的 SHACL（資料形狀檢查）預設是封閉形狀，資料欄位和定義對不上也會出問題。好批次與壞批次都要拿來測。",
      "自動化的權限要收窄。建議動作只能用清單內的名稱，並做格式檢查。n8n（流程自動化工具）2.0 起，本機檔案監看節點預設停用，讀寫檔案也限定資料夾；這是安全考量，放寬前要知道自己開了什麼。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 12,
    "id": "u12",
    "level": "overview",
    "phase": 4,
    "title": "實驗室知識圖譜：把異常量測追回現場",
    "hook": "異常曲線怎麼追回現場？",
    "goals": [
      "能分清哪些資料留原檔、哪些進知識圖譜。",
      "能把查詢結果當待查線索，並設計一次只改一個變因的重測。",
      "能指出自動檢查與自動化流程的缺口。"
    ],
    "refs": [
      "Systems Engineering Research Center (SERC). Handbook on Digital Engineering with Ontologies, v2.0（公開手冊，非國際標準）",
      "Lee, S. et al. (2015). Oxygen defect-induced metastability in oxide semiconductors probed by gate pulse spectroscopy. Scientific Reports, 5, 14902. doi:10.1038/srep14902",
      "Lee, J.-M. et al. (2008). Bias-stress-induced stretched-exponential time dependence of threshold voltage shift in InGaZnO thin film transistors. Applied Physics Letters, 93, 093504. doi:10.1063/1.2977865",
      "Chen, C. et al. (2009). Density of States of a-InGaZnO From Temperature-Dependent Field-Effect Studies. IEEE Transactions on Electron Devices, 56(6), 1177–1183. doi:10.1109/TED.2009.2019157",
      "Takechi, K. et al. (2009). Temperature-Dependent Transfer Characteristics of Amorphous InGaZnO4 Thin-Film Transistors. Japanese Journal of Applied Physics, 48(1R), 011301. doi:10.1143/JJAP.48.011301",
      "Chang, G.-W. et al. (2014). Temperature-Dependent Instability of Bias Stress in InGaZnO Thin-Film Transistors. IEEE Transactions on Electron Devices, 61(6), 2119–2124. doi:10.1109/TED.2014.2319105",
      "Li, S. et al. (2019). A Unified Degradation Model of a-InGaZnO TFTs Under Negative Gate Bias With or Without an Illumination. IEEE Journal of the Electron Devices Society, 7, 1063–1071. doi:10.1109/JEDS.2019.2946383",
      {
        "t": "W3C：SPARQL 1.1 Query Language",
        "url": "https://www.w3.org/TR/sparql11-query/"
      },
      {
        "t": "W3C：Shapes Constraint Language (SHACL)",
        "url": "https://www.w3.org/TR/shacl/"
      },
      {
        "t": "LinkML SHACL 產生器說明",
        "url": "https://linkml.io/linkml/generators/shacl.html"
      },
      {
        "t": "n8n 2.0 重大變更說明",
        "url": "https://docs.n8n.io/2-0-breaking-changes/"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "總良率上升，要報喜嗎？"
      },
      {
        "t": 80,
        "title": "三條都掉，指針憑什麼往上？"
      },
      {
        "t": 193,
        "title": "0.38 拆開，誰推誰拉？"
      },
      {
        "t": 296,
        "title": "數字變小，就確定退步了嗎？"
      },
      {
        "t": 423,
        "title": "同一盒晶粒，良率有幾個答案？"
      },
      {
        "t": 522,
        "title": "良率掉了，先去轉旋鈕？"
      },
      {
        "t": 642,
        "title": "多對 6 張，算不算進步？"
      },
      {
        "t": 749,
        "title": "週會最後兩題：選哪個？怎麼報？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "辛普森悖論",
        "en": "Simpson's paradox",
        "d": "分組看是一個方向，合併起來卻變成相反方向。常見原因是各組占比變了。"
      },
      {
        "zh": "製程效應／組合效應",
        "en": "Rate effect / Mix effect",
        "d": "總良率的變化拆成兩塊：各產品良率變了多少，以及各產品占比變了多少。這種拆法叫 Kitagawa 分解。"
      },
      {
        "zh": "百分點",
        "en": "Percentage point",
        "c": "pp",
        "d": "兩個百分比直接相減的單位。良率 89% 到 90% 是增加 1 個百分點。"
      },
      {
        "zh": "指數加權移動平均",
        "en": "Exponentially weighted moving average",
        "c": "EWMA",
        "d": "把最近和過去的量測值加權平均，越新的權重越大，用來抓持續的小偏移。"
      },
      {
        "zh": "Shewhart 管制圖",
        "en": "Shewhart control chart",
        "d": "傳統管制圖。最基本的用法是單點超出平均加減 3 倍標準差（3σ）就示警。"
      },
      {
        "zh": "保留盲測集",
        "en": "Held-out test set",
        "d": "調整方法的期間完全不看、定案後才打開的一批題目或樣品。"
      },
      {
        "zh": "McNemar 檢定",
        "en": "McNemar's test",
        "d": "同一批題目比較兩種做法時，只看結果不一樣的題目：救回幾題、弄壞幾題。"
      },
      {
        "zh": "Pareto 支配",
        "en": "Pareto dominance",
        "d": "方案甲每一項都不比乙差，至少一項更好，就說甲支配乙。沒被任何方案支配的組成 Pareto 前緣。"
      }
    ],
    "points": [
      "教學示意｜合成資料：總良率 89.66% → 90.04%（兩期各 10,000 顆），看起來多 0.38 個百分點，但 95% 區間約 −0.46 到 +1.22，含 0，統計上還不能說確實上升。這個區間把每顆晶粒當獨立樣本；同一晶圓的晶粒常一起好壞，實際的不確定度通常更大。",
      "分產品看，三條線的良率數字都下降：成熟品 95.01→93.31、中階品 88.51→86.01、先進品 84.00→83.14（%）。前兩條的區間不含 0；先進品 −3.24 到 +1.53，單看它還不能說退步。Kitagawa 分解（影片只說「拆成兩塊」）：製程效應 −1.77、組合效應 +2.15，相加是 +0.38 個百分點。高良率產品占比變大，蓋住了下滑。",
      "調機台前，先看管制圖有沒有超出平常的晃動。製程本來穩定時，每批都把偏差全額反向補回去，標準差反而變成約 1.41 倍；真的偏掉而且留在那裡，才該調整。延伸閱讀（影片沒講）：抓小偏移不能只靠單點 3σ。另一組合成的臨界電壓資料（平均 0.40 V、σ＝0.08 V），從第 21 批起加 0.12 V（1.5σ）：EWMA（λ＝0.2、L＝3）第 23 批示警，「3 點中 2 點超過 2σ」第 22 批就示警，單點 3σ 到第 30 批都沒有。一次示範不能排名；要重複模擬很多次，一起比偵測延遲和誤報率。",
      "比良率之前先講清楚口徑：以晶粒、晶圓還是批為分母；第幾次測（重測算第一次還是最後一次）；排除了哪些樣品；用哪段日期。影片裡同一盒 25 顆晶粒，照不同口徑算出 76%、70%、84%、85%、90% 五個答案。",
      "「多對幾題」要看配對結果，也要看題目有沒有看過。同一批題目救回 6 題、弄壞 0 題，McNemar 精確檢定 p 約 0.031；但若這批題目用來調整過方法，換新題可能沒有進步，要用保留盲測集（影片叫「沒看過的照片」）確認，並一起報代價。影片換成沒看過的照片後，救回 4、弄壞 2，p 約 0.69，還看不出進步；這也不等於沒有效果。",
      "多方案比較：權重不為負的加權總分下，被支配的方案贏不了支配它的方案；但在 Pareto 前緣上，也不保證有某組權重能讓它排第一。報告要附敏感度分析：影片的三個方案，效果的權重低於 62.5% 第一名就換人，這個數字只適用那組分數。只改一個權重找到的翻盤點，也只在其他權重照原比例時成立。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 13,
    "id": "u13",
    "phase": 5,
    "level": "overview",
    "title": "良率與改進宣稱：總數會騙人，小進步可能是運氣",
    "hook": "總良率上升，三條產品線卻全下滑？",
    "goals": [
      "能分產品檢查總良率，並用 Kitagawa 分解分開製程效應與組合效應",
      "能替良率差附上區間，分清「數字下降」和「能確定退步」",
      "能用配對結果與保留盲測集判斷「多對幾題」算不算進步",
      "能說明多方案排序為什麼要附權重敏感度分析"
    ],
    "refs": [
      "E. H. Simpson, “The Interpretation of Interaction in Contingency Tables,” Journal of the Royal Statistical Society: Series B, 13(2), 238–241, 1951. DOI: 10.1111/j.2517-6161.1951.tb00088.x",
      "E. M. Kitagawa, “Components of a Difference Between Two Rates,” Journal of the American Statistical Association, 50(272), 1168–1194, 1955. DOI: 10.1080/01621459.1955.10501299",
      "S. W. Roberts, “Control Chart Tests Based on Geometric Moving Averages,” Technometrics, 1(3), 239–250, 1959. DOI: 10.1080/00401706.1959.10489860",
      "Q. McNemar, “Note on the Sampling Error of the Difference Between Correlated Proportions or Percentages,” Psychometrika, 12(2), 153–157, 1947. DOI: 10.1007/BF02295996",
      "M. H. Hansen, V. N. Nair & D. J. Friedman, “Monitoring Wafer Map Data From Integrated Circuit Fabrication Processes for Spatially Clustered Defects,” Technometrics, 39(3), 241–253, 1997. DOI: 10.1080/00401706.1997.10485116",
      "J. F. MacGregor, “A Different View of the Funnel Experiment,” Journal of Quality Technology, 22(4), 255–259, 1990. DOI: 10.1080/00224065.1990.11979256",
      "D. G. Altman & J. M. Bland, “Absence of evidence is not evidence of absence,” BMJ, 311(7003), 485, 1995. DOI: 10.1136/bmj.311.7003.485",
      "R. L. Wasserstein & N. A. Lazar, “The ASA Statement on p-Values: Context, Process, and Purpose,” The American Statistician, 70(2), 129–133, 2016. DOI: 10.1080/00031305.2016.1154108",
      "C. Dwork et al., “The reusable holdout: Preserving validity in adaptive data analysis,” Science, 349(6248), 636–638, 2015. DOI: 10.1126/science.aaa9375",
      {
        "t": "Minitab：漏斗實驗",
        "url": "https://support.minitab.com/en-us/minitab/macro-library/macro-files/educational-macros/funnel/"
      },
      {
        "t": "NIST/SEMATECH e-Handbook：管制圖是什麼",
        "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm"
      },
      {
        "t": "NIST/SEMATECH e-Handbook：EWMA 管制圖",
        "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm"
      },
      {
        "t": "NIST/SEMATECH e-Handbook：Western Electric 判異規則",
        "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "突破極限、信已寄出，能信嗎？"
      },
      {
        "t": 112,
        "title": "每一格都填了，就能過嗎？"
      },
      {
        "t": 205,
        "title": "42.3，到底低過了什麼？"
      },
      {
        "t": 326,
        "title": "換個機制，就可以放行？"
      },
      {
        "t": 423,
        "title": "卡片寫「實測」，誰來作證？"
      },
      {
        "t": 547,
        "title": "主管回一個「好」，是好哪一件？"
      },
      {
        "t": 635,
        "title": "信到底寄了沒，問誰才準？"
      },
      {
        "t": 754,
        "title": "帳本全部記下，就改不掉？"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "語意系統驗證層",
        "en": "Semantic System Verification Layer (SSVL)",
        "d": "延伸，影片沒講。SERC（美國系統工程研究中心）手冊的用詞：用開放世界推理、封閉世界的 SHACL 檢查與圖分析查證模型。"
      },
      {
        "zh": "查證與確認",
        "en": "Verification and validation",
        "d": "延伸，影片沒講。Verification 問「有沒有照規定做對」；Validation 問「做出來的是不是需要的東西」。"
      },
      {
        "zh": "參照完整性",
        "en": "Referential integrity",
        "d": "延伸，影片沒講。資料裡指到的編號（例如探針、溯源來源）要真的存在，而且型別正確。"
      },
      {
        "zh": "白名單",
        "en": "Allowlist",
        "d": "只放行事先列出的單位、類型或動作，其他一律擋下。"
      },
      {
        "zh": "冪等",
        "en": "Idempotency",
        "d": "延伸，影片沒講。同一個請求送一次和送多次，效果相同。重試寄信、下指令前要先做到這點。"
      },
      {
        "zh": "雜湊鏈",
        "en": "Hash chain",
        "d": "每筆紀錄的雜湊值都把前一筆算進去，只改中間某一筆會對不上。整串重算或截掉尾端，要靠存在外部的封條才看得出來。"
      },
      {
        "zh": "人工核准",
        "en": "Human-in-the-loop approval",
        "d": "高風險動作由人看過參數與檢查報告後放行，並留下紀錄。"
      },
      {
        "zh": "溯源",
        "en": "Provenance",
        "c": "prov:wasDerivedFrom",
        "d": "記下數值從哪個活動、哪份資料來的。指向不存在的來源不算有溯源。"
      }
    ],
    "points": [
      "先問這句話是講資料，還是講動作。講資料就去查原始檔與量測條件，講動作就去查工具紀錄。AI 只負責提議：資料依序過格式、物理底線、來源三道檢查，再附檢查報告交給人核准，程式才執行並留下紀錄。核准要綁定內容的指紋（雜湊值）；內容改過，就重新檢查、重新核准。四道閘門是本站的整理方式，不是業界標準。",
      "每一格都填了，也可能是錯的：布林欄只收 true／false（Python 的 bool(\"false\") 會得到 True）；單位依參數列白名單，先換算再比門檻。延伸（影片沒講）：缺資料也要當違規。空資料、欄位名拼錯、缺溫度、探針編號不存在，寫得鬆的規則可能照樣回「符合」；NaN（非數值）與無限大也要拒收。",
      "「SS 42.3 突破極限」要附證據。理想的熱發射（也叫熱放射）開關，次臨界擺幅（SS）下限隨溫度變：295 K 約 58.53、300 K 約 59.53、305 K 約 60.52 mV/dec，所以一定要填量測溫度，也要考慮量測誤差。低於它可能來自穿隧、負電容這類機制，也可能是漏電或掃描速度造成的假象；自己填一個旗標不能當免檢證明，至少要有雙向掃描、閘極漏電與重複性的資料。",
      "通過只代表「沒有發現規則違反」，不等於內容正確。來源規則擋得住「標成模擬或合成，卻宣稱實測」的矛盾，一開始就標錯的查不到；實測宣稱還要比對原始檔指紋與儀器紀錄。延伸（影片沒講）：再加人工稽核；測試護欄時要斷言哪個節點觸發哪條規則，並加反例。",
      "「信已寄出」要查工具紀錄，不看 AI 的說法。收下、送到、看過是三件事。逾時代表還不知道結果，不是失敗：寄之前先把一筆帶編號的「進行中」紀錄寫進磁碟，遇到逾時就拿編號查證；確定沒收下才重寄，查不清楚就交給人。延伸（影片沒講）：Python 的 asyncio.Lock 只管同一事件迴圈，擋不住另一個行程。",
      "核准要指得出是哪一個動作、寄給誰、哪一份內容，一句「好」不夠。帳本用雜湊鏈：只改中間某一筆，前後就對不上；但整串重算或刪掉尾端，鏈本身看不出來，要和存在別人那裡的封條（筆數與最後一筆的指紋）比對。封條只保護封存之前的紀錄，之後新增的被刪，抓不到，所以紀錄要即時送到外部保存。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 14,
    "id": "u14",
    "level": "overview",
    "phase": 5,
    "title": "AI 代理與放行規則：先驗證，再核准，再執行",
    "hook": "AI 說「突破極限、信已寄出」，能信嗎？",
    "goals": [
      "能舉出假字串、假單位（延伸：缺資料）怎麼讓規則放行，並提出修法。",
      "能排出驗證、核准、執行、留紀錄的順序。",
      "能說明「檢查通過」證明了什麼、沒有證明什麼。"
    ],
    "refs": [
      {
        "t": "W3C Shapes Constraint Language (SHACL)",
        "url": "https://www.w3.org/TR/shacl/"
      },
      "Systems Engineering Research Center (SERC). Handbook on Digital Engineering with Ontologies, v2.0（公開手冊，非國際標準）",
      {
        "t": "Python 文件：asyncio Synchronization Primitives",
        "url": "https://docs.python.org/3/library/asyncio-sync.html"
      },
      "Ionescu, A. M. & Riel, H. (2011). Tunnel field-effect transistors as energy-efficient electronic switches. Nature, 479, 329. doi:10.1038/nature10679",
      "Choi, W. Y. et al. (2007). Tunneling Field-Effect Transistors (TFETs) With Subthreshold Swing (SS) Less Than 60 mV/dec. IEEE Electron Device Letters, 28(8), 743–745. doi:10.1109/LED.2007.901273",
      "Salahuddin, S. & Datta, S. (2008). Use of Negative Capacitance to Provide Voltage Amplification for Low Power Nanoscale Devices. Nano Letters, 8(2), 405–410. doi:10.1021/nl071804g",
      "Cao, W. & Banerjee, K. (2020). Is negative capacitance FET a steep-slope logic switch? Nature Communications, 11, 196. doi:10.1038/s41467-019-13797-9",
      "Wu, P. & Appenzeller, J. (2021). Artificial Sub-60 Millivolts/Decade Switching in a Metal–Insulator–Metal–Insulator–Semiconductor Transistor without a Ferroelectric Component. ACS Nano, 15(3), 5158–5164. doi:10.1021/acsnano.0c10344",
      {
        "t": "NIST FIPS 180-4：SHA 雜湊標準",
        "url": "https://csrc.nist.gov/pubs/fips/180-4/upd1/final"
      },
      {
        "t": "RFC 9110：HTTP 語意（什麼情況可以自動重送）",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2"
      },
      {
        "t": "RFC 5321：郵件傳輸",
        "url": "https://www.rfc-editor.org/rfc/rfc5321.html"
      },
      {
        "t": "RFC 8098：郵件回條",
        "url": "https://www.rfc-editor.org/rfc/rfc8098.html"
      },
      {
        "t": "OWASP：交易授權檢查表",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html"
      }
    ]
  },
  {
    "tier": "",
    "tags": "",
    "status": "planned",
    "segWord": "小節",
    "sections": [
      {
        "t": 0,
        "title": "口試簡報，只放最漂亮的那條"
      },
      {
        "t": 124,
        "title": "「可望改善」，這句話會錯嗎？"
      },
      {
        "t": 212,
        "title": "先畫線，再看資料"
      },
      {
        "t": 310,
        "title": "論文說的「顯著」，回答了什麼？"
      },
      {
        "t": 392,
        "title": "12 顆都量完，可以下結論？"
      },
      {
        "t": 534,
        "title": "規則先鎖好，24 爐再開跑"
      },
      {
        "t": 685,
        "title": "引用之前，先查兩件事"
      },
      {
        "t": 770,
        "title": "下一個實驗前，先寫這一句"
      }
    ],
    "formula": "",
    "pre": [],
    "terms": [
      {
        "zh": "可否證",
        "en": "Falsifiability",
        "d": "假說要事先說得出「看到什麼結果就算錯」。"
      },
      {
        "zh": "預先註冊",
        "en": "Preregistration",
        "d": "看到資料之前，先把假說、樣本數、判定規則與分析方法寫好，交到事後改不了的登錄庫。之後若必須偏離計畫，另外公開註明時間與理由。"
      },
      {
        "zh": "最小有意義差異",
        "en": "Smallest meaningful difference",
        "d": "事先訂好、小於它就沒有實用價值的效應大小。"
      },
      {
        "zh": "信賴區間",
        "en": "Confidence interval (CI)",
        "d": "依抽樣資料估出的參數範圍。區間寬代表資料還說不準。"
      },
      {
        "zh": "檢定力",
        "en": "Statistical power",
        "d": "真的有某個大小的效應時，檢定能偵測到它的機率。"
      },
      {
        "zh": "實驗單位",
        "en": "Experimental unit",
        "d": "能獨立被分配到不同處理的最小單位，決定真正的樣本數。"
      },
      {
        "zh": "偽重複",
        "en": "Pseudoreplication",
        "d": "把同一批或同一顆的多次量測當成獨立樣本。"
      },
      {
        "zh": "撤稿",
        "en": "Retraction",
        "d": "期刊宣告該論文的結果不可再作依據。勘誤則是更正部分內容。"
      }
    ],
    "points": [
      "實驗前先畫三區：支持、推翻、灰區（影片叫「證據不足」）。用效應量的信賴區間（CI）對照「最小有意義差異」，落不進支持或推翻的一律歸灰區，並寫明樣本數、實驗單位與區間算法。推翻條件要推得翻：主張熱活化傳導，就寫「活化能的信賴區間低於預設值」或「Arrhenius 擬合輸給競爭模型」。",
      "不顯著不等於沒有效應；顯著也只說資料和「沒有差別」不太合，沒有回答差得夠不夠用。常態分布模擬中，每組 12 顆且彼此獨立、離散度真的縮小 25%，Brown–Forsythe 檢定只有約 10% 抓得到；兩組完全沒差時，樣本四分位距（IQR）仍約有 27% 機率看起來縮小 25% 以上。樣本數要事先用模擬決定。",
      "同一顆量 20 次不是 n＝20；實驗單位是能獨立施加處理的最小單位（影片裡是一爐，這裡叫一批），n 是獨立做了幾次。模擬中每組只處理 1 批、每批 12 顆：批間標準差是批內的 0.5 倍時，一般 t 檢定偽陽性約 31%（名目 5%）；1 倍時約 57%。元件數與批次數要分開報；批間差異大時，多跑幾批比同一批多量幾顆有用。",
      "放最好看的曲線，就說它排第幾，並交代挑圖規則與整批分布。每個數值標清楚是實測、模擬、合成還是文獻。自動檢查抓不到一開始就標錯的來源，所以原始檔要留著。探索時看到的新現象，用新批次再驗一次。",
      "撤稿論文不當研究依據；有勘誤的仍可引用，但要讀勘誤、引更正後版本。Crossref 收錄的 Retraction Watch 資料可查撤稿，勘誤收得不完整，還要看出版社頁面。AI 給的書目，查證並讀過全文前只是待查線索。",
      "投 IEEE 刊物，AI 生成的內容要在致謝段揭露系統、段落與使用程度；只做文法潤飾不強制，建議揭露。未發表數據、配方與稿件不上傳到未核准的公開 AI 服務。學位論文造假、變造、抄襲、代寫或其他舞弊，依《學位授予法》第 17 條應撤銷學位。各刊物與單位可能規定更嚴。"
    ],
    "practice": {
      "intro": "",
      "items": []
    },
    "notes": [],
    "quiz": [],
    "next": "",
    "estDur": "",
    "no": 15,
    "id": "u15",
    "level": "overview",
    "phase": 5,
    "title": "研究方法與倫理：讓結論禁得起追問",
    "hook": "最漂亮的曲線，是 12 顆裡的第幾名？",
    "goals": [
      "能在實驗前寫出什麼結果會推翻自己的假說。",
      "能分清元件數與獨立的實驗單位。",
      "能守住 AI 使用、引用文獻與資料誠實的底線。"
    ],
    "refs": [
      {
        "t": "IEEE Author Center：投稿與同儕審查政策（含 AI 使用）",
        "url": "https://journals.ieeeauthorcenter.ieee.org/become-an-ieee-journal-author/publishing-ethics/guidelines-and-policies/submission-and-peer-review-policies/"
      },
      {
        "t": "學位授予法（全國法規資料庫）",
        "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0030010"
      },
      {
        "t": "國家科學及技術委員會學術倫理案件處理及審議要點",
        "url": "https://law.nstc.gov.tw/LawContent.aspx?id=FL044283"
      },
      {
        "t": "ICMJE：更正與版本管理",
        "url": "https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/corrections-and-version-control.html"
      },
      {
        "t": "Crossref：Retraction Watch 資料",
        "url": "https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/"
      },
      "Altman, D. G., & Bland, J. M. (1995). Absence of evidence is not evidence of absence. BMJ, 311(7003), 485. doi:10.1136/bmj.311.7003.485",
      "Greenland, S. et al. (2016). Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations. European Journal of Epidemiology, 31(4), 337–350. doi:10.1007/s10654-016-0149-3",
      "Lakens, D. (2017). Equivalence Tests. Social Psychological and Personality Science, 8(4), 355–362. doi:10.1177/1948550617697177",
      "Lazic, S. E. et al. (2018). What exactly is ‘N’ in cell culture and animal experiments? PLOS Biology, 16(4), e2005282. doi:10.1371/journal.pbio.2005282",
      "Nosek, B. A. et al. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606. doi:10.1073/pnas.1708274114"
    ]
  }
];
