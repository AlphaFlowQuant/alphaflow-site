window.AF_PAGES = {
  zh: {
    brandStory: [
      ["品牌定位｜AlphaFlow Quant", "專注於 TradingView Pine Script 視覺化量化工具開發，以可重現的價量統計規則取代主觀臆測，服務台股、美股、期貨與加密貨幣圖表觀察者。"],
      ["設計核心｜降噪與防追高", "透過白柱（多頭推進）、淺薄荷綠柱（空頭修正）與天藍柱（過渡盤整）收斂判讀維度，並以狀態記憶閘門減少連續 K 棒重複洗版。"],
      ["數據紀律｜收盤確認不重繪", "高週期（MTF）面板鎖定已收盤確認值，波段供需帶等待右側確認 K 棒收盤才鎖定，寧可保留合理延遲也不讓歷史訊號事後消失。"]
    ],
    labels: [
      ["類別 1｜趨勢與階梯柱", "動態通道與多空階梯帶", "images/adaptive-range.png", "適用主圖私邀系列。中央濾波中軸轉為連續垂直階梯柱：白柱代表多頭推進、淺薄荷綠柱代表空頭修正、天藍柱代表過渡盤整。搭配黃色上下動態波動軌道與狀態記憶閘門，先確認柱色與台階是否持續推進，可避免在通道邊緣因單根反彈重複進出。"],
      ["類別 2｜量能異常標記", "相對量能與高量統計提示", "images/rvol-volatility-dashboard.png", "涵蓋主圖高量偏多／偏空徽章與副圖 RVOL 柱狀圖。以單根成交量對比 20 期移動均量（1.5x 溫和放量、2.0x 明顯放量）及公開 OHLCV 比例推估買賣壓分布，協助區分實質參與與低量橫盤雜訊（非交易所委託簿或特定帳戶明細）。"],
      ["類別 3｜結構與時段邊界", "波段供需帶與三大時段盒", "images/swing-structure.png", "涵蓋右側 10 根確認鎖定的紅色 RES / 綠色 SUP 水平區帶（收盤突破轉虛線）、已結算 PDH / PDL / PWH / PWL 線，以及開源工具的美東亞洲盤、倫敦盤與紐約開盤 1 小時區間（NY ORB）與 50% 中軸。"],
      ["類別 4｜動能與跨週期確認", "四色 MACD 斜率與收盤 MTF", "images/impulse-macd-baseline.png", "涵蓋副圖 12/26/9 四色柱體斜率（區分多空擴張與趨緩）、等比例常態化白色成交量折線與 ±2.0 標準差包絡軌；主圖右上角跨週期（1h / 4h / 1D）欄位一律鎖定已收盤確認值以防重繪。"]
    ],
    author: [
      ["開發者背景｜AlphaFlowQuant", "長期撰寫與維護 Pine Script 技術分析工具，目前於 TradingView 公開發布 6 支邀請制腳本與 3 支免費開源輔助工具，並同步於 X 與 YouTube 分享圖表操作示範。"],
      ["人性化階梯柱哲學", "多數新手在盤中最容易因多副圖互相衝突而追高殺低。我們將動態濾波結果畫成連續階梯柱，先看柱色與台階方向，再搭配 RVOL 倍數確認參與度。"],
      ["圖表實證｜波動與量能對照", "右側為 TSLA 實盤結構畫面，上方通道與階梯柱定義方向邊界，右上角面板即時顯示當前相對量能與已收盤跨週期狀態。"],
      ["公開透明與持續迭代", "每支腳本頁面皆完整揭露參數意義、適用週期與模型限制；免費開源工具永久開放檢視與套用，讓使用者先驗證風格再決定是否試用私邀腳本。"]
    ],
    access: [
      ["步驟 1｜挑選指標並提交帳號", "從「指標」頁確認想試用的私邀腳本名稱，寄信至 alphaflowquant@gmail.com 附上您的 TradingView 使用者名稱（區分大小寫，非顯示暱稱）。"],
      ["步驟 2｜手動開通 14 天免費試用", "收到信件後，作者會親自於 TradingView 後台 Manage Script Access 設定精確 14 天到期日（免綁信用卡，到期自動收回權限，不自動扣款）。"],
      ["步驟 3｜免下載、站內直接載入", "開通後重新整理 TradingView 圖表，點上方「指標（Indicators）」→「僅限受邀腳本（Invite-only scripts）」即可直接套用，免費版 TV 帳號也能使用。"],
      ["步驟 4｜滿意再依期別續約展延", "試用期間覺得符合自己的看盤節奏，再選擇月、季、半年或年繳續約（單支統一計費），後台會直接將您的授權到期日往後展延 30 / 90 / 180 / 365 天。"]
    ],
    risk: [
      ["1. 歷史推導與盤整滯後性", "所有波動通道、均線排列與 MACD 斜率皆由歷史價量計算而成。單邊趨勢中結構清晰，但在長期無方向橫盤震盪時仍可能出現反覆穿越。"],
      ["2. 量能估算與數據邊界", "異常放量與單根買賣壓比例皆依據公開 OHLCV 幾何結構推估，並非交易所 Level 2 委託簿深度、暗池成交或特定機構帳戶身分明細。"],
      ["3. 確認延遲與物件上限", "波峰波谷區帶（RES / SUP）需等待右側設定根數收盤後才鎖定，且每側預設保留最近 6 個活躍區帶；高週期（MTF）欄位僅於該週期收盤後更新。"],
      ["4. 非投資顧問與風險自負聲明", "本網站與所有指標僅供技術分析教學、歷史統計觀察與軟體操作示範，不構成任何股票、期貨或加密貨幣之買賣推介或績效保證。交易盈虧請自行審慎評估並承擔。"]
    ],
    faq: [
      ["需要購買 TradingView 付費方案才能使用嗎？", "不需要。免費版 TradingView 帳號即可正常載入本系列所有開源與邀請制腳本；惟部分雲端快訊數量與圖表版面數依 TradingView 官方方案限制為準。"],
      ["如何切換指標上的繁體中文與英文標籤？", "將指標加入圖表後，點擊指標名稱旁的齒輪「設定（Settings）」圖示，在「輸入（Inputs）」分頁中切換語言下拉選單即可即時更新標籤與面板文字。"],
      ["14 天免費試用到期會自動扣款嗎？", "不會。試用申請不需綁定信用卡，授權是透過 TradingView 內建到期日控管，滿 14 天會自動失效，只有您主動來信確認續約才會展延。"],
      ["怎麼查詢正確的 TradingView 使用者名稱？", "登入 TradingView 後點擊個人頭像，頭像旁顯示的英數字 ID（區分大小寫）才是授權用的 Username。若填錯大小寫會導致無法順利搜尋授權。"],
      ["提供安裝檔下載嗎？會不會影響帳號安全？", "所有腳本皆託管於 TradingView 雲端，無須下載任何執行檔或外掛程式，也不會要求您提供密碼或關閉雙重驗證（2FA）。"],
      ["關於續約退款與服務範圍的說明？", "由於每支私邀指標皆先提供完整 14 天免費試用供您實盤驗證，續約開通數位授權後原則上依當期約定使用至到期日為止；本服務僅提供軟體工具，不提供個股帶單或代操。"]
    ]
  },
  en: {
    brandStory: [
      ["Brand Focus | AlphaFlow Quant", "Independent Pine Script visual tools for TradingView, built on deterministic OHLCV statistics across equities, futures, and crypto."],
      ["Design Goal | Less Noise", "White (bullish), soft mint (bearish), and sky-blue (consolidation) stepped columns clarify regime state while state-memory gating cuts repeat cues."],
      ["Data Discipline | Confirmed Closes", "Higher-timeframe panels lock on confirmed bar closes and swing zones wait for right-side confirmation bars rather than repainting history."]
    ],
    labels: [
    ["Group 1 | Trend Regime", "Adaptive Bands & Stepped Columns", "images/adaptive-range.png", "Used across main-chart invite-only scripts. White (bullish advance), soft mint (bearish phase), and sky-blue (consolidation) stepped columns pair with dynamic upper/lower bands and state-memory gating to filter repeat bar cues."],
    ["Group 2 | Volume Outliers", "Relative Volume & Surge Cues", "images/rvol-volatility-dashboard.png", "Unifies main-chart surge badges and subchart RVOL bars against the 20-bar baseline (1.5x elevated, 2.0x high activity). Estimated from public OHLCV ratios rather than Level 2 order-book depth."],
    ["Group 3 | Structure & Sessions", "Swing Zones & Session Ranges", "images/swing-structure.png", "Combines confirmed 10-bar RES/SUP zones (dotted once breached), settled PDH/PDL/PWH/PWL lines, and open-source Asia, London, and NY ORB ranges with 50% midlines."],
    ["Group 4 | Momentum & MTF", "4-Color MACD & Closed-Bar MTF", "images/impulse-macd-baseline.png", "Pairs 12/26/9 histogram slope states, a 65%-scaled white volume line, and +/-2.0 StdDev bands with closed-bar higher-timeframe (1h/4h/1D) status panels."]
    ],
    author: [
      ["Developer | AlphaFlowQuant", "Maintains 6 invite-only and 3 open-source TradingView scripts, paired with walkthroughs on X and YouTube."],
      ["Stepped Column Philosophy", "Replacing conflicting subcharts with continuous stepped columns helps separate directional follow-through from choppy pauses."],
      ["Chart Proof | TSLA Layout", "The chart on the right pairs dynamic bands and stepped columns with live relative volume and closed-bar MTF status."],
      ["Transparent Documentation", "Every script page documents inputs, supported timeframes, and known model limits before you request a trial."]
    ],
    access: [
      ["Step 1 | Email Your Username", "Email alphaflowquant@gmail.com with the script name and your exact case-sensitive TradingView username."],
      ["Step 2 | Manual 14-Day Trial", "Access is granted manually in TradingView Manage Script Access with a 14-day expiration date and no card required."],
      ["Step 3 | Load Inside TradingView", "Refresh your chart and open Indicators -> Invite-only scripts. Works on free TradingView accounts."],
      ["Step 4 | Optional Term Renewal", "Extend access by 30, 90, 180, or 365 days at the flat per-script rate only if the workflow fits you."]
    ],
    risk: [
      ["1. Lag & Sideways Whipsaws", "Range bands, moving averages, and MACD slopes derive from historical price and volume and may whipsaw in flat markets."],
      ["2. Volume Estimation Scope", "Volume outlier markers rely on public OHLCV ratios, not Level 2 order-book depth or account identities."],
      ["3. Confirmation Lag & Caps", "Swing RES/SUP zones wait for right-side bar closes and retain up to 6 active zones per side by default."],
      ["4. Educational Disclaimer", "All scripts and documentation are strictly for educational software demonstration and do not constitute financial advice."]
    ],
    faq: [
      ["Do I need a paid TradingView plan?", "No. Free TradingView accounts can load all open-source and invite-only scripts listed on this site."],
      ["How do I switch chart label languages?", "Open the script gear icon (Settings -> Inputs) and pick Traditional Chinese or English from the language menu."],
      ["Will the 14-day trial auto-charge me?", "No. No payment card is collected for trials; access expires automatically after 14 days unless renewed."],
      ["Where do I find my exact username?", "Click your TradingView avatar and copy the case-sensitive alphanumeric ID shown next to it."],
      ["Are there any files to download?", "No. Scripts run inside TradingView cloud charts and never ask for passwords or disabling 2FA."],
      ["How do renewals and refunds work?", "Because each invite-only script includes a full 14-day trial beforehand, renewed terms run through their scheduled expiration date."]
    ]
  }
};
