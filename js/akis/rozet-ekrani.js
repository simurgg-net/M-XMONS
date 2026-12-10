// Final ekranı: Matter Master rozeti takdimi (Sahne 33 -> sesler/33.mp3)
class RozetEkrani {
  constructor(oyun) {
    this.oyun = oyun;
  }

  ekraniAc() {
    const oyun = this.oyun;
    const durum = oyun.durum;
    const yazi = "I’m awarding you the Matter Master badge for your achievements.";

    durum.asamaSirasi = 2;
    durum.canavarSirasi = 3;
    oyun.ilerlemeNoktalari.noktalariBoya(durum);
    oyun.sahne.herkesiYerlestir(
      DedektifCizici.dedektifleriCiz(),
      RozetCizici.rozetiCiz(),
      ProfesorCizici.profesoruCiz()
    );

    let hataYazisi = "Perfect run, no mistakes!";
    if (durum.hataSayisi > 0) {
      hataYazisi = durum.hataSayisi + " retry" + (durum.hataSayisi > 1 ? "s" : "");
    }

    oyun.panel.panelinIcineYaz(
      `<h1>Matter Master!</h1>` +
      `<p>${yazi}</p>` +
      `<div class="chip">${hataYazisi}</div>` +
      `<button class="btn" id="${ELEMAN.devamButonu}">Play again</button>`
    );

    oyun.konusmaSesi.sesDosyasiCal(SesHaritasi.sahneSesiGetir(33), yazi);
    oyun.konfeti.konfetiPatlat();
    setTimeout(() => oyun.konfeti.konfetiPatlat(), 500);

    Dom.bul(ELEMAN.devamButonu).onclick = () => {
      oyun.konusmaSesi.okumayiDurdur(true);
      oyun.ekranlar.baslik.ekraniAc();
    };
  }
}
