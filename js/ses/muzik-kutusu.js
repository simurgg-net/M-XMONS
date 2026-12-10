// Intro müziğini (sesler/0.mp3) tüm slaytlarda kesintisiz çalar; boş sayfalarda yüksek (%85), konuşmalı sayfalarda kısık (%12) tutar
class MuzikKutusu {
  constructor(sesDurumu, notaCalici) {
    this.sesDurumu = sesDurumu;
    this.notaCalici = notaCalici;
    this.muzikOynatici = null;

    // Boş sayfalarda yüksek ses (%85), profesör konuşurken kısık ses (%12 - kapatmadan alttan devam eder)
    this.yuksekSesSeviyesi = 0.85;
    this.kisikSesSeviyesi = 0.12;
    this.gecisZamanlayicisi = null;
  }

  muzigiHazirla() {
    if (this.muzikOynatici) {
      return this.muzikOynatici;
    }
    const dosyaYolu = SesHaritasi.sahneSesiGetir(0) || "sesler/0.mp3";

    const oynatici = new Audio(dosyaYolu);
    oynatici.loop = true;
    oynatici.preload = "auto";
    oynatici.volume = this.yuksekSesSeviyesi;

    this.muzikOynatici = oynatici;
    return oynatici;
  }

  muzigiBaslat() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    const oynatici = this.muzigiHazirla();
    if (oynatici.paused) {
      const oynatmaSozu = oynatici.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch((hata) => {
          console.warn("Intro müziği oynatılamadı:", hata);
        });
      }
    }
  }

  // Konuşma olan sayfalarda intro müziğini kapatmaz, %12 seviyesine kısar
  sesiKis() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.kisikSesSeviyesi);
  }

  // Konuşma olmayan boş sayfalarda intro müziğini %85 yüksek sese çıkarır
  sesiYukselt() {
    if (this.sesDurumu.susturuldu) {
      return;
    }
    this.muzigiBaslat();
    this.sesSeviyesineYumusakGec(this.yuksekSesSeviyesi);
  }

  sesSeviyesineYumusakGec(hedefSeviye) {
    if (!this.muzikOynatici) {
      return;
    }
    clearInterval(this.gecisZamanlayicisi);
    const adimSayisi = 8;
    const baslangic = this.muzikOynatici.volume;
    const fark = hedefSeviye - baslangic;
    let adim = 0;

    this.gecisZamanlayicisi = setInterval(() => {
      adim++;
      const yeniSeviye = baslangic + (fark * (adim / adimSayisi));
      this.muzikOynatici.volume = Math.max(0, Math.min(1, yeniSeviye));
      if (adim >= adimSayisi) {
        clearInterval(this.gecisZamanlayicisi);
      }
    }, 25);
  }

  muzigiDurdur() {
    clearInterval(this.gecisZamanlayicisi);
    if (this.muzikOynatici && !this.muzikOynatici.paused) {
      this.muzikOynatici.pause();
    }
  }
}
