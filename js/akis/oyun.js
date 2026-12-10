// Tüm alt sistemleri üretip bağımlılıklarını enjekte eden ana orkestratör
class Oyun {
  constructor() {
    this.durum = new OyunDurumu();

    // Ses katmanı
    const sesDurumu = new SesDurumu();
    this.sesBaglami = new SesBaglami(sesDurumu);
    const notaCalici = new NotaCalici(sesDurumu, this.sesBaglami);
    this.muzikKutusu = new MuzikKutusu(sesDurumu, notaCalici);
    this.efektSesleri = new EfektSesleri(notaCalici);
    this.konusmaSesi = new KonusmaSesi(sesDurumu, this.muzikKutusu);
    this.sesButonu = new SesButonu(sesDurumu, this.konusmaSesi, this.muzikKutusu);

    // Arayüz katmanı
    this.sahne = new SahneYoneticisi();
    this.ilerlemeNoktalari = new IlerlemeNoktalari();
    this.panel = new PanelYoneticisi();
    this.yaziMakinesi = new YaziMakinesi();
    this.konfeti = new KonfetiPatlatici();
    this.dosyaPenceresi = new DosyaPenceresi();
    this.profesor = new ProfesorKonusmasi(this);

    // Ekran akış katmanı
    this.ekranlar = {
      baslik: new BaslikEkrani(this),
      dosya: new DosyaEkrani(this),
      soru: new SoruEkrani(this),
      tebrik: new TebrikEkrani(this),
      rozet: new RozetEkrani(this)
    };
  }

  baslat() {
    this.sahne.arkaPlaniCiz();
    this.sesButonu.butonuBagla();
    this.dosyaPenceresi.klasorButonunuBagla();
    this.ekranlar.baslik.ekraniAc();

    // Kullanıcı sayfada herhangi bir yere ilk tıkladığında veya tuşa bastığında müziği başlat
    const ilkEtkilesim = () => {
      this.sesBaglami.sesMotorunuUyandir();
      this.muzikKutusu.sesiYukselt();
      if (this.muzikKutusu.muzikOynatici && !this.muzikKutusu.muzikOynatici.paused) {
        ["pointerdown", "click", "keydown"].forEach(olay =>
          document.removeEventListener(olay, ilkEtkilesim, true)
        );
      }
    };

    ["pointerdown", "click", "keydown"].forEach(olay =>
      document.addEventListener(olay, ilkEtkilesim, true)
    );
  }
}
