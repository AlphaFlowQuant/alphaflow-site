const P = window.AF_PAGES;
const ytUrl = "https://youtube.com/embed/${window.AF_DATA.videoId}";
const socialLinks = [["TradingView", window.AF_DATA.links.tv], ["X", window.AF_DATA.links.x], ["YouTube", window.AF_DATA.links.yt]];
(()=>{
const D=window.AF_DATA,T={
zh:{tabs:[["home","首頁"],["author","作者"],["scripts","指標"],["access","訂閱安裝"],["risk","風險"],["faq","問答"]],
grps:[["all","全部 (9)"],["main-inv","主圖私邀 (5)"],["main-open","主圖開源 (1)"],["sub-inv","副圖私邀 (1)"],["sub-open","副圖開源 (2)"]],
trial:"一律免費試用 14 天，滿意再續約｜單支私邀統一計費（免綁信用卡，到期自動收回權限）",
heroT:"AlphaFlow Quant 量化趨勢指標",heroD:"專為 TradingView 交易者打造的 Pine Script 視覺化工具庫，涵蓋台股、美股、期貨與加密貨幣。全站收錄 6 支邀請制進階腳本與 3 支免費開源輔助工具，將動態波動軌道、白／淺綠／天藍階梯柱、相對成交量（RVOL）與已收盤跨週期（1h / 4h / 1D）狀態收斂在同一張乾淨圖表上，減少盤中追高與多副圖互相衝突的雜訊。<br><br><b>怎麼開始（一律先試用 14 天，滿意再續約）：</b><br>1. 先免費載入 3 支開源工具，熟悉介面與配色切換。<br>2. 來信 alphaflowquant@gmail.com 提供指標名稱與區分大小寫的 TradingView 帳號，手動開通 14 天試用到期日（免綁信用卡、不自動扣款）。<br>3. 實盤驗證合用後，再依月、季、半年或年繳續約展延。",
homeBlocks:[
  ["動態波動通道與階梯柱","結合上下動態波動軌道與垂直階梯柱狀帶（白柱多頭推進、淺薄荷綠柱空頭修正、天藍柱過渡盤整），一眼辨識當前趨勢格局。"],
  ["異常相對量能統計標記","以公開 OHLCV 比例與移動均量倍數偵測顯著放量波動，輔助區分實質資金參與與低量橫盤雜訊（非委託簿或特定帳戶明細）。"],
  ["結構轉強弱連續追蹤","在波段推進過程中評估動能斜率與均線排列，透過狀態記憶閘門抑制連續 K 棒重複洗版，降低追高與盤整焦慮。"],
  ["收盤確認與跨週期面板","支援 TradingView 雲端快訊與免費版帳號載入；高週期（MTF）欄位鎖定已收盤確認值以防重繪，內建繁中／英文切換。"]
],
labelRef:[
  ["偏多轉折標記","價格由下往上收盤站回動態趨勢中軸且均線正向發散時出現，代表歷史統計上空方動能減弱、進入偏多結構觀察區間。"],
  ["偏空轉折標記","價格收盤跌破動態趨勢保護線並伴隨動能轉負時出現，支援歐美綠漲紅跌與亞洲紅漲綠跌配色切換。"],
  ["高量偏多異常標記","單根 K 棒成交量顯著高於移動均量且收盤偏強（由公開 OHLCV 比例推估，非交易所委託簿或特定帳戶明細）。"],
  ["高量偏空異常標記","價格位於通道上緣附近且出現異常放量滯漲或長上影線時標記，提醒留意短線波動擴大。"],
  ["結構轉強標籤","K 棒收盤站穩動態均線之上且波動通道向上擴張，處於趨勢延續統計區間。"],
  ["結構轉弱標籤","價格跌破短期動能支撐且階梯柱轉為淺薄荷綠或天藍，顯示推進動能放緩或進入整理。"]
],
bTry:"申請 14 天免費試用",bDir:"瀏覽 9 支指標",bBack:"← 返回指標目錄",bDet:"查看詳情",bTv:"前往 TradingView 腳本頁",bFree:"免費加入 TradingView 圖表",
inv:"私邀 · 免費試用 14 天",opn:"免費開源",lim:"使用限制：",
auth:"AlphaFlowQuant 開發理念",authD:"專注可驗證的價量數學規則，透過狀態記憶閘門抑制重複洗版，高週期欄位鎖定已收盤確認值以防重繪，支援歐美與亞洲配色切換。",
steps:"開通與載入 4 步驟：1. 提交區分大小寫的 TradingView 帳號 → 2. 手動設定 14 天試用到期日 → 3. 圖表「指標 → Invite-Only Scripts」直接載入 → 4. 滿意後依期別續約展延。",
risk:"風險評估與模型限制",riskD:"1. 通道、均線與 MACD 皆具滯後性，橫盤可能反覆穿越。2. 量能標記由公開 OHLCV 比例推估，非委託簿明細。3. 僅供技術分析教學研究，不構成投資建議。",
faq:"常見問答",faqD:"免下載安裝檔，授權後於站內直接載入；帳號需區分大小寫；6 支私邀腳本皆享 14 天免費試用與單支統一費率。",
foot:"僅供教育與研究示範，不構成投資或交易建議。聯絡信箱："},
en:{tabs:[["home","Home"],["author","Author"],["scripts","Scripts"],["access","Access"],["risk","Risk"],["faq","FAQ"]],
grps:[["all","All (9)"],["main-inv","Main Invite (5)"],["main-open","Main Open (1)"],["sub-inv","Sub Invite (1)"],["sub-open","Sub Open (2)"]],
trial:"14-day free trial on every invite-only script | Flat per-script rate, no card required",
heroT:"AlphaFlow Quant Indicators",heroD:"An independent Pine Script visual toolkit for TradingView across equities, futures, and crypto. Featuring 6 invite-only scripts and 3 open-source utilities, it brings adaptive volatility bands, white/soft-mint/sky-blue stepped columns, relative volume (RVOL), and closed-bar MTF status (1h / 4h / 1D) onto clean charts.<br><br><b>How to start (14-day free trial on every invite-only script):</b><br>1. Add the 3 open-source scripts for free to test the layout.<br>2. Email alphaflowquant@gmail.com with the script name and your exact case-sensitive TradingView username for a manual 14-day expiration trial (no card required).<br>3. Renew by term only if it fits your workflow.",
homeBlocks:[
  ["Adaptive Bands & Stepped Columns","Dynamic upper/lower volatility bands paired with white, soft mint, and sky-blue stepped columns to clarify market regime."],
  ["Relative Volume Outlier Cues","Estimates notable volume expansion from public OHLCV ratios and moving-average multiples (not order-book depth)."],
  ["Trend Strength State Tracking","Evaluates momentum slope and moving-average alignment with state-memory gating to cut repetitive bar-by-bar cues."],
  ["Closed-Bar MTF & Alerts","Works on free TradingView accounts with cloud alerts; higher-timeframe slots lock on confirmed bar closes."]
],
labelRef:[
  ["Bullish Pivot Cue","Triggered when price closes back above the adaptive midline with positive moving-average slope."],
  ["Bearish Pivot Cue","Triggered when price closes below the protective trend line with negative momentum; supports Western and Asian color modes."],
  ["High-Volume Bullish Outlier","Marks bars with volume well above the moving baseline and firm closes (estimated from OHLCV geometry, not order-book data)."],
  ["High-Volume Bearish Outlier","Marks elevated volume near upper range boundaries with stalled closes or upper wicks to flag wider volatility."],
  ["Trend Strong Cue","Closes hold above dynamic averages while range bands expand upward."],
  ["Trend Weak Cue","Price slips below short-term support and stepped columns shift to soft mint or sky blue, indicating slower momentum."]
],
bTry:"Request 14-Day Trial",bDir:"Browse 9 Scripts",bBack:"← Back to Scripts",bDet:"Details",bTv:"Open on TradingView",bFree:"Use Free on TradingView",
inv:"Invite-Only · 14-Day Trial",opn:"Open-Source",lim:"Limitations: ",
auth:"AlphaFlowQuant Design Philosophy",authD:"Built on deterministic OHLCV math with state-memory gating to reduce repeat cues and closed-bar higher-timeframe confirmation.",
steps:"4-step setup: 1. Submit case-sensitive TradingView username -> 2. Manual 14-day expiration access -> 3. Load via Indicators -> Invite-Only Scripts -> 4. Renew by term if satisfied.",
risk:"Risk & Model Limitations",riskD:"1. Range filters, MAs, and MACD lag in sideways chop. 2. Volume cues estimate OHLCV geometry, not order-book depth. 3. Educational software demo only; not financial advice.",
faq:"Frequently Asked Questions",faqD:"No file downloads required; usernames are case-sensitive; all 6 invite-only scripts share the same 14-day trial and flat pricing.",
foot:"Educational and research demonstration only; not financial advice. Contact: "}};
let lang="zh",tab="home",grp="all",sel=null;
const $=id=>document.getElementById(id),card=(s,t)=>`<article class="card"><span class="badge ${s.paid?"":"free"}">${s.paid?t.inv:t.opn}</span><div class="chart"><img src="${s.img}" alt="${s.name}"></div><h3>${s.name}</h3><p class="muted">${s[lang]}</p><div class="btns"><button class="btn pri" data-id="${s.id}">${t.bDet}</button><a class="btn" href="${s.url}" target="_blank" rel="noopener">${s.paid?t.bTv:t.bFree}</a></div></article>`;
const render=()=>{const t=T[lang];document.documentElement.lang=lang==="zh"?"zh-Hant":"en";$("langBtn").textContent=lang==="zh"?"繁中 | EN":"EN | 繁中";
$("tabs").innerHTML=t.tabs.map(([k,v])=>`<button class="${tab===k?"on":""}" data-tab="${k}">${v}</button>`).join("");
let h=`<div class="trial">${t.trial}</div>`;
const cards=(arr,cls="grid")=>`<div class="${cls}" style="margin-top:10px">${arr.map(x=>x.length===4?`<article class="card"><span class="badge">${x[0]}</span><div class="chart"><img src="${x[2]}" alt="${x[1]}"></div><h3 style="margin-top:10px">${x[1]}</h3><p class="muted" style="margin-top:6px">${x[3]}</p></article>`:x.length===3?`<article class="card"><span class="badge">${x[1]}</span><h3>${x[0]}</h3><p class="muted" style="margin-top:6px">${x[2]}</p></article>`:`<article class="card"><h3>${x[0]}</h3><p class="muted" style="margin-top:6px">${x[1]}</p></article>`).join("")}</div>`;
if(tab==="home")h+=`<section class="hero"><div class="card"><h1>${t.heroT}</h1><p class="muted">${t.heroD}</p><div class="btns"><button class="btn pri" data-tab="access">${t.bTry}</button><button class="btn" data-tab="scripts">${t.bDir}</button></div></div><div class="chart"><img src="images/adaptive-range.png" alt="AlphaFlow"></div></section><h2 class="sec-h">${lang==="zh"?"品牌定位與開發原則":"Brand Positioning & Design Principles"}</h2>${cards(P[lang].brandStory,"grid3")}<h2 class="sec-h">${lang==="zh"?"四大圖表訊號類別總覽":"Four Chart Signal Categories"}</h2>${cards(P[lang].labels,"grid")}<div class="card" style="margin-top:14px"><iframe class="video" src="${ytUrl}" allowfullscreen></iframe></div>`;
if(tab==="author")h+=`<section class="hero">${cards([P[lang].author[1],P[lang].author[2]],"grid")}<div class="chart"><img src="images/adaptive-range.png" alt="Stepped Columns"></div></section>${cards([P[lang].author[0],P[lang].author[3]])}`;
if(tab==="scripts"){const cur=D.scripts.find(x=>x.id===sel);h+=cur?`<button class="btn" id="bk">${t.bBack}</button><div class="card" style="margin-top:12px"><span class="badge ${cur.paid?"":"free"}">${cur.paid?t.inv:t.opn}</span><div class="chart"><img src="${cur.img}" alt="${cur.name}"></div><h2>${cur.name}</h2><p>${cur[lang]}</p><p class="muted" style="margin-top:8px"><b>${t.lim}</b>${lang==="zh"?cur.limZh:cur.limEn}</p><div class="btns">${cur.paid?`<button class="btn pri" data-tab="access">${t.bTry}</button>`:""}<a class="btn" href="${cur.url}" target="_blank" rel="noopener">${cur.paid?t.bTv:t.bFree}</a></div></div>`:`<div class="filters">${t.grps.map(([k,v])=>`<button class="btn ${grp===k?"pri":""}" data-grp="${k}">${v}</button>`).join("")}</div><div class="grid">${D.scripts.filter(x=>grp==="all"||x.grp===grp).map(s=>card(s,t)).join("")}</div>`;}
if(tab==="access")h+=`<div class="prices">${D.prices.map(p=>`<div class="price"><div>${lang==="zh"?p[0]:p[1]}</div><b>${p[2]}</b><div class="muted">${p[3]}</div></div>`).join("")}</div>${cards(P[lang].access)}<div class="card" style="margin-top:14px"><a class="btn pri" href="mailto:${D.email}?subject=AlphaFlow%2014-Day%20Trial">${t.bTry} (${D.email})</a></div>`;
if(tab==="risk")h+=cards(P[lang].risk);
if(tab==="faq")h+=cards(P[lang].faq);
$("view").innerHTML=h;$("foot").innerHTML = t.foot + D.email + " · " + socialLinks.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ");
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;sel=null;render()});
document.querySelectorAll("[data-grp]").forEach(b=>b.onclick=()=>{grp=b.dataset.grp;render()});
document.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{sel=b.dataset.id;render()});
if($("bk"))$("bk").onclick=()=>{sel=null;render()};};
$("langBtn").onclick=()=>{lang=lang==="zh"?"en":"zh";render()};render();
})();
