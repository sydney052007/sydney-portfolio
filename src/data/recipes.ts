import type { Text } from "@/lib/i18n";

export type Recipe = {
  name: Text;
  image: string;
  description: Text;
  meta: Text;
};

export const recipes: Recipe[] = [
  {
    name: { zh: "全穀黑麥鷹嘴豆咖啡酸種小法棍（焦糖洋蔥內餡）", en: "Whole Rye, Chickpea and Coffee Sourdough Mini Baguettes (Caramelized Onion Filling)" },
    image: "/images/interests/baking/sourdough-1.jpg",
    description:
      { zh: "食材：全穀黑麥粉 280g、鷹嘴豆粉 120g、酸種 60g、手沖咖啡 250g、鹽 8g、洋車前子粉 20g、烤洋蔥 1 顆", en: "Ingredients: 280 g whole rye flour, 120 g chickpea flour, 60 g sourdough starter, 250 g pour-over coffee, 8 g salt, 20 g psyllium husk, 1 roasted onion" },
    meta: { zh: "份量：約 5-6 條（總粉重 400g）｜ 總時間：約 30 小時（含 24 小時冷藏發酵）", en: "Yield: about 5–6 pieces (400 g flour) | Total time: about 30 hours, including 24 hours of cold fermentation" },
  },
  {
    name: { zh: "全麥米穀地瓜泥咖啡酸種麵包（地瓜漩渦長棍）", en: "Whole Wheat, Rice and Coffee Sourdough with Sweet Potato Swirl" },
    image: "/images/interests/baking/sourdough-2.jpg",
    description:
      { zh: "食材：全麥粉 320g、米穀粉 80g、酸種 80g、手沖咖啡 260-280g、鹽 8g、地瓜泥 1 顆（約 100-120g）", en: "Ingredients: 320 g whole wheat flour, 80 g rice flour, 80 g sourdough starter, 260–280 g pour-over coffee, 8 g salt, 1 mashed sweet potato (about 100–120 g)" },
    meta: { zh: "份量：總粉重 400g，麵團約 790-830g ｜ 總時間：約 3 天（含隔夜冷藏發酵）", en: "Yield: 400 g flour, about 790–830 g dough | Total time: about 3 days, including overnight cold fermentation" },
  },
  {
    name: { zh: "全麥蕎麥甜菜根蔥花酸種麵包", en: "Whole Wheat, Buckwheat and Beetroot Sourdough with Scallion" },
    image: "/images/interests/baking/sourdough-3.jpg",
    description:
      { zh: "食材：全麥粉 308g、蕎麥粉 72g、甜菜根粉 20g、酸種 60g、希臘優格 110g、水 280-285g、鹽 3.5g、昆布鹽 20g、蔥花 40-50g", en: "Ingredients: 308 g whole wheat flour, 72 g buckwheat flour, 20 g beetroot powder, 60 g sourdough starter, 110 g Greek yogurt, 280–285 g water, 3.5 g salt, 20 g kombu salt, 40–50 g scallion" },
    meta: { zh: "份量：總粉重 400g，麵團約 880-900g ｜ 總時間：約 3 天（含隔夜冷藏發酵）", en: "Yield: 400 g flour, about 880–900 g dough | Total time: about 3 days, including overnight cold fermentation" },
  },
  {
    name: { zh: "黑麥米穀馬鈴薯酸種麵包", en: "Rye, Rice and Potato Sourdough" },
    image: "/images/interests/baking/sourdough-4.jpg",
    description:
      { zh: "食材：黑麥粉 200g、米穀粉 50g、全麥粉 50g、酸種 60g、馬鈴薯泥 130g、洋車前子粉 15g、鹽 5g、海苔 2-3 片、白話梅肉 12g", en: "Ingredients: 200 g rye flour, 50 g rice flour, 50 g whole wheat flour, 60 g sourdough starter, 130 g mashed potato, 15 g psyllium husk, 5 g salt, 2–3 sheets of nori, 12 g dried plum" },
    meta: { zh: "份量：總粉重 300g，麵團約 700g，一顆中型圓麵包 ｜ 總時間：約 3 天（含隔夜冷藏發酵）", en: "Yield: 300 g flour, about 700 g dough, one medium round loaf | Total time: about 3 days, including overnight cold fermentation" },
  },
  {
    name: { zh: "全麥黑麥鷹嘴豆馬鈴薯番茄乾酸種麵包", en: "Whole Wheat, Rye and Chickpea Sourdough with Potato and Sun-Dried Tomato" },
    image: "/images/interests/baking/sourdough-5.jpg",
    description:
      { zh: "食材：全麥粉 280g、黑麥粉 80g、鷹嘴豆粉 40g、酸種 80g、水 260-300g、鹽 8g、馬鈴薯丁 60-90g、番茄乾 20-25g", en: "Ingredients: 280 g whole wheat flour, 80 g rye flour, 40 g chickpea flour, 80 g sourdough starter, 260–300 g water, 8 g salt, 60–90 g diced potato, 20–25 g sun-dried tomato" },
    meta: { zh: "份量：總粉重 400g，麵團約 850g，分兩條長型麵包 ｜ 總時間：約 3 天（含隔夜冷藏發酵）", en: "Yield: 400 g flour, about 850 g dough, two long loaves | Total time: about 3 days, including overnight cold fermentation" },
  },
];
