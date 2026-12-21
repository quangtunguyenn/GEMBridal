import type { LightboxSlide } from "@/components/providers/Lightbox";

export type Silhouette = {
  id: string;
  label: string;
  intro: string;
  /** three featured designs shown as numbered cards */
  featured: { id: number; name: string }[];
  /** every photo of this silhouette (opens in the lightbox) */
  all: number[];
};

// Numbers refer to /public/images/gem-XX.webp (see scripts/optimize-images.mjs)
export const silhouettes: Silhouette[] = [
  {
    id: "ballgown",
    label: "Ballgown",
    intro: "Chân váy xòe rộng, phủ ren hoặc satin dựng khối – dáng công chúa kinh điển cho ngày trọng đại.",
    featured: [
      { id: 80, name: "Lace Reverie" },
      { id: 66, name: "Champagne Drape" },
      { id: 65, name: "Starlit Lace" },
    ],
    all: [80, 66, 65, 82, 0, 52, 64, 67, 68, 71, 70, 75, 77, 83, 59, 62, 63, 60, 51, 1, 5, 6, 7, 8, 9, 10, 11, 13, 18, 19, 20, 25, 26, 27, 34, 48, 50, 54, 55, 78],
  },
  {
    id: "corset",
    label: "Corset",
    intro: "Thân corset ôm dáng, đính hoa 3D hoặc pha lê – tôn vòng eo và đường nét vai trần.",
    featured: [
      { id: 3, name: "Satin Sculpt" },
      { id: 37, name: "Crystal Corset" },
      { id: 84, name: "Pearl Bodice" },
    ],
    all: [3, 37, 84, 2, 4, 12, 14, 21, 22, 29, 30, 33, 35, 36, 39, 40, 41, 42, 43, 44, 45, 86],
  },
  {
    id: "voan",
    label: "Voan & ren",
    intro: "Khăn voan viền ren thêu phủ nhẹ lên vai – khoảnh khắc kinh điển của cô dâu.",
    featured: [
      { id: 16, name: "Veil Heritage" },
      { id: 23, name: "Lace Whisper" },
      { id: 49, name: "Bridal Lace" },
    ],
    all: [16, 23, 49, 17, 24, 28, 31, 32, 38, 46, 69, 72],
  },
  {
    id: "organza",
    label: "Organza",
    intro: "Những đóa hoa organza khổng lồ nở trên vai và tà váy – điểm nhấn táo bạo, đầy nghệ thuật.",
    featured: [
      { id: 73, name: "Organza Bloom" },
      { id: 79, name: "Petal Cloud" },
      { id: 76, name: "Rose Drift" },
    ],
    all: [73, 79, 76, 61, 74, 81, 85],
  },
  {
    id: "aodai",
    label: "Áo dài cưới",
    intro: "Áo dài ren thanh lịch cùng nón quai thao và hoa cưới – nét duyên của cô dâu Việt.",
    featured: [
      { id: 53, name: "Áo dài ren" },
      { id: 47, name: "Nón quai thao" },
      { id: 57, name: "Hoa cưới" },
    ],
    all: [53, 47, 57, 56],
  },
];

export const toSlides = (ids: number[], alt: string): LightboxSlide[] => ids.map((id) => ({ id, alt }));

export const processSteps = [
  { no: "01", title: "Tư vấn", text: "Chia sẻ về ngày cưới, dáng người và gu thẩm mỹ để GEM gợi ý những thiết kế phù hợp nhất." },
  { no: "02", title: "Thử váy", text: "Trải nghiệm trực tiếp từng phom dáng, chất liệu và chi tiết cùng đội ngũ hỗ trợ tận tình." },
  { no: "03", title: "Điều chỉnh", text: "Tinh chỉnh số đo và chi tiết để chiếc váy ôm trọn dáng người và thật thoải mái khi mặc." },
  { no: "04", title: "Hoàn thiện", text: "Kiểm tra từng đường may, phối voan, phụ kiện và sẵn sàng cho khoảnh khắc trọng đại." },
];
