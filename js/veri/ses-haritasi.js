// Canva Storyboard (Sayfa 1-33) + Intro (0) için dinamik ses haritası (for döngüsüyle oluşturulur)
class SesHaritasi {
  static olustur() {
    const harita = {
      0: "sesler/0.mp3" // Tüm slaytlar boyunca dönen intro / arka plan müziği
    };

    // Konuşma olan sahne numaraları (1'den 33'e kadar)
    const konusmaSahneleri = [
      1,
      4, 5, 7, 8, 10, 11, 12,
      14, 15, 17, 18, 20, 21, 22,
      24, 25, 27, 28, 30, 31, 32, 33
    ];

    for (let sahneNo = 1; sahneNo <= 33; sahneNo++) {
      if (konusmaSahneleri.includes(sahneNo)) {
        harita[sahneNo] = `sesler/${sahneNo}.mp3`;
      }
    }

    return Object.freeze(harita);
  }

  // Sahne numarasına göre ilgili ses yolunu döndürür (Boş sahnelerde null döner)
  static sahneSesiGetir(sahneNo) {
    return SES_HARITASI[sahneNo] || null;
  }
}

const SES_HARITASI = SesHaritasi.olustur();
