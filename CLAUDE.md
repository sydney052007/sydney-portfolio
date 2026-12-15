# sydney-portfolio — 專案說明（CLAUDE.md）

## 這是什麼專案

這是陳詠歆（Sydney Chen）的個人作品集網站。目的是求職／實習用的線上履歷補充素材：呈現自我介紹、興趣（含實際酸種麵包食譜與照片）、八個主要專案與四段自主學習/跨領域經歷，讓面試官／HR 可以快速了解背景與作品。目標讀者主要是台灣的軟體工程 / 資料分析相關職缺招募方。

## 技術方案

- 框架：Next.js（App Router，**真正的多頁路由**，不是錨點單頁）+ TypeScript
- 樣式：Tailwind CSS v4（CSS-first 設定，`src/app/globals.css` 內的 `@theme` 區塊，沒有 `tailwind.config.ts`）
- 視覺風格：編輯設計（editorial）／藝廊質感，不是制式工程師排版。每個頁面各自有獨立的版面邏輯，**沒有共用同一張卡片元件套所有內容**：
  - 首頁最下方：三個頁面（作品集／更多經歷／興趣）的預告區塊，`PagePreviews.tsx`，套用下面的「清單類內容統一規則」
  - 作品集：不對稱網格，有截圖的專案卡片放大佔兩欄，純文字專案維持一欄（`projects/page.tsx` 的 `layoutProjects()` 依序決定每張卡片要不要跟下一張純文字卡片並排，不用 `grid-auto-flow: dense`——dense 會為了補空隙把後面的卡片拉到前面，破壞 01/02/03 的閱讀順序，2026-08-22 已改掉）
  - 更多經歷：左右交錯（zigzag）時間軸，中央/左側一條時間軸縱線 + 圓點連接每個項目
  - `/interests` 興趣頁：4 個可點擊的分類小方塊（繪畫／音樂／織品手作／烘焙），點擊切換下方同一個內容面板；烘焙面板另外有一層縮圖清單 → 點縮圖展開食譜文字的巢狀互動，是全站互動邏輯最複雜的一頁
- **清單類內容統一規則**（2026-08-22 全站巡過一輪定案）：除了 `/experiences` 因為時間軸圓點需要邊框卡片當視覺錨點而保留邊框，**其餘所有「清單/卡片式」內容一律採用 `/projects` 的基準樣式**：無邊框、`border-t border-dashed border-border` 細分隔線區隔每個項目、搭配 `font-serif text-xs text-accent` 的編號（01、02...）或小標籤。新增任何清單類 UI（首頁預告區塊、`/interests` 的分類/媒材清單/食譜展開）都套用這個樣式，不要用圓角陰影卡片或灰框矩形（那是表單/後台介面的視覺語言，不是這個網站的調性）。`/projects` 的「大圖 live 預覽」卡片、`/experiences` 的時間軸卡片是唯二的例外，因為各自有功能性理由（圖片/iframe 畫框、時間軸視覺錨點）需要邊框。
- 字型：**不使用 `next/font/google`**（避免部署環境連不到 Google Fonts 導致建置失敗），改用系統字型堆疊，兩組字體家族做對比：
  - `--font-system`（內文，Tailwind `font-sans`）：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", Roboto, Helvetica, Arial, sans-serif`
  - `--font-editorial`（標題，Tailwind `font-serif`）：`"Iowan Old Style", "Palatino Linotype", Palatino, "Songti TC", "PMingLiU", Georgia, "Noto Serif TC", serif`
- 色彩系統：定義在 `globals.css` 的 `:root` / `@theme inline`：
  - `--background`（#faf7f2，微暖米白，不是純白）／`--foreground`（#1c1a17）
  - `--accent`（#2e4a66，墨線藍）：連結文字、技能／興趣標籤、區塊 kicker 標籤、時間軸縱線與圓點、bio 左側裝飾線、專案編號等——這次改版刻意讓強調色在版面配置上有存在感，不是只出現在標籤底色
  - `--accent-soft`（#e9eff4）／`--accent-strong`（#1c3040）：淺底與 hover 狀態
- 頁面轉場：`src/app/template.tsx` 用 CSS `page-fade-in` keyframe 做簡單淡入（App Router 的 `template.tsx` 每次切換路由都會重新掛載，不需要額外的動畫函式庫）
- 部署平台：Vercel（透過 GitHub repo 串接，push 到 main 會自動重新部署）

## 目前進度

- [x] 專案建置（create-next-app，TypeScript + Tailwind + App Router + ESLint）
- [x] 內容資料抽成 `src/data/*.ts`
- [x] **改成三頁式路由架構**：`/`、`/projects`、`/experiences`（見下方程式架構）
- [x] Navbar 改成 client component，用 `usePathname()` 標示目前頁面（底線＋強調色）
- [x] 三個頁面各自獨立版面設計（不對稱網格 / zigzag 時間軸 / 不規則興趣卡片）
- [x] p5.js／YouTube iframe 嵌入，並實際測試過哪些能嵌入、哪些會被擋（見下方「iframe 嵌入測試結果」）
- [x] `npm run lint`、`npm run build` 皆無錯誤
- [x] 本地以 Playwright 檢查 390px（手機）/ 820px（平板）/ 1440px（桌機）三種寬度、三個頁面、頁面間導覽（URL 確實改變）
- [x] Git 初始化並完成第一版 commit / push（單頁版本）
- [x] GitHub repo 建立（public）：`sydney052007/sydney-portfolio`
- [x] 第三輪大改版：多頁架構、editorial 視覺方向、iframe 嵌入、demo 連結更新，已 commit / push
- [x] 作品集大圖卡片改成「即時 live iframe 預覽」（不是靜態截圖），並實測驗證哪些 demo 適合嵌入（見下方表格）
- [x] Vercel 專案建立與正式部署（連結 GitHub repo，非 CLI 檔案式部署），已關閉部署保護，正式網址可公開存取
- [x] 新增 `/interests` 興趣頁（4 個分類切換 + 烘焙食譜清單/展開互動），Navbar 加上「興趣」連結
- [x] `/interests` 頁視覺改成跟 `/projects` 一致的無邊框分隔線風格（4 分類方塊、媒材清單、食譜展開框）
- [x] 首頁最下方從完整興趣區塊改成「作品集／更多經歷／興趣」三頁預告，套用全站統一的清單樣式；刪除不再使用的 `Interests.tsx`、`data/interests.ts`
- [x] `/interests` 頁「繪畫」區塊填入實際作品（廿四節氣系列、水彩/油畫/色鉛筆/其他四個媒材分頁、17 個食材色鉛筆練習子分頁），共 178 張照片
- [x] 繪畫「系列作品／媒材作品集／色鉛筆練習」三大區塊改成可收合（`CollapsibleSection.tsx`）；媒材作品集依照片橫向/直向自動分排（`layoutGroup` 可手動覆寫近正方形的作品）；新增全站共用的 `ArtworkImage.tsx`（點擊放大燈箱 + 防右鍵/拖曳存檔），套用到繪畫與織品手作的所有照片
- [x] 色鉛筆練習從「17 個食材扁平分頁」改版成「水果／蔬菜／其他三分類 → 21 個品項」，照片來源整批換成 Sydney 重新掃描/上傳的 PDF 檔，**直接用原圖只做轉檔＋壓縮，不加任何顏色／亮度調整**（這是 Sydney 明確要求的最終決定，過程中曾嘗試多種白平衡／亮度校正技術，細節與原因見下方第七輪）
- [x] `/interests` 頁「織品手作」區塊填入 7 件實際作品（背心／手套／手套收納袋／毯子／網袋），改成清單式呈現（標題＋小介紹＋照片），刪除舊的純文字佔位 `MediaList.tsx`／`MediaItem` 型別

### 第七輪：色鉛筆練習改版、織品手作實際內容、繪畫版面優化

**1. 色鉛筆練習大改版（水果／蔬菜／其他）**

原本的「17 個食材扁平分頁」拆掉，改成兩層結構：`src/data/paintingPractice.ts` 的 `PracticeCategory[]`（水果/蔬菜/其他）→ 每個底下是 `PracticeItem[]`（21 個品項，中文名稱對照表見程式碼註解，含兩個諧音哏標題「飯醉現場」「南上加南」）→ 每個品項是 `PracticeFile[]`（該品項的所有照片）。`PaintingPractice.tsx` 對應改成分類頁籤（水果/蔬菜/其他）+ 頁籤下依品項分組顯示全部照片；只有 1 張照片的品項（飯醉現場、南上加南）會自動被歸進同一排（`groupPracticeItems()` 抓連續的單張品項分組，不是寫死這兩個名字），照片格線固定 `grid-cols-3`（不隨裝置寬度變 4/5 欄，讓照片跟著螢幕寬度等比放大）。資料夾結構：`public/images/interests/painting/practice/<category-id>/<item-id>/<file>`。

**2. 這批練習照片的色彩處理，最後定案是「完全不調整」**：Sydney 一開始提供的照片背景偏藍冷色，過程中依序試過（a）單一全域白平衡校正、（b）依整張照片模糊出的光照分佈圖做逐像素校正（能同時修掉不均勻的陰影/色偏，效果實測最好），但 Sydney 最終看過後決定**不要做任何調整，直接用原圖只轉檔＋壓縮**（長邊 1600px、JPEG quality 80 mozjpeg）。**之後如果又想幫這批照片調色，要先跟 Sydney 確認，不要自作主張套用校正**——這是他明確驗證比較過後的決定，不是還沒處理好。南上加南（`double-the-pumpkin.jpg`）後來換成 Sydney 提供的另一張背景乾淨的新掃描檔，同樣沒有額外調色。

**3. 除錯過程中發現的坑：dev server 快取假象**。這一輪修圖時反覆遇到「明明檔案已經改了，瀏覽器還是看到舊版本」的狀況，追查後發現根本原因是：用 `lsof -i :PORT -t | xargs kill` 殺行程時，如果沒有真的找到 PID（例如指令语法/權限問題），舊的 `next dev` 行程會繼續在背景跑，新開的 server 因為 port 被佔用會直接啟動失敗，但不容易第一時間發現，導致舊行程一直用 Next.js 圖片最佳化的舊快取回應請求。**正確做法**：改圖片後，一定要用 `ss -tlnp | grep ":PORT"` 抓出「實際在監聽該 port 的 PID」直接 `kill -9`，確認 port 真的空出來後才重開，並清掉 `.next/cache/images`；懷疑還是快取問題時，直接 `curl` server 本身確認吐出的內容，比反覆猜測瀏覽器快取更快釐清問題出在哪一端。

**4. 媒材作品集依方向自動分排**：`PaintingMediums.tsx` 現在會把每個媒材底下的作品依 `width > height` 自動分成「橫向」「直向」兩組，橫向的排在同一排最前面，不用手動調整資料順序。近正方形、自動判斷容易誤判的作品（例如「明暗之間」1526×1600）可以在 `paintings.ts` 該筆資料加 `layoutGroup: "landscape"` 手動覆寫。

**5. 織品手作實際內容**：`src/data/media.ts` 新增 `TextileWork` 型別（`file`/`titleZh`/`description`/`width`/`height`/`wide?`），`textileWorks` 陣列 7 筆，`TextilePanel.tsx` 改成 `/projects` 基準樣式的編號清單（01-07，`border-t border-dashed` 分隔線），2-3 欄依裝置寬度排列；`wide: true` 的作品（目前是小精靈毯子，1600×635 全景照）會自動獨佔一整行，不會被擠進窄欄導致圖案太小。因為這是本輪唯一用到 `MediaList`/`MediaItem` 的地方，改版後兩者都已刪除。

**6. 其他小修正**：`next.config.ts` 加了 `images.qualities: [75, 90]`（Next.js 15+ 預設只允許 quality 75，`ArtworkImage` 現在統一用 90 讓縮圖畫質更好）；修正 `paintings.ts` 兩筆媒材標註（色彩之手：複合媒材→水墨加水彩；疫線紅繩：複合媒材→水墨筆畫）。

### 第六輪：`/interests` 繪畫區塊實際內容

「繪畫」小區塊底下是三層不同性質的內容，各自獨立元件：

1. **系列作品**：`src/components/PaintingSeries.tsx`（server component，靜態），廿四節氣 6 張色鉛筆+水彩系列作品，一次全部顯示，不需要點擊切換，資料在 `src/data/paintings.ts` 的 `solarTermsSeries`。
2. **媒材作品集**：`src/components/PaintingMediums.tsx`（"use client"），水彩／油畫／色鉛筆／其他四個媒材分頁（只放「目前有作品」的媒材，素描目前是空的所以沒有這個分頁），分頁用底線＋強調色標示目前選中，跟上層 `InterestsExplorer` 的頂層分類分頁（用 `border-t` 頂線）刻意做出視覺層級差異（用 `border-b`），讓使用者感覺到這是「分類底下的子分類」。資料在 `src/data/paintings.ts` 的 `paintingMediums`，「其他」媒材的每件作品多一個 `mediaNote` 欄位標注實際媒材（麥克筆／複合媒材／原子筆／壓克力顏料）。
3. **色鉛筆練習 / Small Practice**：`src/components/PaintingPractice.tsx`（"use client"），跟「系列作品」「媒材作品集」平行並列的第三個獨立層次，不是色鉛筆媒材分頁底下的子項。17 個食材子分頁（洋薊、蘆筍……番茄），每個子分頁點開後用網格顯示該食材的**所有**練習照片（不挑選、不裁切張數），資料在 `src/data/paintingPractice.ts` 的 `paintingPractice`（每筆是 `{ id, labelZh, labelEn, files: string[] }`，`files` 是實際讀取來源資料夾後得到的檔名陣列，不是憑空編的）。

**圖片處理**：原始照片來自 Sydney 電腦上 `畫畫/` 資料夾（水彩、油畫、色鉛筆、原子筆、複合媒材、麥克筆等分類），總共 178 張、100.6MB，用 `sharp` 統一 resize 到最長邊 1600px、JPEG quality 80（mozjpeg）壓縮到 17MB 才放進 `public/images/interests/painting/`，跟烘焙食譜照片的處理方式一致。子資料夾結構：
```
public/images/interests/painting/
  series/          # 廿四節氣 6 張，重新命名成英文檔名（start-of-spring.jpg 等）
  watercolor/       # 水彩 9 張，保留原始檔名
  oil/               # 油畫 2 張
  colored-pencil/     # 色鉛筆 1 張（alices-dream.jpg，原始檔名含空白已重新命名）
  other/               # 其他媒材 6 張
  practice/             # 17 個食材子資料夾，每個底下是該食材的所有練習照片，保留原始 DSC 檔名
```
所有作品圖片都用 `next/image` 交給 Next.js／Vercel 的圖片優化管線做延遲載入與依裝置的動態縮圖。**注意：一開始用 `fill` + 固定 `aspect-square`／`aspect-[3/4]` 容器 + `object-cover`，會把非該比例的作品裁掉一部分，2026-08-27 已改成用 `sharp` 讀出每張圖的實際 `width`/`height` 寫進 `Painting`/`PracticeFile` 型別，`<Image>` 直接用這組實際尺寸（搭配 `className="h-auto w-full"` 依容器寬度等比縮放），畫廊網格才不會裁到作品內容。之後新增畫作時，記得也要用同樣方式讀出實際尺寸填進資料檔，不要憑感覺填一個尺寸或沿用其他作品的數字。**

### 第五輪：首頁三分頁預告 + 全站清單樣式定案

首頁最下方（`About` 之後）原本是完整的興趣區塊（4 個興趣各自完整描述），改成 `src/components/PagePreviews.tsx`：作品集／更多經歷／興趣三個頁面的簡短預告（各頁副標題的縮短版）+「前往 →」連結，直接套用 `/projects` 的無邊框分隔線樣式（`border-t border-dashed`、`01/02/03` 編號、`font-serif` 標題）。因為這個元件取代了原本的首頁興趣預覽，舊的 `src/components/Interests.tsx` 和 `src/data/interests.ts` 已經沒有任何地方引用，直接刪除。**全站清單類內容的視覺風格到這輪算是定案**：baseline 是 `/projects`，唯二例外是 `/experiences` 時間軸卡片和 `/projects` 本身的大圖 live 預覽卡片（原因見上方「清單類內容統一規則」）。

### 第四輪：`/interests` 興趣頁

1. **頁面架構**：`src/app/interests/page.tsx`（頁首 + 開場白）+ `src/components/InterestsExplorer.tsx`（"use client"，管理目前選中的分類 `painting`/`music`/`textile`/`baking`，4 個分類方塊桌機一列、手機 `grid-cols-2` 排成 2x2，選中的分類方塊用強調色標示，下方內容面板用 `page-fade-in`（沿用 `template.tsx` 的同一個 CSS keyframe）在切換分類時重新觸發淡入）。
2. **繪畫／織品手作**：一開始都只是共用 `src/components/MediaList.tsx` 渲染的純文字佔位清單。**繪畫已在第六輪填入實際內容（見下方第六輪章節），不再是純文字清單。**織品手作維持原樣：`MediaList.tsx` 渲染純文字清單，資料在 `src/data/media.ts`（`MediaItem = { name; images?: string[] }`），沒有巢狀點擊互動，`images` 欄位預留但目前皆為空。
3. **音樂**：`src/components/MusicPanel.tsx`，純文字，沒有資料結構可言，就是一個字串常數。
4. **烘焙**：`src/components/BakingPanel.tsx`（"use client"，自己管理選中的食譜），縮圖清單用 `next/image`（本地檔案，非任意來源，適合用 `next/image` 做壓縮/優化），資料在 `src/data/recipes.ts`（`Recipe = { name; image; description; meta }`，`meta` 是「份量／總時間」那行小字，跟主要敘述文字分開排版）。5 張食譜照片存在 `public/images/interests/baking/`，原始檔案單張 2.4~4.4MB（手機直出未壓縮），**沒有事先壓縮**，靠 Next.js／Vercel 的 `next/image` 優化管線在請求時動態產生縮圖，不影響網站呈現，但 git repo 本身會多背 ~18MB 的原始檔案體積，之後如果要精簡 repo 大小可以考慮換成先壓縮過的版本。

### 這一輪（第三輪：多頁 + editorial 改版）做了什麼

1. **多頁路由**：拆成 `src/app/page.tsx`（首頁：自我介紹＋三頁預告）、`src/app/projects/page.tsx`（作品集）、`src/app/experiences/page.tsx`（更多經歷）、`src/app/interests/page.tsx`（興趣）。Navbar／Footer 移到 `src/app/layout.tsx` 全站共用，`src/app/template.tsx` 負責路由切換時的淡入轉場。
2. **視覺方向改成 editorial／藝廊質感**：暖米白背景、標題用 serif／內文用 sans 的字體對比、強調色用在時間軸縱線、bio 裝飾線、專案編號等版面元素上，不只是標籤底色。
3. **作品集不對稱網格 + live 即時預覽**：`Project` 型別新增 `livePreview?: boolean`（是否已實測確認這個 demo 可以安全嵌入 iframe）。`livePreview: true` 的專案（農業行情比較網站、展覽語音導覽系統）用大圖卡片（`md:col-span-2`），卡片左半邊直接嵌入該專案**部署好的真實網站**（用 CSS `scale(0.4)` 把 iframe 內容放大到 250% 再縮小顯示，模擬「桌面版縮圖」效果，`pointer-events-none` 讓它是純預覽不能互動）——好處是內容永遠是最新的，不會因為改版而過期，也不需要另外準備截圖檔案。其餘專案（Artstore、Attendance System、Mos Sales App）維持純文字、較輕量的條列樣式，`ProjectCard` 多一個 `wide` prop 控制純文字卡片要不要佔滿兩欄。**注意：曾經用過 Tailwind `grid-auto-flow: dense` 讓卡片自動排出不對稱網格，但 dense 會為了補空隙把後面的卡片視覺上拉到前面（例如 04 跑到 02 上面），閱讀順序跟編號對不起來，2026-08-22 已經改成 `layoutProjects()` 顯式計算版面，卡片一律照陣列順序排列，不會再有這個問題。**
4. **更多經歷改成 zigzag 時間軸**：`Experience` 型別新增 `embeds?: ExperienceEmbed[]`，項目用 `src/components/ExperienceItem.tsx` 沿中央/左側時間軸縱線左右交錯排列（`src/app/experiences/page.tsx` 畫縱線，手機版收合成單欄、時間軸貼左）。
5. **iframe 嵌入**：新增 `src/components/EmbedFrame.tsx`，YouTube 用 16:9 畫框；p5.js 用 sketch 實際的 `createCanvas()` 尺寸（`nativeWidth`/`nativeHeight`，見 `experiences.ts`）——**p5.js 編輯器的「full」檢視不會自動縮放適應 iframe 大小，而是照畫布原生像素渲染**，如果直接把它塞進一個比例不符的方形/固定尺寸畫框會被裁切。做法是讓 iframe 用畫布原生尺寸（例如 B612 是 500×1000）渲染，外層再用 CSS `transform: scale()` 整個縮小到想要的顯示寬度（預設 300px），這樣才能完整顯示整件作品又不用佔滿版面。外層都有畫廊風格的細邊框＋陰影「相框」效果。
6. **demo 連結更新**：Attendance System 補上新的 demo 連結；展覽語音導覽系統補上 demo 連結；Artstore 在 2026-08-23 也補上新的 demo 連結（`artstore-iyld.vercel.app`），但這個網站自己設定了 CSP `frame-ancestors 'self'`，明確擋掉跨網域 iframe 嵌入，所以只加 `demo` 連結、沒有設 `livePreview`，卡片維持純文字樣式。

### iframe 嵌入測試結果（用無頭瀏覽器實際載入驗證過，不是憑猜測）

更多經歷（p5.js／YouTube／akaSwap）：

| 項目 | 結果 | 處理方式 |
|---|---|---|
| 小王子的 B612（`/full/x8a54f3s_`） | ✅ 正常渲染（但畫布原生尺寸是 500×1000，一開始用固定方形畫框裁切掉大半作品，2026-08-22 改成「原生尺寸 + CSS scale 縮小」才顯示完整） | 嵌入 p5.js iframe，`nativeWidth: 500, nativeHeight: 1000` |
| 聽樹木在說話（YouTube `/embed/LtkxBMrIcHI`） | ✅ 正常渲染 | 直接嵌入 YouTube iframe，另一支影片（`dE76uhe8yB0`）保留為連結 |
| p5.js 手機殼設計課程教學片段（YouTube `/embed/CBCg_8X5azg`） | ✅ 正常渲染 | 直接嵌入 YouTube iframe |
| p5.js 手機殼設計課程「修改後」（`/full/rOoA_hkb7`） | ❌ **不是被 iframe 權限擋住，是這個 p5.js 專案本身有程式錯誤**（`sketch.js` 第 27 行把 `COLOR` 陣列全部註解掉但後面程式碼還在用它，導致畫布空白，console 有 p5.js 自己噴出的錯誤訊息） | 沒有嵌入，改成純連結按鈕（編輯器修改前/修改後、課程講義）。**這是 Sydney 自己 p5.js 專案的既有 bug，不是這個作品集網站的問題**；如果之後想嵌入，需要先回 p5.js 編輯器把那幾行 `COLOR` 相關程式碼修好 |
| 典藏・記憶（akaSwap `event/csghs1250`） | ❌ 回傳 `X-Frame-Options: sameorigin`，瀏覽器直接拒絕顯示 | 沒有嵌入，改成連結按鈕 |

作品集（四個有 demo 連結的專案，測試能不能當成 live 預覽嵌入卡片）：

| 專案 | 結果 | 處理方式 |
|---|---|---|
| 農業行情比較網站（agri-price-compare） | ✅ 正常渲染，反覆測試皆穩定 | `livePreview: true`，大圖卡片嵌入即時預覽 |
| 展覽語音導覽系統（siena-exhibition） | ✅ 正常渲染，反覆測試皆穩定 | `livePreview: true`，大圖卡片嵌入即時預覽 |
| Attendance System（attendance-system-theta-two） | ⚠️ **不穩定**：單獨嵌入測試會正常顯示登入畫面，但放進實際頁面（跟另外兩個 iframe 同時載入）時，該站自己的 client-side 主題初始化邏輯偶爾會失敗，畫面整個空白（DOM 其實有載入，但 CSS 變數沒套上、視覺上什麼都看不到）。這是 Attendance System **自己的程式**在跨網域 iframe 環境下的既有脆弱點（很可能跟第三方 iframe 的 storage 存取限制有關），不是這個作品集網站能修的，而且用戶瀏覽器的第三方隱私限制只會讓這個問題更常出現 | 沒有設 `livePreview`，維持純文字條列卡片，但 `demo` 連結還留著、按下去直接開新分頁正常可用（單獨開啟這個網址完全沒問題，只有「嵌在 iframe 裡」不穩定） |
| Artstore（artstore-iyld，2026-08-23 補上的新 demo） | 一開始 ❌ 被 CSP `frame-ancestors 'self'` 擋掉；Sydney 把 Artstore 的 CSP 改成 `frame-ancestors 'self' https://sydney-portfolio-iota.vercel.app`（白名單加上正式網址）後 ✅ 正常渲染，已在正式網址上實測確認 | `livePreview: true`，大圖卡片嵌入即時預覽。**注意：這個 CSP 白名單是鎖定 `https://sydney-portfolio-iota.vercel.app` 這個確切網域**，所以本地 `npm run dev`（localhost）測試這張卡片時仍然會被擋，這是預期行為不是 bug；如果之後這個 Vercel 網址改變（例如換成自訂網域），要記得回 Artstore 那邊同步更新 CSP 白名單，不然嵌入又會失效 |

### 已知待辦 / 之後可能要補的事

- p5.js「手機殼設計課程（修改後）」的 sketch 本身有 bug（見上表），畫布目前空白。之後如果 Sydney 想把它也嵌入網站，要先去 p5.js 編輯器把 `COLOR` 那幾行改好。
- Attendance System 的 live 預覽不穩定（見上表），目前用純文字卡片 + 正常可用的 demo 連結。如果之後 Sydney 修好那個站台自己的第三方 iframe 相容性問題，可以把 `src/data/projects.ts` 裡 Attendance System 那筆加上 `livePreview: true` 改回大圖即時預覽卡片。
- 自我介紹（`profile.bio`）在 2026-12-15 重寫為 5 段（藝術 → 高一資訊課與自學 → 大學專題 → AI → 興趣），刻意保留故事性，不套用專案頁的報告體。之後有新專題，更新第三段即可；不要寫主修領域（Sydney 沒有主修特定領域）。
- 目前沒有放 LinkedIn 或其他社群連結（尚未提供），之後有的話可以加進 `src/data/profile.ts` 的 `contact` 物件，並在 `About.tsx` / `Footer.tsx` 加上對應連結。
- 繪畫的「其他」媒材分頁目前有 6 件作品；如果之後想幫「素描」補上作品，要在 `src/data/paintings.ts` 的 `paintingMediums` 陣列新增一個 `{ id: "sketch", labelZh: "素描", labelEn: "Sketch", folder: "sketch", works: [...] }` 物件，並把照片放進 `public/images/interests/painting/sketch/`，元件會自動抓到新分頁，不用改 `PaintingMediums.tsx`。
- 色鉛筆練習（水果/蔬菜/其他三分類、21 個品項）目前是固定清單；之後要新增/移除品項或分類，改 `src/data/paintingPractice.ts` 對應項目，`files` 陣列要填實際存在於 `public/images/interests/painting/practice/<category-id>/<item-id>/` 的檔名，不要憑空編。**這批照片色調是 Sydney 明確決定不調整、直接用原圖的，之後除非 Sydney 再次要求，不要主動幫這批照片做白平衡/亮度校正**（見上方第七輪的說明）。
- 織品手作（`src/data/media.ts` 的 `textileWorks`）目前 7 筆；之後要新增作品，加一筆 `TextileWork`（記得填實際 `width`/`height`），照片放進 `public/images/interests/textile/`；如果新作品是很寬的全景照，加 `wide: true` 讓它獨佔一整行，不然會被擠進窄欄。
- 烘焙食譜清單預期維持 5-6 則、汰換不無限增加，之後要換掉某一則時直接改 `src/data/recipes.ts` 對應物件（換照片記得同時把新檔案放進 `public/images/interests/baking/`）。
- Attendance System、Mos Sales App 標示為「2026/7 ~ 2026/8」（已結束），之後有重大進展或想拿掉時間標示時，記得更新 `statusLabel` 或直接移除該欄位。
- 2026-08-28 Sydney 回報 Artstore 嵌入卡片「好像有點問題」（截圖顯示 iframe 區塊是瀏覽器的載入失敗圖示），追查到一半後 Sydney 表示問題已解決，沒有進一步確認根本原因（很可能只是在 localhost 上看到的預期行為——Artstore 的 CSP 白名單只放行正式網址，見上方 iframe 測試結果表格）。**如果之後又回報同樣的畫面，先確認是不是在 localhost 而非正式網址上測試的**，避免重複排查已知的預期行為。

## 程式架構

```
src/
  app/
    layout.tsx              # 全站 Metadata、<html>/<body>、掛 Navbar + Footer + <main>
    template.tsx              # 路由切換時的淡入轉場（page-fade-in，純 CSS，不用動畫函式庫）
    globals.css                 # Tailwind 匯入、色彩變數（含強調色）、兩組字體堆疊、page-fade-in keyframe
    page.tsx                     # 首頁「/」：組裝 About + PagePreviews（三頁預告）
    interests/page.tsx            # 「/interests」：興趣頁頁首 + InterestsExplorer
    projects/page.tsx              # 「/projects」：作品集標題 + 不對稱網格（layoutProjects() 顯式計算卡片順序/寬度，不用 grid-auto-flow: dense）
    experiences/page.tsx            # 「/experiences」：更多經歷標題 + zigzag 時間軸（縱線 + ExperienceItem）
  components/
    Navbar.tsx                       # "use client"，sticky 導覽列，usePathname() 判斷 active 頁面（4 個連結）
    About.tsx                         # 首頁自我介紹：姓名（serif）、系級、求職狀態 badge、bio（左側裝飾線）、技能標籤、聯絡方式
    PagePreviews.tsx                    # 首頁最下方三頁預告（作品集/更多經歷/興趣），套用 /projects 基準樣式
    InterestsExplorer.tsx               # "use client"，/interests 頁的 4 分類切換 tab + 內容面板容器
    PaintingPanel.tsx                     # 繪畫內容面板：組合 PaintingSeries + PaintingMediums + PaintingPractice 三層
    PaintingSeries.tsx                     # 繪畫「系列作品」：廿四節氣 6 張，可收合（CollapsibleSection），讀 data/paintings.ts 的 solarTermsSeries
    PaintingMediums.tsx                     # 繪畫「媒材作品集」："use client"，可收合，水彩/油畫/色鉛筆/其他分頁切換，每個分頁依作品橫向/直向自動分排，讀 data/paintings.ts 的 paintingMediums
    PaintingPractice.tsx                     # 繪畫「色鉛筆練習」："use client"，可收合，水果/蔬菜/其他分類頁籤 → 品項分組顯示照片，單張照片的品項自動合併同一排，讀 data/paintingPractice.ts
    CollapsibleSection.tsx                     # 共用的可收合區塊外殼（標題列 + 收合/展開按鈕），套用在繪畫的三大區塊
    ArtworkImage.tsx                             # 共用的作品圖片元件：點擊放大燈箱（React Portal）+ 防右鍵/拖曳存檔，套用在繪畫與織品手作的所有照片
    TextilePanel.tsx                          # 織品手作內容面板：開場白 + 7 件作品清單（/projects 基準樣式，編號+標題+小介紹+照片），讀 data/media.ts 的 textileWorks
    MusicPanel.tsx                          # 音樂內容面板，純文字，無資料檔
    BakingPanel.tsx                          # "use client"，烘焙縮圖清單 + 點擊展開食譜文字，讀 data/recipes.ts
    ProjectCard.tsx                           # 作品集卡片，依 project.livePreview 切換「大圖 live iframe 預覽卡片」/「純文字條列」兩種樣式
    ExperienceItem.tsx                         # 更多經歷單一項目：時間軸圓點 + 左右交錯定位 + 內容卡片
    EmbedFrame.tsx                              # p5.js（原生尺寸+CSS scale 縮小）/ YouTube（16:9）iframe 畫框，畫廊風格邊框+陰影
    Footer.tsx                                   # 版權資訊 + Email/GitHub 連結
  data/
    profile.ts                                   # 個人資料：姓名、系級、求職狀態（badge/detail）、自我介紹、技能、聯絡方式
    media.ts                                       # /interests 頁的織品手作資料（型別 TextileWork：file/titleZh/description/width/height/wide?）+ 音樂文字常數 + 織品手作開場白
    paintings.ts                                    # 繪畫「系列作品」（solarTermsSeries）與「媒材作品集」（paintingMediums，型別 PaintingMedium：id/labelZh/labelEn/folder/works，works 是 Painting[]：file/titleZh/titleEn/width/height/mediaNote?/layoutGroup?）
    paintingPractice.ts                              # 繪畫「色鉛筆練習」水果/蔬菜/其他三分類（型別 PracticeCategory：id/labelZh/labelEn/items，items 是 PracticeItem[]：id/labelZh/labelEn/files，files 是 PracticeFile[]：file/width/height）
    recipes.ts                                      # 烘焙食譜清單（型別 Recipe：name/image/description/meta）
    projects.ts                                      # 主要專案清單（型別 Project：name/description/tech/github/demo?/livePreview?/statusLabel?）
    experiences.ts                                    # 更多經歷清單（型別 Experience：title/description/tags/links[]/embeds?）
```

## 內容資料來源

自我介紹文字（`profile.bio`）、五個主要專案與四段更多經歷的文字內容，皆維持先前規格定案的版本，這輪改版沒有更動文字，只調整版面呈現方式與新增 iframe 嵌入。demo 連結（Attendance System、展覽語音導覽系統）與 `livePreview` 欄位是這輪新增。

**之後要改內容，只需要動 `src/data/*.ts`，不用碰元件程式碼：**

- 修改自我介紹、求職狀態、技能標籤、聯絡方式 → 改 `src/data/profile.ts`
- 修改首頁最下方三頁預告文字 → 改 `src/components/PagePreviews.tsx` 裡的 `previews` 陣列
- 修改 `/interests` 頁的織品手作作品或音樂文字 → 改 `src/data/media.ts` 的 `textileWorks`（`TextileWork`：`file`/`titleZh`/`description`/`width`/`height`/`wide?`）；補照片放進 `public/images/interests/textile/`，很寬的全景照記得加 `wide: true`
- 新增／移除／修改繪畫「系列作品」或「媒材作品集」→ 改 `src/data/paintings.ts`；照片放進 `public/images/interests/painting/series/` 或 `public/images/interests/painting/<medium-folder>/`，建議先用 `sharp` 之類的工具壓縮（resize 到最長邊 1600px、JPEG quality 80 左右），原始照片常常單張 2-4MB。**每筆一定要填實際的 `width`/`height`**（例如 `sharp(file).metadata()` 讀出來的值），不要憑感覺填或沿用別張的數字，不然畫廊網格會裁到或壓扁作品；`PaintingMediums.tsx` 會依 `width > height` 自動把作品分成橫向/直向兩排，近正方形容易誤判的作品可以加 `layoutGroup: "landscape" | "portrait"` 手動覆寫
- 新增／移除／修改繪畫「色鉛筆練習」品項 → 改 `src/data/paintingPractice.ts`（`PracticeCategory` → `PracticeItem` → `PracticeFile`），照片放進 `public/images/interests/painting/practice/<category-id>/<item-id>/`，`files` 陣列要跟資料夾裡實際存在的檔名完全一致（不要用猜的），`width`/`height` 也要是實際讀出來的尺寸；新增品項前先用 `ls` 之類的指令列出實際檔名清單、用 `sharp` 讀出每張的實際尺寸，再寫進資料檔。**這批照片色調是 Sydney 明確要求不調整、直接用原圖的，不要主動幫它們做白平衡/亮度校正**（見上方第七輪說明）
- 新增／移除／修改烘焙食譜 → 改 `src/data/recipes.ts`，照片放進 `public/images/interests/baking/`（建議先壓縮過再放，原始手機照片單張常常 2-4MB）
- 新增／移除／修改主要作品集卡片 → 改 `src/data/projects.ts`（`livePreview: true` 會變成大圖即時預覽卡片並佔兩欄，記得先照本文件「iframe 嵌入測試結果」的方法實測過該 demo 能不能穩定嵌入再設定；沒有 `livePreview` 就是純文字條列卡片；沒有 demo 連結時不要填 `demo` 欄位）
- 新增／移除／修改更多經歷卡片 → 改 `src/data/experiences.ts`（`links` 陣列可以放 1 個到多個連結；`embeds` 陣列可以放 p5.js 或 YouTube 嵌入，型別是 `{ kind: "p5"; url; nativeWidth; nativeHeight; displayWidth? }` 或 `{ kind: "youtube"; videoId }`。p5.js 的 `nativeWidth`/`nativeHeight` 要填該 sketch `createCanvas()` 的實際尺寸，不然畫面會被裁切，見上方 iframe 測試結果表格的說明；不確定能不能嵌入的來源建議先用本文件「iframe 嵌入測試結果」的方法實測再加）

## 中英切換與專案詳細頁（2026-12-15，第八輪）

- `src/lib/i18n.tsx`：`Text = string | { zh, en }`。顯示用的文字一律用 `<T v={...} />`，`useLang().t()` 只用在屬性（alt、aria-label），「中文＋英文小字」的標題用 `<Bilingual>`。新增任何看得到的文字都要同時寫中英文。
- 語言優先順序：網址 `?lang=en` > 上次選擇（localStorage）> 中文。英文履歷可直接給 `https://sydney-portfolio-iota.vercel.app/?lang=en`。
- **換行**：內文不要加 `max-w-*`，跟頁面容器同寬；`<T>` 會自動綁住中文段尾幾個字避免單字落行。改版後檢查 320／390／768／1024／1440／1920 六種寬度、中英文都要看。
- **文體**：新增的專案內容用報告體（名詞式標題，目的／方法／結果／限制），不用問句、口語或行銷語氣（Sydney 指定）。

### 新增一個有詳細頁的專案

1. 內容資料寫在 `src/data/<專案>Case.ts`，數字都要有出處，不要自行推算或美化；AI 協助與組員的部分如實寫在分工。
2. 頁面放 `src/app/projects/<id>/page.tsx`，用 `src/components/CaseParts.tsx` 的 `Block`、`Points`、`Roles` 和 `CaseImage.tsx`，開頭放返回 `/projects` 的連結。
3. `src/data/projects.ts` 加一筆：`image`（封面圖）＋`detail`（詳細頁路徑）會顯示成大圖卡片。`github` 可省略，private repo 不放連結。圖片放 `public/images/projects/<id>/`。
4. `/projects` 與首頁預告的副標題寫了專案數量，要一起更新。
5. 作品集一律由新到舊排序（照 `projects.ts` 陣列順序），每筆都要填 `statusLabel` 時間，新專案插在對應位置。

- `/projects/pcb-ai`：KiCad × AI，內容在 `src/data/pcbCase.ts`，數字都來自各 Trial 報告，不要自行增加；`route.py` 與檢查腳本是 AI 寫的，分工要如實寫。只用公開資料。

**多個對話會同時改這個 repo**：開始前先 `git pull`，只改自己那個專案的檔案，推送前再 pull 一次。repo 是公開的，推上去的東西會留在歷史裡：不要放組員姓名、學號、密碼、資料集原始資料或公司資訊。推到 main 等於上線，先給 Sydney 預覽並取得同意。

## 部署資訊

- GitHub repo：`https://github.com/sydney052007/sydney-portfolio`（public，多頁 editorial 改版已 push 上去）
- Vercel 專案網址：`https://sydney-portfolio-iota.vercel.app/`（已連結 GitHub repo，push 到 main 會自動重新部署）
  - 部署時 Vercel 專案預設開啟了「Vercel Authentication」（部署保護），會導致所有訪客（包含面試官）看到 404，Sydney 已在 Vercel Dashboard → Settings → Deployment Protection 手動關閉。**之後如果重新連結專案或建立新專案，記得檢查這個設定沒有被重新打開。**

## 之後的維護方式

1. 改內容 → 改 `src/data/*.ts`（或元件樣式）
2. 本地確認：`npm run lint && npm run build`（有需要的話 `npm run dev` 肉眼檢查，並確認手機/平板/桌機三種寬度 RWD 正常、四個頁面切換 URL 有正確改變）。**改圖片檔案後如果懷疑瀏覽器看到的還是舊版本：先用 `ss -tlnp | grep ":PORT"` 找出真正在監聽的 PID 並 `kill -9`（不要只信任 `lsof | xargs kill` 沒噴錯就代表殺成功），清掉 `.next/cache/images` 再重開，並用 `curl` 直接檢查 server 吐出的內容，比反覆猜測快取更快**（詳見第七輪的除錯記錄）
3. 如果新增/修改 iframe 嵌入來源，先實際在瀏覽器測試能不能顯示（很多網站會用 `X-Frame-Options` 或 CSP 擋 iframe），不要留空白或報錯的 iframe，測不出來就用連結按鈕代替
4. `git add` → `git commit` → `git push`（推送前跟 Sydney 確認一次）
5. Vercel 已連結此 GitHub repo，push 到 main 分支後會自動觸發重新部署，不需要手動操作
