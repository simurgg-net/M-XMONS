// Profesörün sahne MP3 kayıtlarını oynatır ve konuşma bitince intro müziğini tekrar yüksek sese alır
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.aktifSes = null;
    this.bekleyenTiklama = null;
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
        if (this.aktifSes !== ses) return;
        this.aktifSes = null;
        this.konusmaSonrasiMuzigiYukselt();
        if (bitince) bitince();
      };

      ses.onerror = () => {
        if (this.aktifSes !== ses) return;
        console.warn("Ses dosyası yüklenemedi:", dosyaYolu);
        this.aktifSes = null;
        this.konusmaSonrasiMuzigiYukselt();
        if (bitince) bitince();
      };

      const oynatmaSozu = ses.play();
      if (oynatmaSozu !== undefined) {
        oynatmaSozu.catch((hata) => {
          if (this.aktifSes !== ses) return;

          // Tarayıcı ilk tıklamadan önce otomatik oynatmayı engellediyse, ilk tıklamada MP3'ü başlat
          if (hata.name === "NotAllowedError") {
            const ilkTiklamadaCal = () => {
              this.bekleyenTiklama = null;
              if (this.aktifSes === ses && !this.sesDurumu.susturuldu) {
                ses.play().catch(() => {});
              }
            };
            this.bekleyenTiklama = ilkTiklamadaCal;
            document.addEventListener("pointerdown", ilkTiklamadaCal, { once: true });
            return;
          }

          // Sahne geçişinde kesildiyse (AbortError) sessizce geç
          if (hata.name === "AbortError") return;

          this.konusmaSonrasiMuzigiYukselt();
        });
      }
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
    if (this.bekleyenTiklama) {
      document.removeEventListener("pointerdown", this.bekleyenTiklama);
      this.bekleyenTiklama = null;
    }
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
