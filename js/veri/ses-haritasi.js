// Canva Storyboard (Sayfa 1-33) + Intro (0) için optimize edilmiş ses haritası
// Aynı olan konuşmalar tek dosyaya bağlanır ki tarayıcı aynı sesi tekrar tekrar indirmesin
class SesHaritasi {
  static olustur() {
    const harita = {
      0: "sesler/0.mp3",
      1: "sesler/1.mp3",
      12: "sesler/12.mp3",
      32: "sesler/32.mp3",
      33: "sesler/33.mp3"
    };

    // "Great job! You're doing very well!"
    [4, 7, 10, 14, 17, 20, 24, 27, 30].forEach(no => (harita[no] = "sesler/4.mp3"));
    // "Try again. The shape of solids..."
    [5, 8, 11].forEach(no => (harita[no] = "sesler/5.mp3"));
    // "Try again. A homogeneous mixture..."
    [15, 18, 21].forEach(no => (harita[no] = "sesler/15.mp3"));
    // "Elimination... Straining... Magnetic separation..."
    [22, 25, 28, 31].forEach(no => (harita[no] = "sesler/22.mp3"));

    return Object.freeze(harita);
  }

  static sahneSesiGetir(sahneNo) {
    return SES_HARITASI[sahneNo] || null;
  }
}

const SES_HARITASI = SesHaritasi.olustur();
