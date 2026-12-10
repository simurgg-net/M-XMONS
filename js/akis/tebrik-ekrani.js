// Doğru cevap sonrası ilgili sahne numarasının MP3 kaydını çalar
class TebrikEkrani {
  constructor(oyun) {
    this.oyun = oyun;
  }

  ekraniAc() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const sonCanavarMi = durum.canavarSirasi == 2;
    const sonAsamaMi = durum.asamaSirasi == 2;

    if (sonAsamaMi && sonCanavarMi) {
      oyun.profesor.profesorKonussun(
        "You completed the separation process correctly! The monsters have been cleared away. Thank you.",
        "Continue",
        () => oyun.ekranlar.rozet.ekraniAc(),
        "",
        "",
        SesHaritasi.sahneSesiGetir(32)
      );
      return;
    }

    const aktifAsama = ASAMA_LISTESI[durum.asamaSirasi];
    const dogruSahneNo = aktifAsama.dogruSahneNolari[durum.canavarSirasi];

    oyun.profesor.profesorKonussun(
      "Great job! You’re doing very well!",
      "Next",
      () => {
        if (sonCanavarMi) {
          this.sonrakiAsamayaGec();
        } else {
          this.sonrakiCanavaraGec();
        }
      },
      "",
      "",
      SesHaritasi.sahneSesiGetir(dogruSahneNo)
    );
  }

  sonrakiAsamayaGec() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const bitenAsamaSirasi = durum.asamaSirasi;
    durum.asamaSirasi++;
    durum.canavarSirasi = 0;
    oyun.ilerlemeNoktalari.noktalariBoya(durum);

    let ekstraKartlar = "";
    if (bitenAsamaSirasi == 1) {
      ekstraKartlar = KartListesi.kartlariHtmlYap(ASAMA_LISTESI[2].kartlar);
    }

    const gecisSahneNo = ASAMA_LISTESI[bitenAsamaSirasi].sonrakiSahneNo;
    oyun.profesor.profesorKonussun(
      ASAMA_LISTESI[bitenAsamaSirasi].sonrakiYazi,
      "Continue",
      () => oyun.ekranlar.soru.ekraniAc(),
      ekstraKartlar,
      "",
      SesHaritasi.sahneSesiGetir(gecisSahneNo)
    );
  }

  sonrakiCanavaraGec() {
    this.oyun.durum.canavarSirasi++;
    this.oyun.ekranlar.soru.ekraniAc();
  }
}
