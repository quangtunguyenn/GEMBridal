import raw from "./brides.json";

export type BridePhoto = { src: string; w: number; h: number };
const albums = raw as Record<string, BridePhoto[]>;

export type BrideStory = {
  id: string;
  no: string;
  title: string;
  note: string;
  cover: number; // index in the album
  /** object-position that keeps the bride's face in frame when the panel is narrow */
  pos: string;
  photos: BridePhoto[];
};

// Descriptive titles only – no invented names or quotes. Swap in real testimonials when the client provides them.
export const brideStories: BrideStory[] = [
  { id: "fb1", no: "01", title: "Tiệc cưới vườn xanh", note: "Váy ren trắng, voan dài giữa không gian vườn đêm lấp lánh đèn.", cover: 4, pos: "62% 0%", photos: albums.fb1 },
  { id: "fb2", no: "02", title: "Sân khấu cánh hoa", note: "Tà váy ren thướt tha trên lối đi hoa, dưới ánh sáng ấm áp.", cover: 2, pos: "30% 0%", photos: albums.fb2 },
  { id: "fb3", no: "03", title: "Lễ cưới truyền thống", note: "Váy ren trễ vai nổi bật giữa sắc đỏ và hoa hồng rực rỡ.", cover: 1, pos: "64% 0%", photos: albums.fb3 },
  { id: "fb4", no: "04", title: "Bộ ảnh studio", note: "Váy tulle nhẹ nhàng, voan mỏng và hoa trắng tinh khôi.", cover: 2, pos: "66% 0%", photos: albums.fb4 },
];
