// Sayfa 3, 6, 9, 13, 16, 19, 23, 26, 29: Soru ekranları
class SoruEkrani {
  constructor(oyun) {
    this.oyun = oyun;
    this.cevapKontrolcusu = new CevapKontrolcusu(oyun);
  }

  ekraniAc() {
    const oyun = this.oyun;
    oyun.konusmaSesi.okumayiDurdur(false);
    oyun.muzikKutusu.sesiYukselt();

    const asama = ASAMA_LISTESI[oyun.durum.asamaSirasi];
    const canavar = CANAVAR_LISTESI[oyun.durum.canavarSirasi];
    oyun.ilerlemeNoktalari.noktalariBoya(oyun.durum);
    oyun.sahne.herkesiYerlestir(
      DedektifCizici.dedektifleriCiz(),
      CanavarCizici.canavariCiz(canavar, "q"),
      ""
    );
    oyun.sahne.canavarEtiketiniYaz(canavar.etiket + " · " + canavar.gorunus);
    oyun.panel.panelinIcineYaz(this.panelHtmlYap(asama));
    this.secenekleriBagla(canavar, asama);
  }

  panelHtmlYap(asama) {
    const durum = this.oyun.durum;
    let secenekButonlari = "";
    asama.secenekler.forEach((secenek, sira) => {
      secenekButonlari += `<button class="opt c${sira}" data-o="${secenek}">${IkonCizici.ikonuCiz(secenek)}<span>${secenek}</span></button>`;
    });
    return `<div class="chip">Stage ${durum.asamaSirasi + 1} · ${asama.ad} · Monster ${durum.canavarSirasi + 1}/3</div><h2>${asama.soru}</h2><div class="opts">${secenekButonlari}</div><button class="btn" id="${ELEMAN.devamButonu}" disabled>Check answer</button>`;
  }

  secenekleriBagla(canavar, asama) {
    let secilenCevap = null;
    const secenekButonlari = [...document.querySelectorAll(".opt")];
    const kontrolButonu = Dom.bul(ELEMAN.devamButonu);
    secenekButonlari.forEach(buton => {
      buton.onclick = () => {
        secilenCevap = buton.dataset.o;
        secenekButonlari.forEach(digerButon => digerButon.classList.toggle("sel", digerButon === buton));
        kontrolButonu.disabled = false;
      };
    });
    kontrolButonu.onclick = () => {
      this.cevapKontrolcusu.cevabiKontrolEt(secilenCevap, canavar, asama, secenekButonlari, kontrolButonu);
    };
  }
}
