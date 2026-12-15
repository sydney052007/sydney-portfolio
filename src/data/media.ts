import type { Text } from "@/lib/i18n";

export const musicText = { zh: "鋼琴 14 年、小提琴 12 年", en: "Piano for 14 years, violin for 12" };

export const textileIntro = { zh: "織毛線 2~3 年", en: "Knitting and crochet for 2–3 years" };

export type TextileWork = {
  file: string;
  title: Text;
  description: Text;
  width: number;
  height: number;
  // Very wide/panoramic pieces get squeezed too small in the multi-column
  // grid; set true to give them their own full-width row instead.
  wide?: boolean;
};

// public/images/interests/textile/
export const textileWorks: TextileWork[] = [
  { file: "vest-lotus-pink.jpg", title: { zh: "藕粉背心", en: "Lotus Pink Vest" }, description: { zh: "棒針，V 領無袖", en: "Knitted, V-neck, sleeveless" }, width: 1600, height: 1214 },
  { file: "vest-oat.jpg", title: { zh: "燕麥背心", en: "Oat Vest" }, description: { zh: "棒針，V 領綁帶開襟", en: "Knitted, V-neck, tie front" }, width: 1600, height: 1402 },
  { file: "gloves-cable.jpg", title: { zh: "麻花手套", en: "Cable Gloves" }, description: { zh: "棒針，露指設計", en: "Knitted, fingerless" }, width: 1307, height: 1600 },
  { file: "glove-pouch.jpg", title: { zh: "手套收納袋", en: "Glove Pouch" }, description: { zh: "勾針，兩色拼接、金屬四合釦", en: "Crocheted, two-tone, metal snap" }, width: 1600, height: 1600 },
  { file: "net-bag-handle.jpg", title: { zh: "提把網袋", en: "Net Bag with Handle" }, description: { zh: "勾針", en: "Crocheted" }, width: 883, height: 1600 },
  { file: "net-bag-tricolor.jpg", title: { zh: "三色網袋", en: "Tricolor Net Bags" }, description: { zh: "勾針，同款三色系列", en: "Crocheted, one pattern in three colors" }, width: 1600, height: 795 },
  { file: "pacman-blanket.jpg", title: { zh: "小精靈毯子", en: "Pac-Man Blanket" }, description: { zh: "勾針，六角形拼接工法", en: "Crocheted, joined hexagons" }, width: 1600, height: 635, wide: true },
];
