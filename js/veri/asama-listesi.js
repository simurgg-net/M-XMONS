// 3 aşama: soru, seçenekler, profesör yazıları, sahne numaraları ve bilgi kartları
const ASAMA_LISTESI = [
  {
    ad: "States of matter",
    kontrolAnahtari: "hal",
    soru: "What is its state?",
    secenekler: ["solid", "liquid", "gas"],
    dogruSahneNolari: [4, 7, 10],
    yanlisSahneNolari: [5, 8, 11],
    yanlisCevapYazisi: "Try again. The shape of solids does not change. Liquids flow and take the shape of their container. Gases spread out to fill the available space, even when we cannot see them.",
    sonrakiYazi: "You’re doing very well! Decide whether it’s homogeneous or heterogeneous next.",
    sonrakiSahneNo: 12,
    kartlar: [
      ["solid", "Keeps its own shape."],
      ["liquid", "Flows and takes the shape of its container."],
      ["gas", "Spreads out to fill all the space."]
    ]
  },
  {
    ad: "Types of mixtures",
    kontrolAnahtari: "karisimTuru",
    soru: "Homogeneous or heterogeneous?",
    secenekler: ["homogeneous", "heterogeneous"],
    dogruSahneNolari: [14, 17, 20],
    yanlisSahneNolari: [15, 18, 21],
    yanlisCevapYazisi: "Try again. A homogeneous mixture has the same composition and appearance throughout. A heterogeneous mixture contains substances that can be seen separately.",
    sonrakiYazi: "Elimination: This method separates large pieces from small pieces using a perforated tool.\nStraining: This method separates a solid from a liquid using a filter.\nMagnetic separation: This method separates magnetic substances, such as iron.",
    sonrakiSahneNo: 22,
    kartlar: [
      ["homogeneous", "Same composition and look throughout."],
      ["heterogeneous", "Parts can be seen separately."]
    ]
  },
  {
    ad: "Separation methods",
    kontrolAnahtari: "ayirmaYontemi",
    soru: "Which method separates it?",
    secenekler: ["sieving", "filtration", "magnetization"],
    dogruSahneNolari: [24, 27, 30],
    yanlisSahneNolari: [25, 28, 31],
    yanlisCevapYazisi: "Elimination: This method separates large pieces from small pieces using a perforated tool.\nStraining: This method separates a solid from a liquid using a filter.\nMagnetic separation: This method separates magnetic substances, such as iron.",
    kartlar: [
      ["sieving", "Separates large pieces from small ones with a perforated tool."],
      ["filtration", "Separates a solid from a liquid with a filter."],
      ["magnetization", "Separates magnetic substances, such as iron."]
    ]
  }
];
