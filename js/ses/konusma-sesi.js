// Tek bir Audio oynatıcısı üzerinden sahne MP3 kayıtlarını RAM'den (0 gecikme ile) oynatır
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.oynatici = new Audio();
    this.oynatici.preload = "auto";
    this.bekleyenTiklama = null;
    this.aktifIslemNo = 0;
    this.ramOnbellek = {};

    const kilidiAc = () => {
      if (this.oynatici.paused && !this.oynatici.src) {
        this.oynatici.play().catch(() => {});
        this.oynatici.pause();
      }
    };
    document.addEventListener("pointerdown", kilidiAc, { once: true });

    this.sesleriSiraylaIndir();
  }

  // 8 benzersiz konuşma MP3'ünü bağlantıyı kilitlemeden sırayla arka planda RAM'e alır
  async sesleriSiraylaIndir() {
    if (typeof SES_HARITASI === "undefined") return;

    const benzersizYollar = [...new Set(
      Object.entries(SES_HARITASI)
        .filter(([no, yol]) => no !== "0" && yol)
        .map(([, yol]) => yol)
    )];

    for (const yol of benzersizYollar) {
      if (this.ramOnbellek[yol]) continue;
      try {
        const yanit = await fetch(yol);
        if (!yanit.ok) continue;
        const blob = await yanit.blob();
        this.ramOnbellek[yol] = URL.createObjectURL(blob);
      } catch (hata) {
        // Ağ hatasında sessizce geç, normal yoldan çalar
      }
    }
  }

  sesDosyasiCal(dosyaYolu, yedekYazi, bitince) {
    this.okumayiDurdur(false);
    const islemNo = ++this.aktifIslemNo;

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

    const ses = this.oynatici;
    ses.src = this.ramOnbellek[dosyaYolu] || dosyaYolu;
    ses.currentTime = 0;

    ses.onended = () => {
      if (this.aktifIslemNo !== islemNo) return;
      this.konusmaSonrasiMuzigiYukselt();
      if (bitince) bitince();
    };

    ses.onerror = () => {
      if (this.aktifIslemNo !== islemNo) return;
      console.warn("Ses dosyası yüklenemedi:", dosyaYolu);
      this.konusmaSonrasiMuzigiYukselt();
      if (bitince) bitince();
    };

    const oynatmaSozu = ses.play();
    if (oynatmaSozu !== undefined) {
      oynatmaSozu.catch((hata) => {
        if (this.aktifIslemNo !== islemNo) return;

        if (hata.name === "NotAllowedError") {
          const ilkTiklamadaCal = () => {
            this.bekleyenTiklama = null;
            if (this.aktifIslemNo === islemNo && !this.sesDurumu.susturuldu) {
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
  }

  konusmaSonrasiMuzigiYukselt() {
    if (this.muzikKutusu && !this.sesDurumu.susturuldu) {
      this.muzikKutusu.sesiYukselt();
    }
  }

  okumayiDurdur(muzigiYukselt = true) {
    this.aktifIslemNo++;
    if (this.bekleyenTiklama) {
      document.removeEventListener("pointerdown", this.bekleyenTiklama);
      this.bekleyenTiklama = null;
    }
    this.oynatici.pause();
    this.oynatici.currentTime = 0;

    if (muzigiYukselt) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }
}
