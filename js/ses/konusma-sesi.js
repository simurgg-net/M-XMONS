// Profesörün sahne MP3 kayıtlarını oynatır ve konuşma bitince intro müziğini tekrar yüksek sese alır
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.aktifSes = null;
  }

  sesDosyasiCal(dosyaYolu, yedekYazi, bitince) {
    this.okumayiDurdur(false);

    if (this.sesDurumu.susturuldu) {
      if (bitince) bitince();
      return;
    }

    if (!dosyaYolu) {
      if (this.muzikKutusu) {
        this.muzikKutusu.sesiYukselt();
      }
      if (bitince) bitince();
      return;
    }

    if (this.muzikKutusu) {
      this.muzikKutusu.sesiKis();
    }

    try {
      const ses = new Audio(dosyaYolu);
      this.aktifSes = ses;

      ses.onended = () => {
        this.aktifSes = null;
        this.konusmaSonrasiMuzigiYukselt();
        if (bitince) bitince();
      };

      ses.onerror = () => {
        this.aktifSes = null;
        this.yedekMetinOku(yedekYazi, bitince);
      };

      const oynatmaSozu = ses.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch(() => {
          this.yedekMetinOku(yedekYazi, bitince);
        });
      }
    } catch (hata) {
      this.yedekMetinOku(yedekYazi, bitince);
    }
  }

  yedekMetinOku(yazi, bitince) {
    try {
      speechSynthesis.cancel();
      if (!yazi || this.sesDurumu.susturuldu) {
        this.konusmaSonrasiMuzigiYukselt();
        return;
      }
      const konusma = new SpeechSynthesisUtterance(yazi);
      konusma.lang = "en-US";
      konusma.rate = 0.95;
      konusma.onend = () => {
        this.konusmaSonrasiMuzigiYukselt();
        if (bitince) bitince();
      };
      speechSynthesis.speak(konusma);
    } catch (hata) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }

  konusmaSonrasiMuzigiYukselt() {
    if (this.muzikKutusu && !this.sesDurumu.susturuldu) {
      this.muzikKutusu.sesiYukselt();
    }
  }

  okumayiDurdur(muzigiYukselt = true) {
    if (this.aktifSes) {
      this.aktifSes.pause();
      this.aktifSes.currentTime = 0;
      this.aktifSes = null;
    }
    try {
      speechSynthesis.cancel();
    } catch (hata) {}

    if (muzigiYukselt) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }
}
