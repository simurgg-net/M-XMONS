// Sağ üstteki ses aç/kapa butonu
class SesButonu {
  constructor(sesDurumu, konusmaSesi, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.konusmaSesi = konusmaSesi;
    this.muzikKutusu = muzikKutusu;
  }

  butonuBagla() {
    this.ikonuGuncelle();
    Dom.bul(ELEMAN.sesButonu).onclick = () => this.sesiAcKapat();
  }

  sesiAcKapat() {
    this.sesDurumu.susturuldu = !this.sesDurumu.susturuldu;
    this.ikonuGuncelle();

    if (this.sesDurumu.susturuldu) {
      this.konusmaSesi.okumayiDurdur(false);
      if (this.muzikKutusu) {
        this.muzikKutusu.muzigiDurdur();
      }
    } else if (this.muzikKutusu) {
      this.muzikKutusu.sesiYukselt();
    }
  }

  ikonuGuncelle() {
    const ikon = this.sesDurumu.susturuldu ? SES_IKON_YOLLARI.off : SES_IKON_YOLLARI.on;
    Dom.bul(ELEMAN.sesIkonu).innerHTML = ikon;
  }
}
