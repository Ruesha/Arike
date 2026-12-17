// Add your WhatsApp number (digits only, with country code), e.g. "23480XXXXXXXX"
export const WA_NUMBER = "";

export const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const GENERIC_MESSAGE =
  "Hi ÀRÍKÉ! I’d like to order. Please share available colours, size options, and delivery details. Thank you!";

export const fabricMessage = (name) =>
  `Hi ÀRÍKÉ! I’d like to order ${name}. Please share available colours, length, price, and delivery details. Thank you!`;

export const clothingMessage = (name) =>
  `Hi ÀRÍKÉ! I’d like to order ${name}. Please share available colours, my size options, and delivery details. Thank you!`;

// Placeholder products. Replace names and patterns (p1–p6) with your real range.
export const FABRICS = [
  { name: "Ẹlẹ́kọ Bloom", pattern: "p3", fabric: true },
  { name: "Ọ̀sùn Ripple", pattern: "p5", fabric: true },
  { name: "Ìlẹ̀kẹ̀ Rings", pattern: "p1", fabric: true },
  { name: "Àdìrẹ Tide", pattern: "p6", fabric: true },
];

export const CLOTHES = [
  { name: "Boubou with gele", pattern: "p1", fabric: false },
  { name: "Two-piece set", pattern: "p4", fabric: false },
  { name: "Beaded-strap dress", pattern: "p2", fabric: false },
];

export const BEST_SELLERS = [FABRICS[0], CLOTHES[0], FABRICS[2]];
