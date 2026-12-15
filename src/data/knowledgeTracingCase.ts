import type { Text } from "@/lib/i18n";

// Sources (aggregates only, no student-level data):
// - kt-behavior-features results/02_analysis and results/05_report_tables
//   (a_main_A, b_paired_A, c_ablation, e_cross_school, h_error_segments_*,
//   r1r_paired, r1r_vs_r0d_rel, error_calibration_ece, test_final_a, test_final_paired)
// - Course final report, 2026-12-12 version

export const repoUrl = "https://github.com/sydney052007/kt-behavior-features";
export const datasetUrl =
  "https://sites.google.com/site/assistmentsdata/home/2009-2010-assistment-data/skill-builder-data-2009-2010";

export const title: Text = {
  zh: "以作答行為特徵預測學生表現：知識追蹤",
  en: "Predicting Student Performance with Behavioral Features in Knowledge Tracing",
};

export const summary: Text = {
  zh: "機器學習概論課程期末專題（單人一組）。以學生過去的作答紀錄預測下一題是否答對，並量測作答時間、提示與嘗試次數等行為特徵的額外貢獻。主要增益來自非行為特徵；行為特徵在交叉驗證中有小幅增益，在測試集上無法確認。",
  en: "Final project for Introduction to Machine Learning, completed individually. It predicts whether a student answers the next problem correctly from past responses, and measures what behavioral features such as response time, hints and attempts add. Most of the gain comes from non-behavioral features. Behavioral features add a small gain in cross-validation that the test set cannot confirm.",
};

export const tech = ["Python", "scikit-learn", "pandas", "Logistic Regression", "Random Forest"];

export const purpose: Text[] = [
  {
    zh: "學生是否學會某項技能無法直接觀察，因此以「下一題是否答對」作為替代指標，任務為二元分類。",
    en: "Whether a student has learned a skill cannot be observed directly, so the next answer serves as a proxy. The task is binary classification.",
  },
  {
    zh: "研究重點為：在過去的對錯紀錄之外，作答行為是否提供額外的預測力。",
    en: "The study examines whether response behavior adds predictive power beyond the record of right and wrong answers.",
  },
];

export const dataRows: { label: Text; value: Text }[] = [
  {
    label: { zh: "資料集", en: "Dataset" },
    value: { zh: "ASSISTments 2009–2010 Skill Builder 修正版", en: "ASSISTments 2009–2010 Skill Builder, corrected version" },
  },
  {
    label: { zh: "範圍", en: "Scope" },
    value: { zh: "技能 47 與 311，僅含單一技能的主題目", en: "Skills 47 and 311, single-skill main problems only" },
  },
  {
    label: { zh: "規模", en: "Size" },
    value: { zh: "36,048 列、1,743 位學生、41 所學校、2,186 條序列", en: "36,048 rows, 1,743 students, 41 schools, 2,186 sequences" },
  },
  {
    label: { zh: "答錯比例", en: "Wrong answers" },
    value: { zh: "35.8%（答錯為正類）", en: "35.8% (the positive class)" },
  },
  {
    label: { zh: "訓練與驗證", en: "Training and validation" },
    value: { zh: "1,481 位學生、30,516 列，以學生分組做 5-fold", en: "1,481 students, 30,516 rows, 5-fold grouped by student" },
  },
  {
    label: { zh: "測試集", en: "Test set" },
    value: { zh: "262 位學生、5,532 列，只執行一次", en: "262 students, 5,532 rows, run once" },
  },
];

export const levels: { id: string; adds: Text }[] = [
  {
    id: "R0",
    adds: { zh: "過去答對與答錯次數、技能別、有無歷史紀錄", en: "Past correct and wrong counts, skill, and whether any history exists" },
  },
  {
    id: "R0d",
    adds: {
      zh: "R0 加上 item_diff（其他學生在該題的平滑答對率）與上一題是否答對",
      en: "R0 plus item_diff (smoothed correct rate of other students on the problem) and whether the previous answer was correct",
    },
  },
  {
    id: "R1",
    adds: {
      zh: "R0d 加上 7 個行為特徵：提示（2）、作答時間（2）、嘗試次數（2）、鷹架題請求比例（1）",
      en: "R0d plus seven behavioral features: hints (2), response time (2), attempts (2) and scaffold request rate (1)",
    },
  },
];

export const method: Text[] = [
  {
    zh: "模型為邏輯迴歸（LR）與隨機森林（RF）。LR 為線性基準，RF 用於檢查結論是否隨模型改變。",
    en: "Two models are used: logistic regression (LR) as the linear baseline, and random forest (RF) to check whether the conclusion depends on the model.",
  },
  {
    zh: "主要指標為 ROC-AUC。測試集的 95% 區間以學生為單位重抽 2,000 次（cluster bootstrap）計算。",
    en: "The main metric is ROC-AUC. The 95% intervals on the test set come from a student-level cluster bootstrap with 2,000 resamples.",
  },
];

export const rationale: Text[] = [
  {
    zh: "三層特徵逐層包含：R1 與 R0d 只差行為特徵，兩者的差值即為行為特徵的額外貢獻。",
    en: "The three feature levels are nested. R1 and R0d differ only in the behavioral features, so their difference is what behavior adds.",
  },
  {
    zh: "以學生切分資料：評估對象是模型沒有看過的學生，同一位學生不會同時出現在訓練與驗證資料。",
    en: "The data are split by student, because the evaluation targets unseen students. No student appears in both training and validation.",
  },
  {
    zh: "特徵只使用第 1 到 t−1 題：目標題本身的提示次數等欄位含有答案資訊，納入會造成資料洩漏。",
    en: "Features use only problems 1 to t−1. Fields of the target problem, such as its hint count, reveal the answer and would cause leakage.",
  },
  {
    zh: "item_diff 的訓練值以 out-of-fold 計算，不採用 leave-one-out：後者的數值會隨該列自己的答案反向變動，模型可由此推得答案。",
    en: "Training values of item_diff are computed out-of-fold. Leave-one-out was rejected because its value moves inversely with the row's own label, which lets the model infer the answer.",
  },
];

export type Row = { label: Text; lr: string; rf: string; strong?: boolean };

export const cvRows: Row[] = [
  { label: "R0", lr: "0.6690 ± 0.0229", rf: "0.6706 ± 0.0244" },
  { label: "R0d", lr: "0.7468 ± 0.0163", rf: "0.7479 ± 0.0154" },
  { label: "R1", lr: "0.7516 ± 0.0173", rf: "0.7576 ± 0.0154" },
  { label: "R0d − R0", lr: "+0.0778 ± 0.0101", rf: "+0.0773 ± 0.0134", strong: true },
  { label: "R1 − R0d", lr: "+0.0048 ± 0.0019", rf: "+0.0097 ± 0.0013", strong: true },
];

export const cvGains = [
  { step: "R0d − R0", values: [{ model: "LR", delta: 0.0778 }, { model: "RF", delta: 0.0773 }] },
  { step: "R1 − R0d", values: [{ model: "LR", delta: 0.0048 }, { model: "RF", delta: 0.0097 }] },
];

export const cvPoints: Text[] = [
  {
    zh: "兩項差值在 5 個 fold 皆為正。各 fold 共用訓練資料，不能視為 5 個獨立證據。",
    en: "Both differences are positive in all five folds. The folds share training data, so they are not five independent pieces of evidence.",
  },
  {
    zh: "消融實驗（僅 LR）：單獨加入 item_diff 增加 0.0710，單獨加入上一題對錯增加 0.0129。R0d 的增益主要來自 item_diff。",
    en: "Ablation (LR only): item_diff alone adds 0.0710 and the previous answer alone adds 0.0129. Most of the R0d gain comes from item_diff.",
  },
  {
    zh: "跨學校檢查：改以學校群切分後，R1 − R0d 為 LR +0.0044、RF +0.0095，與學生切分的結果接近。",
    en: "Cross-school check: when split by school group, R1 − R0d is +0.0044 for LR and +0.0095 for RF, close to the student split.",
  },
  {
    zh: "錯誤分析：行為特徵的增益在最難的三分之一題目最大（LR +0.0110、RF +0.0221）。此為探索性分析，未校正多重比較。",
    en: "Error analysis: the behavioral gain is largest on the hardest third of problems (LR +0.0110, RF +0.0221). This is exploratory and not corrected for multiple comparisons.",
  },
  {
    zh: "校準誤差（ECE）：R1 高於 R0d（LR 0.0059 → 0.0079，RF 0.0113 → 0.0201）。AUC 提高不代表預測機率更準確。",
    en: "Calibration error (ECE) is higher for R1 than R0d (LR 0.0059 → 0.0079, RF 0.0113 → 0.0201). A higher AUC does not mean more accurate probabilities.",
  },
  {
    zh: "事後變體 R1r：看過 R1 結果後另加 4 個相對於題目平均的特徵，R1r − R1 為 LR +0.0030、RF +0.0054。對照組加入相同特徵後，行為特徵的額外貢獻為 LR +0.0015、RF +0.0027，仍然很小。R1r 非主要結論，也未用於測試集。",
    en: "Post-hoc variant R1r: after seeing the R1 results, four features relative to the problem average were added. R1r − R1 is +0.0030 for LR and +0.0054 for RF. With the same features added to the control, the behavioral contribution is +0.0015 for LR and +0.0027 for RF, still small. R1r is not a main result and was not run on the test set.",
  },
];

export const testRows: Row[] = [
  { label: "R0", lr: "0.6755", rf: "0.6849" },
  { label: "R0d", lr: "0.7513", rf: "0.7538" },
  { label: "R1", lr: "0.7541", rf: "0.7590" },
  { label: "R0d − R0", lr: "+0.0758 [+0.0596, +0.0946]", rf: "+0.0689 [+0.0508, +0.0891]" },
  { label: "R1 − R0d", lr: "+0.0028 [−0.0022, +0.0075]", rf: "+0.0052 [−0.0008, +0.0111]", strong: true },
];

export const testIntervals = [
  { model: "LR", delta: 0.0028, low: -0.0022, high: 0.0075 },
  { model: "RF", delta: 0.0052, low: -0.0008, high: 0.0111 },
];

export const testPoints: Text[] = [
  {
    zh: "主要比較 R1 − R0d：兩個模型的 95% 區間都包含 0，結果為無法確認。測試集不能證明行為特徵有幫助，也不能證明沒有幫助。",
    en: "Primary comparison, R1 − R0d: both 95% intervals include 0, so the result is inconclusive. The test set shows neither that behavioral features help nor that they do not.",
  },
  {
    zh: "點估計與交叉驗證同為正值，但較小，原因未知。",
    en: "The point estimates are positive, as in cross-validation, but smaller. The reason is unknown.",
  },
  {
    zh: "次要比較 R0d − R0：區間不包含 0。此為描述性結果，未校正多重比較，且 R0d 同時多出兩個特徵，無法單獨歸因於其中一個。",
    en: "Secondary comparison, R0d − R0: the intervals exclude 0. This is descriptive and not corrected for multiple comparisons, and because R0d adds two features at once, the gain cannot be attributed to either one.",
  },
];

export const decisions: { title: Text; body: Text }[] = [
  {
    title: { zh: "核心比較改為 R0d 與 R1", en: "Core comparison changed to R0d versus R1" },
    body: {
      zh: "原設計比較 R0 與 R1，但兩者的差異混有題目難度與近期表現。加入 R0d 作為對照後，才能單獨量測行為特徵。",
      en: "The original design compared R0 with R1, but that difference mixes in problem difficulty and recent performance. Adding R0d as a control isolates the behavioral features.",
    },
  },
  {
    title: { zh: "測試協定先行登記", en: "Test protocol registered first" },
    body: {
      zh: "比較項目與判讀規則在執行前寫入 repo，程式凍結後測試集只執行一次。區間包含 0 時一律寫為無法確認。",
      en: "The comparisons and reading rules were committed to the repository before the run. The code was frozen and the test set was run once. Any interval that includes 0 is reported as inconclusive.",
    },
  },
  {
    title: { zh: "依結果陳述，不更換主題", en: "Topic kept after seeing the results" },
    body: {
      zh: "主要增益來自題目難度而非行為特徵。研究問題維持不變，避免看過結果後才改寫假設。",
      en: "Most of the gain came from problem difficulty, not behavior. The research question was kept, to avoid rewriting the hypothesis after the results were known.",
    },
  },
];

export const roles: { who: Text; items: Text[] }[] = [
  {
    who: { zh: "陳詠歆", en: "Sydney Chen" },
    items: [
      { zh: "研究設計、特徵與評估方式的決定", en: "Study design and decisions on features and evaluation" },
      { zh: "程式碼與實驗結果的審查", en: "Review of the code and experiment results" },
      { zh: "結果解讀、結論與報告論述", en: "Interpretation, conclusions and the argument of the report" },
    ],
  },
  {
    who: { zh: "AI 協助（Claude）", en: "AI assistance (Claude)" },
    items: [
      { zh: "Claude Code 依規格撰寫並執行實驗程式與測試", en: "Claude Code wrote and ran the experiment code and tests to specification" },
      { zh: "設計決策與 code review 的討論", en: "Discussion of design decisions and code review" },
      { zh: "報告草稿的回饋與措辭修改，經本人核准", en: "Feedback on report drafts and wording edits, approved by the author" },
    ],
  },
];

export const limits: Text[] = [
  {
    zh: "測試集只有 262 位學生，可能不足以偵測 0.005 至 0.010 的小幅增益。",
    en: "The test set has only 262 students and may be too small to detect a gain of about 0.005 to 0.010.",
  },
  {
    zh: "item_diff 使用其他學生的全部答案，未考慮時間先後，可能包含未來資訊，影響程度未知。",
    en: "item_diff uses all answers from other students without regard to time, so it may contain future information. The size of the effect is unknown.",
  },
  {
    zh: "資料沒有作答時間點，作答順序由 order_id 推定，無法驗證。",
    en: "The data have no timestamps. The order of answers is inferred from order_id and cannot be verified.",
  },
  {
    zh: "測試集的 26 所學校中有 25 所也出現在訓練資料，因此測試的是新學生，不是新學校。",
    en: "Of the 26 schools in the test set, 25 also appear in the training data, so the test covers new students, not new schools.",
  },
  {
    zh: "只涵蓋兩個技能與 2009–2010 年的資料，能否推廣到其他技能或較新的資料未知。",
    en: "Only two skills and data from 2009–2010 are covered. Generalization to other skills or newer data is unknown.",
  },
];

export const credit: Text = {
  zh: "本專題使用 ASSISTments TestBed 的匿名資料，謹此致謝。依使用條款，本頁與 repo 不提供原始資料，只呈現彙總數字。",
  en: "This project uses anonymized data from the ASSISTments TestBed, which is gratefully acknowledged. Under the terms of use, this page and the repository do not provide the raw data and show aggregates only.",
};

export const reference =
  "Feng, M., Heffernan, N. T., & Koedinger, K. R. (2009). Addressing the assessment challenge with an online system that tutors as it assesses. User Modeling and User-Adapted Interaction, 19(3), 243–266.";
