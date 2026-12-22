import type { Text } from "@/lib/i18n";

export type Project = {
  id: string;
  name: Text;
  description: Text;
  tech: Text[];
  // omit when the repo is private
  github?: string;
  demo?: string;
  // source archive under public/, for projects without a public repo
  download?: string;
  // whether `demo` has been tested to render reliably inside an iframe
  livePreview?: boolean;
  statusLabel?: Text;
  // still image + internal case-study page, instead of a live iframe
  image?: { src: string; alt: Text };
  // key of a component thumbnail in ProjectCard; replaces image.src on the card (image.alt is kept)
  cover?: string;
  detail?: string;
};

// Newest first. Give every project a statusLabel.
export const projects: Project[] = [
  {
    id: "random-match-chat",
    name: { zh: "隨機配對聊天器", en: "Random Match Chat" },
    description:
      { zh: "依興趣標籤一對一配對的終端機聊天程式。Server 只負責配對與裁決，聊天、三種小遊戲與限時回合由兩個 client 直接連線進行，並處理連線失敗與斷線。（網路程式設計概論課程期末專題，三人一組）", en: "A terminal chat program that pairs users one-to-one by interest tags. The server only matches users and rules on connections. Chat, three games and timed rounds run directly between the two clients, with handling for failed and lost connections. (Final project, Introduction to Network Programming, team of three.)" },
    tech: ["C", "TCP Sockets", "POSIX Threads", "P2P", "OpenSSL SHA-256"],
    image: {
      src: "/images/projects/random-match-chat/cover.png",
      alt: { zh: "系統架構：server 負責配對與裁決，以 PING 偵測斷線；兩個 client 以 P2P 直連並用 TCP keepalive 偵測斷線，對話中可玩猜拳、四子棋與拔河", en: "System architecture: the server matches clients and rules on connections, using PING to detect loss; the two clients connect directly by P2P with TCP keepalive, and can play rock-paper-scissors, Connect Four and tug of war" },
    },
    cover: "random-match-chat",
    detail: "/projects/random-match-chat",
    github: "https://github.com/random-match-chat/random-match-chat",
    statusLabel: "2026/12",
  },
  {
    id: "knowledge-tracing",
    name: { zh: "以作答行為特徵預測學生表現：知識追蹤", en: "Knowledge Tracing with Behavioral Features" },
    description:
      { zh: "以學生過去的作答紀錄預測下一題是否答對，比較三層特徵在兩種模型上的表現。主要增益來自題目難度等非行為特徵；作答時間、提示等行為特徵在交叉驗證中有小幅增益，在測試集上無法確認。（機器學習概論課程期末專題）", en: "Predicts whether a student answers the next problem correctly from past responses, comparing three feature levels across two models. Most of the gain comes from non-behavioral features such as problem difficulty. Behavioral features such as response time and hints add a small gain in cross-validation that the test set cannot confirm. (Final project, Introduction to Machine Learning.)" },
    tech: ["Python", "scikit-learn", "pandas", "Logistic Regression", "Random Forest"],
    github: "https://github.com/sydney052007/kt-behavior-features",
    image: {
      src: "/images/projects/knowledge-tracing/cover.png",
      alt: { zh: "特徵階梯：R0 加上題目難度與上一題成為 R0d，交叉驗證 ROC-AUC 增加 0.077 至 0.078；再加上行為特徵成為 R1，增加 0.005 至 0.010", en: "Feature ladder: adding difficulty and the last answer turns R0 into R0d, raising cross-validation ROC-AUC by 0.077 to 0.078; adding behavioral features turns R0d into R1, raising it by 0.005 to 0.010" },
    },
    cover: "knowledge-tracing",
    detail: "/projects/knowledge-tracing",
    statusLabel: "2026/11 ~ 2026/12",
  },
  {
    id: "pcb-ai",
    name: { zh: "AI 輔助電路板設計：KiCad 前期測試", en: "AI-Assisted Circuit Board Design: Preliminary Tests in KiCad" },
    description: {
      zh: "評估 AI 能否依需求規格完成可供板廠使用的製造檔。以 Claude Code 搭配 KiCad 完成三塊電路板，DRC 錯誤均為 0。本人負責制定範圍、規則與通過標準。電路板未打樣，亦未經工程師審查。",
      en: "Evaluates whether AI can produce fabrication files from a requirements specification. Three boards were completed with Claude Code and KiCad, all with 0 DRC errors. The author defined the scope, rules and pass criteria. The boards have not been fabricated or reviewed by an engineer.",
    },
    tech: ["Claude Code", "KiCad 10", "Python", "kicad-cli", { zh: "迴歸測試", en: "Regression testing" }],
    image: {
      src: "/images/projects/pcb/trial2-board.png",
      alt: { zh: "12 鍵小鍵盤電路板的 3D 算繪圖", en: "3D render of the 12-key keypad board" },
    },
    detail: "/projects/pcb-ai",
    statusLabel: "2026/11",
  },
  {
    id: "attendance",
    name: { zh: "員工出缺勤與工作進度管理系統（Attendance System）", en: "Attendance System: Staff Attendance and Work Progress" },
    description:
      { zh: "為一間未滿 10 人的小型企業開發的員工出勤與工作進度管理系統，透過 Claude Code 進行協作開發。實作 RBAC 權限管理（員工／主管／老闆三種角色）、請假與班表管理功能（含月曆檢視），並使用資料庫交易與樂觀鎖（optimistic locking）處理並發請求，確保排班資料一致性。", en: "An attendance and work progress system for a small business with fewer than 10 employees, built in collaboration with Claude Code. It has role-based access (employee, manager, owner), leave and shift management with a calendar view, and uses database transactions and optimistic locking so that concurrent requests keep the schedule consistent." },
    tech: ["Node.js", "Express", "PostgreSQL", "Prisma", "React", "TypeScript"],
    github: "https://github.com/sydney052007/attendance-system",
    demo: "https://attendance-system-theta-two.vercel.app/",
    statusLabel: "2026/7 ~ 2026/8",
  },
  {
    id: "mos-sales",
    name: { zh: "門市銷售與庫存分析 App（Mos Sales App）", en: "Mos Sales App: Store Sales and Inventory Analysis" },
    description:
      { zh: "為門市打工經驗開發的銷售與庫存分析行動應用程式，透過 Claude Code 協作開發並部署為 Android APK。具備品項編輯、銷售數據分析頁面，並根據星期別（day-of-week）銷售資料提供庫存/進貨建議功能。", en: "A mobile app for sales and inventory analysis that grew out of my part-time job in a store, built in collaboration with Claude Code and packaged as an Android APK. It has item editing, a sales analysis page, and stocking suggestions based on day-of-week sales." },
    tech: ["React", "Capacitor", "Android"],
    github: "https://github.com/sydney052007/mos-sales-app",
    statusLabel: "2026/7 ~ 2026/8",
  },
  {
    id: "audio-guide",
    name: { zh: "展覽語音導覽系統", en: "Exhibition Audio Guide" },
    description:
      { zh: "為實際藝術展覽獨立開發的全端語音導覽平台。訪客輸入展品代碼即可查詢說明並自動播放語音；管理員端具備完整 CRUD 功能與雲端音訊管理，部署至 Vercel。", en: "A full-stack audio guide I built on my own for a real art exhibition. Visitors enter an exhibit code to read its description and hear the audio automatically. The admin side has full CRUD and cloud audio management. Deployed on Vercel." },
    tech: ["React", "TypeScript", "Supabase", "Vite", "Vercel"],
    github: "https://github.com/sydney052007/siena_exhibition",
    demo: "https://siena-exhibition.vercel.app/",
    livePreview: true,
    statusLabel: "2026/4",
  },
  {
    id: "agri-price",
    name: { zh: "農業行情比較網站", en: "Agricultural Price Comparison" },
    description:
      { zh: "串接農委會開放資料並以爬蟲補充即時資訊，呼叫 Gemini AI 分析當季蔬果價格與供需，產出選購建議。（大一計算機概論課程專題）", en: "Combines open data from Taiwan's agriculture authority with scraped live prices, then uses Gemini to analyze prices and supply of seasonal produce and suggest what to buy. (Course project, Introduction to Computer Science, first year.)" },
    tech: ["Python", { zh: "政府開放資料 API", en: "Government open data API" }, { zh: "網頁爬蟲", en: "Web scraping" }, "Gemini API"],
    github: "https://github.com/sydney052007/agri-price-compare",
    demo: "https://agri-price-compare.vercel.app/",
    livePreview: true,
    statusLabel: "2025/9 ~ 2026/1",
  },
  {
    id: "artstore",
    name: { zh: "P2P 藝術品租賣平台（Artstore）", en: "Artstore: P2P Art Rental and Sales Platform" },
    description:
      { zh: "全端 P2P 交易平台，供藝術品供應商上架畫作供用戶租借或購買。實作 Google OAuth 與本地帳號雙重認證、角色權限管理（用戶／供應商／管理員）、圖片上架與處理功能，以 HAProxy 做負載均衡並部署至雲端。（高中時期開發）", en: "A full-stack P2P marketplace where art suppliers list works for users to rent or buy. It has both Google OAuth and local sign-in, role-based access (user, supplier, admin), image upload and processing, and HAProxy load balancing, and is deployed to the cloud. (Built in high school.)" },
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "Sequelize",
      "PostgreSQL",
      "Google OAuth",
      "HAProxy",
    ],
    github: "https://github.com/sydney052007/artstore",
    demo: "https://artstore-iyld.vercel.app/home",
    livePreview: true,
    statusLabel: "2024/9 ~ 2025/6",
  },
];
