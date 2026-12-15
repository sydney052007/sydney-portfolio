import type { Text } from "@/lib/i18n";

// Case study shown at /projects/pcb-ai. Every figure comes from the project's
// own trial reports; do not add numbers that are not in those reports.

export const roles: { who: Text; items: Text[] }[] = [
  {
    who: { zh: "本人", en: "Author" },
    items: [
      { zh: "制定題目、範圍與限制：僅使用公開資料，以製造檔為終點，不進行打樣", en: "Defined the topic, scope and constraints: public data only, ending at fabrication files, no physical build" },
      { zh: "制定通過標準與修改上限，決定各階段是否繼續", en: "Defined the pass criteria and the limit on code changes, and decided whether each stage could proceed" },
      { zh: "核對 Trial 0 主要零件的資料手冊數值，審閱報告", en: "Verified key part values for Trial 0 against datasheets, and reviewed the reports" },
    ],
  },
  {
    who: { zh: "AI（Claude Code）", en: "AI (Claude Code)" },
    items: [
      { zh: "選料並標註出處，以腳本產生電路圖，擺放零件", en: "Part selection with sources, scripted schematic generation, component placement" },
      { zh: "撰寫佈線程式 route.py 與檢查腳本", en: "Development of the routing program route.py and the checking scripts" },
      { zh: "輸出製造檔，分析失敗原因，撰寫報告", en: "Fabrication file export, failure analysis and report drafting" },
    ],
  },
];

export type Trial = {
  id: string;
  label: string;
  title: Text;
  summary: Text;
  facts: { k: Text; v: Text }[];
  images: { src: string; alt: Text; width: number; height: number }[];
};

export const trials: Trial[] = [
  {
    id: "trial-0",
    label: "Trial 0",
    title: { zh: "USB-C 轉 3.3 V 測試板", en: "USB-C to 3.3 V test board" },
    summary: { zh: "以低複雜度電路板驗證由規格至製造檔的完整流程。", en: "A low-complexity board used to verify the complete process from specification to fabrication files." },
    facts: [
      { k: { zh: "規模", en: "Size" }, v: { zh: "2 層、11 個零件、20 × 30 mm", en: "2 layers, 11 parts, 20 × 30 mm" } },
      { k: { zh: "檢查結果", en: "Checks" }, v: { zh: "ERC 0 錯誤、DRC 0 錯誤（1 個警告已接受）", en: "0 ERC errors, 0 DRC errors (1 accepted warning)" } },
    ],
    images: [],
  },
  {
    id: "trial-1",
    label: "Trial 1",
    title: { zh: "Wi-Fi 溫濕度感測節點", en: "Wi-Fi temperature and humidity sensor" },
    summary: { zh: "電路包含 Wi-Fi 模組、USB 資料線與感測器。2 層板無法避免訊號與電源走線交叉，因此改為 4 層。原擬接受的 USB 走線例外經查不符公開設計指南，故重新擺放 13 個零件。", en: "The design includes a Wi-Fi module, USB data lines and a sensor. Signal and power traces could not be routed without crossing on 2 layers, so the board was changed to 4 layers. A USB routing exception initially proposed for acceptance was found not to comply with a published design guide, and 13 components were repositioned." },
    facts: [
      { k: { zh: "規模", en: "Size" }, v: { zh: "4 層、29 個零件、32 × 34 mm", en: "4 layers, 29 parts, 32 × 34 mm" } },
      { k: { zh: "檢查結果", en: "Checks" }, v: { zh: "DRC 0 錯誤；設計規則 47 項通過；版面規則有 2 項例外已接受", en: "0 DRC errors; 47 design rule checks passed; 2 layout exceptions accepted" } },
      { k: { zh: "USB 走線長度差", en: "USB trace length mismatch" }, v: "21 mm → 1.7 mm" },
      { k: { zh: "穩壓器最壞溫度（估算）", en: "Regulator worst-case temperature (estimate)" }, v: "161 °C → 84 °C" },
    ],
    images: [
      { src: "/images/projects/pcb/trial1-board.png", alt: { zh: "Trial 1 電路板上視 3D 圖", en: "Trial 1 board, 3D top view" }, width: 1568, height: 1568 },
    ],
  },
  {
    id: "trial-2",
    label: "Trial 2",
    title: { zh: "12 鍵小鍵盤：佈線程式通用性評估", en: "12-key keypad: evaluation of router generality" },
    summary: { zh: "評估為 Trial 1 開發的佈線程式是否適用於差異較大的電路板。測試前凍結程式版本並登記預測；修改上限於第一次結果產生後、修改程式前訂為 2 處。", en: "Evaluates whether the routing program developed for Trial 1 can be applied to a substantially different board. The program version was frozen and predictions were recorded before testing. The limit of two code changes was set after the first result and before any modification." },
    facts: [
      { k: { zh: "規模", en: "Size" }, v: { zh: "2 層、12 個按鍵、Raspberry Pi Pico", en: "2 layers, 12 keys, Raspberry Pi Pico" } },
      { k: { zh: "結果", en: "Result" }, v: { zh: "未修改 75% → 修改 2 處後 100%、DRC 0 錯誤", en: "75% routed unmodified → 100% with 0 DRC errors after 2 changes" } },
      { k: { zh: "迴歸測試", en: "Regression test" }, v: { zh: "修改後程式於 Trial 1 電路板的輸出與原版逐位元組相同", en: "Output of the modified program on the Trial 1 board is byte-for-byte identical to the original" } },
    ],
    images: [
      { src: "/images/projects/pcb/trial2-board.png", alt: { zh: "Trial 2 電路板 3D 圖", en: "Trial 2 board, 3D view" }, width: 1568, height: 984 },
      { src: "/images/projects/pcb/trial2-routing.png", alt: { zh: "Trial 2 最終佈線，上層紅色、下層藍色", en: "Trial 2 final routing, top layer red, bottom layer blue" }, width: 1598, height: 977 },
    ],
  },
];

export const routingRuns: { change: Text; done: string; drc: string; pass: boolean }[] = [
  { change: { zh: "未修改", en: "Unmodified" }, done: "75%", drc: "0", pass: false },
  { change: { zh: "調高搜尋上限", en: "Higher search limit" }, done: "100%", drc: "6", pass: false },
  { change: { zh: "支援自訂形狀焊墊", en: "Support for custom-shaped pads" }, done: "100%", drc: "0", pass: true },
  { change: { zh: "加上 Pico 下方禁止佈線區（板子設定，不算程式修改）", en: "No-routing zone under the Pico (board setting, not a code change)" }, done: "100%", drc: "0", pass: true },
];

export const lessons: Text[] = [
  { zh: "通過 DRC 不代表設計符合要求。DRC 未檢出 USB 走線不符設計指南，因此另行建立設計規則檢查。", en: "Passing DRC does not ensure an adequate design. DRC did not detect that the USB routing deviated from the design guide, so separate design rule checks were added." },
  { zh: "檢查腳本以刻意加入錯誤的設計進行反向測試，確認具備檢出能力。", en: "Checking scripts were tested against designs with deliberate errors to confirm their ability to detect faults." },
  { zh: "採用腳本而非 MCP 工具，因腳本可重複執行並逐行審查。", en: "Scripts were used instead of an MCP tool because they can be rerun and reviewed line by line." },
];

export const limits: Text[] = [
  { zh: "未打樣、未量測，亦未經 PCB 或 RF 工程師審查。", en: "The boards have not been fabricated or measured, and have not been reviewed by a PCB or RF engineer." },
  { zh: "無工程師作業時間作為基準，無法評估效率差異。", en: "No engineer working time is available as a baseline, so efficiency cannot be compared." },
  { zh: "通用性僅以一塊新電路板測試；除 KiCad 內建 DRC 外，檢查項目由同一 AI 撰寫。", en: "Generality was tested on one new board only. Apart from the built-in KiCad DRC, the checks were written by the same AI." },
];
