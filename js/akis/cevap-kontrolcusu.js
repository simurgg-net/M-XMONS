// Seçilen cevabı denetler; doğruysa tebrik ekranına, yanlışsa ilgili sahne numarasının sesine yönlendirir
class CevapKontrolcusu {
  constructor(oyun) {
    this.oyun = oyun;
  }

  cevabiKontrolEt(secilenCevap, canavar, asama, secenekButonlari, kontrolButonu) {
    const dogruMu = secilenCevap === canavar[asama.kontrolAnahtari];
    secenekButonlari.forEach(buton => (buton.disabled = true));
    kontrolButonu.disabled = true;

    const secilenButon = secenekButonlari.find(buton => buton.dataset.o === secilenCevap);
    secilenButon.classList.add(dogruMu ? "ok" : "no");

    if (dogruMu) {
      this.dogruBildiTepkisi();
    } else {
      this.yanlisBildiTepkisi();
    }

    setTimeout(() => {
      if (dogruMu) {
        this.oyun.ekranlar.tebrik.ekraniAc();
      } else {
        this.yanlisCevabiAcikla(canavar, asama);
      }
    }, 1000);
  }

  dogruBildiTepkisi() {
    this.oyun.konfeti.konfetiPatlat();
    this.oyun.efektSesleri.dogruCevapSesiCal();
  }

  yanlisBildiTepkisi() {
    this.oyun.durum.hataSayisi++;
    this.oyun.sahne.canavariTitret();
    this.oyun.efektSesleri.yanlisCevapSesiCal();
  }

  yanlisCevabiAcikla(canavar, asama) {
    const oyun = this.oyun;
    const canavarSirasi = oyun.durum.canavarSirasi;
    const sahneNo = asama.yanlisSahneNolari[canavarSirasi];

    oyun.profesor.profesorKonussun(
      asama.yanlisCevapYazisi,
      "Try again",
      () => oyun.ekranlar.soru.ekraniAc(),
      KartListesi.kartlariHtmlYap(asama.kartlar),
      CanavarCizici.canavariCiz(canavar, "w"),
      SesHaritasi.sahneSesiGetir(sahneNo)
    );
  }
}
