// Profesör konuşsun: daktilo yazısı + ilgili sahne MP3 kaydı + devam butonu
class ProfesorKonusmasi {
  constructor(oyun) {
    this.oyun = oyun;
  }

  profesorKonussun(yazi, butonYazisi, butonaBasilinca, ekstraHtml, canavarSvg, sesYolu) {
    const oyun = this.oyun;
    oyun.sahne.herkesiYerlestir(
      DedektifCizici.dedektifleriCiz(),
      canavarSvg || "",
      ProfesorCizici.profesoruCiz()
    );
    oyun.panel.panelinIcineYaz(
      `<div class="who"><span class="av">🎓</span><b>Professor</b></div>` +
      `<p id="${ELEMAN.konusmaYazisi}" class="tx"></p>` +
      `${ekstraHtml || ""}` +
      `<button class="btn" id="${ELEMAN.devamButonu}">${butonYazisi}</button>`
    );

    oyun.yaziMakinesi.harfHarfYaz(Dom.bul(ELEMAN.konusmaYazisi), yazi);
    oyun.konusmaSesi.sesDosyasiCal(sesYolu, yazi);

    Dom.bul(ELEMAN.devamButonu).onclick = () => {
      oyun.yaziMakinesi.yazmayiDurdur();
      oyun.konusmaSesi.okumayiDurdur(true);
      butonaBasilinca();
    };
  }
}
