import type { Text } from "@/lib/i18n";

export type ExperienceLink = {
  label: Text;
  url: string;
};

export type ExperienceEmbed =
  // nativeWidth/Height = the sketch's actual createCanvas() size; the p5 editor's "full" view doesn't scale to fit, so we render at native size and scale down visually to displayWidth
  | { kind: "p5"; url: string; nativeWidth: number; nativeHeight: number; displayWidth?: number }
  | { kind: "youtube"; videoId: string };

export type Experience = {
  title: Text;
  description: Text;
  tags: Text[];
  links: ExperienceLink[];
  embeds?: ExperienceEmbed[];
};

export const experiences: Experience[] = [
  {
    title: { zh: "典藏・記憶", en: "Archived Memories" },
    description:
      { zh: "校內自主學習計畫，12 人小組合作。透過光達掃描與 Unity 編輯，將中山女高五個具代表性的校園空間製成朦朧點雲影像，象徵記憶的模糊與空間的永存；成果以 NFT 形式上架至 akaSwap，並在校慶展覽中讓校友以問卷交換作品、重新回顧高中回憶。個人負責選址規劃、點雲拍攝、Discord 社群宣傳與展覽執行。過程中對 3D 建模與空間科技產生興趣，後續開始自學 Blender。", en: "A self-directed school project with a team of 12. Using LiDAR scanning and Unity, we turned five representative spaces at Zhongshan Girls High School into hazy point-cloud images that stand for how memory blurs while places remain. The works were released as NFTs on akaSwap, and at the school anniversary exhibition alumni could trade a questionnaire for a piece and look back on their school days. I handled site planning, point-cloud capture, Discord promotion and running the exhibition. The project got me interested in 3D modeling and spatial technology, and I went on to teach myself Blender." },
    tags: [{ zh: "LiDAR 光達掃描", en: "LiDAR scanning" }, "Unity", "NFT"],
    links: [{ label: { zh: "作品連結（akaSwap）", en: "View on akaSwap" }, url: "https://akaswap.com/event/csghs1250" }],
  },
  {
    title: { zh: "聽樹木在說話", en: "Listening to the Trees" },
    description:
      { zh: "跨領域自主學習專案（生物 × 設計 × 科技）。在交大景觀教授與樹醫師帶領下，透過視覺筆記觀察、分類與數位建模三個單元認識校園植物與空間的關係，最終與同組成員合作用 Unity 開發 AR 應用，為校內楓林道的植物賦予個性，行經時觸發不同互動內容。其他組員升高三後，獨自接手整合所有植物模型與互動機制，與教授反覆討論修改三個月完成。", en: "An interdisciplinary project across biology, design and technology. Guided by a landscape professor from NYCU and an arborist, we studied how campus plants relate to their surroundings through visual note-taking, classification and digital modeling. The team then built an AR app in Unity that gave the plants along the school's maple path their own personalities, with different interactions triggered as you walk by. After my teammates moved on to their final year, I took over integrating all the plant models and interactions on my own, revising with the professor over three months until it was finished." },
    tags: ["Unity", "AR", { zh: "3D 建模", en: "3D modeling" }],
    links: [{ label: { zh: "展示影片二", en: "Demo video 2" }, url: "https://www.youtube.com/watch?v=dE76uhe8yB0" }],
    embeds: [{ kind: "youtube", videoId: "LtkxBMrIcHI" }],
  },
  {
    title: { zh: "p5.js 手機殼設計課程", en: "p5.js Phone Case Workshop" },
    description:
      { zh: "高二選修 p5.js 程式藝術課程後，受邀為台北市長設計並帶領一堂十分鐘體驗課，在 STEAM 啟動記者會上公開教學。從固定圖案模板重新設計為可自由組合互動元件的手機殼創作課程，並製作講義、反覆演練掌握時間節奏與臨場應變能力，最終順利完成教學示範與媒體記者會體驗。", en: "After taking a p5.js creative coding elective in my second year of high school, I was invited to design and teach a ten-minute trial lesson for the Mayor of Taipei at a STEAM launch press conference. I redesigned a fixed-pattern template into a phone case lesson built from interactive elements that can be freely combined, wrote the handout, and rehearsed the timing until I could handle surprises on the spot." },
    tags: ["p5.js"],
    links: [
      {
        label: { zh: "p5.js 編輯器（修改前）", en: "p5.js editor (before)" },
        url: "https://editor.p5js.org/11130130/sketches/M10hIQGi",
      },
      {
        label: { zh: "p5.js 編輯器（修改後）", en: "p5.js editor (after)" },
        url: "https://editor.p5js.org/11130130/sketches/rOoA_hkb7",
      },
      { label: { zh: "課程講義", en: "Handout" }, url: "https://reurl.cc/xaADrb" },
    ],
    embeds: [{ kind: "youtube", videoId: "CBCg_8X5azg" }],
  },
  {
    title: { zh: "小王子的 B612", en: "The Little Prince's B612" },
    description:
      { zh: "個人 p5.js 生成藝術作品。以《小王子》為主題發想，運用粒子系統打造可互動的星空，點擊螢幕可將星星連線生成星球，並以 L-system 演算法生成巴歐巴樹。過程中學習 noise() 製造有秩序性的隨機效果、用 randomSeed 固定星球樣式、以 graph 方式裁剪出圓形星球。", en: "A personal generative art piece in p5.js inspired by The Little Prince. A particle system forms an interactive starry sky, clicking connects stars into planets, and an L-system grows the baobab trees. Along the way I learned to use noise() for ordered randomness, randomSeed to keep each planet's pattern stable, and graphics buffers to clip round planets." },
    tags: ["p5.js", "noise()", { zh: "粒子系統", en: "Particle system" }, "L-system"],
    links: [
      {
        label: { zh: "在新分頁開啟", en: "Open in a new tab" },
        url: "https://editor.p5js.org/11130130/full/x8a54f3s_",
      },
    ],
    embeds: [
      {
        kind: "p5",
        url: "https://editor.p5js.org/11130130/full/x8a54f3s_",
        nativeWidth: 500,
        nativeHeight: 1000,
      },
    ],
  },
];
