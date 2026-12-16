// Profesörün sahne MP3 kayıtlarını önceden yükler, gecikmesiz oynatır ve bitince müziği yükseltir
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.aktifSes = null;
    this.bekleyenTiklama = null;
    this.onbellek = {};

    this.sesleriOncedenYukle();
  }

  sesleriOncedenYukle() {
    if (typeof SES_HARITASI === "undefined") return;

    Object.entries(SES_HARITASI).forEach(([sahneNo, yol]) => {
      if (sahneNo === "0" || !yol) return; // 0.mp3 arka plan müziği, onu atla
      const ses = new Audio(yol);
      ses.preload = "auto";
      ses.load();
      this.onbellek[yol] = ses;
    });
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
      let ses = this.onbellek[dosyaYolu];
      if (!ses) {
        ses = new Audio(dosyaYolu);
        ses.preload = "auto";
        this.onbellek[dosyaYolu] = ses;
      }

      ses.currentTime = 0;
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
