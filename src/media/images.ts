import g1 from "./grazebox_1.jpg";
import g2 from "./grazebox_2.jpg";
import g3 from "./grazebox_3.jpg";
import g6 from "./grazebox_6.jpg";
import g7 from "./grazebox_7.jpg";
import g11 from "./grazebox_11.jpg";
import g12 from "./grazebox_12.jpg";
import g13 from "./grazebox_13.jpg";
import g14 from "./grazebox_14.jpg";
import g15 from "./grazebox_15.jpg";

export const media = {
  hero: g14,
  catering: g12,
  boxes: {
    petite: g2,
    classic: g3,
    grand: g14,
    "grazing-table": g6,
    "custom-cake": g1,
    "sweet-box": g13,
    "dessert-table": g15,
  } as Record<string, typeof g1>,
  gallery: [g3, g2, g11, g6, g7, g14, g12, g15, g13, g1],
};
