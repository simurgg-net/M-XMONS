// Tek bir Audio oynatıcısı üzerinden sahne MP3 kayıtlarını RAM'den (0 gecikme ile) oynatır
/*class KonusmaSesi {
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
//PART 2
// Tek bir Audio oynatıcısı üzerinden tüm sahne MP3 kayıtlarını sorunsuz oynatır
// Arka planda sesleri önbelleğe alır ve bitince sol altta tik işareti gösterir
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.oynatici = new Audio();
    this.oynatici.preload = "auto";
    this.bekleyenTiklama = null;
    this.aktifIslemNo = 0;

    const kilidiAc = () => {
      if (this.oynatici.paused && !this.oynatici.src) {
        this.oynatici.play().catch(() => {});
        this.oynatici.pause();
      }
    };
    document.addEventListener("pointerdown", kilidiAc, { once: true });

    this.sesleriArkaPlandaHazirla();
  }

  async sesleriArkaPlandaHazirla() {
    if (typeof SES_HARITASI === "undefined") return;

    const benzersizYollar = [...new Set(
      Object.entries(SES_HARITASI)
        .filter(([no, yol]) => no !== "0" && yol)
        .map(([, yol]) => yol)
    )];

    let hepsiIndi = true;
    for (const yol of benzersizYollar) {
      try {
        const yanit = await fetch(yol);
        if (yanit.ok) {
          await yanit.arrayBuffer(); // Tarayıcı önbelleğine tam indir
        } else {
          hepsiIndi = false;
        }
      } catch (hata) {
        hepsiIndi = false;
      }
    }

    if (hepsiIndi) {
      this.tikIsaretiGoster();
    }
  }

  tikIsaretiGoster() {
    if (document.getElementById("ses-hazir-tik")) return;

    const tik = document.createElement("div");
    tik.id = "ses-hazir-tik";
    tik.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
    tik.style.cssText = [
      "position:fixed",
      "left:12px",
      "bottom:12px",
      "width:28px",
      "height:28px",
      "border-radius:50%",
      "background:#19b36b",
      "display:grid",
      "place-items:center",
      "box-shadow:0 3px 10px rgba(0,0,0,.3)",
      "z-index:9999",
      "pointer-events:none",
      "opacity:0",
      "transform:scale(.6)",
      "transition:opacity .25s ease,transform .25s ease"
    ].join(";");

    document.body.appendChild(tik);
    requestAnimationFrame(() => {
      tik.style.opacity = "0.9";
      tik.style.transform = "scale(1)";
    });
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
    ses.src = dosyaYolu;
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
}*/
// 8 benzersiz konuşma MP3'ünü doğrudan Audio nesnelerinde tamponlar ve 0 gecikmeyle oynatır
class KonusmaSesi {
  constructor(sesDurumu, muzikKutusu) {
    this.sesDurumu = sesDurumu;
    this.muzikKutusu = muzikKutusu;
    this.sesHavuzu = {};
    this.aktifSes = null;
    this.bekleyenTiklama = null;
    this.aktifIslemNo = 0;

    this.sesleriArkaPlandaHazirla();
  }

  async sesleriArkaPlandaHazirla() {
    if (typeof SES_HARITASI === "undefined") return;

    const benzersizYollar = [...new Set(
      Object.entries(SES_HARITASI)
        .filter(([no, yol]) => no !== "0" && yol)
        .map(([, yol]) => yol)
    )];

    for (const yol of benzersizYollar) {
      await this.tekSesiTamponla(yol);
    }

    this.tikIsaretiGoster();
  }

  tekSesiTamponla(yol) {
    return new Promise((coz) => {
      if (this.sesHavuzu[yol]) {
        coz();
        return;
      }

      const ses = new Audio(yol);
      ses.preload = "auto";
      this.sesHavuzu[yol] = ses;

      let bitti = false;
      const tamamla = () => {
        if (bitti) return;
        bitti = true;
        clearTimeout(zamanAsimi);
        ses.removeEventListener("canplaythrough", tamamla);
        ses.removeEventListener("error", tamamla);
        coz();
      };

      // Tarayıcı sesi tamamen tamponladığında devam et (en fazla 6 sn bekle)
      const zamanAsimi = setTimeout(tamamla, 6000);
      ses.addEventListener("canplaythrough", tamamla, { once: true });
      ses.addEventListener("error", tamamla, { once: true });
      ses.load();
    });
  }

  tikIsaretiGoster() {
    if (document.getElementById("ses-hazir-tik")) return;

    const tik = document.createElement("div");
    tik.id = "ses-hazir-tik";
    tik.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
    tik.style.cssText = [
      "position:fixed",
      "left:12px",
      "bottom:12px",
      "width:28px",
      "height:28px",
      "border-radius:50%",
      "background:#19b36b",
      "display:grid",
      "place-items:center",
      "box-shadow:0 3px 10px rgba(0,0,0,.3)",
      "z-index:9999",
      "pointer-events:none",
      "opacity:0",
      "transform:scale(.6)",
      "transition:opacity .25s ease,transform .25s ease"
    ].join(";");

    document.body.appendChild(tik);
    requestAnimationFrame(() => {
      tik.style.opacity = "0.9";
      tik.style.transform = "scale(1)";
    });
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

    let ses = this.sesHavuzu[dosyaYolu];
    if (!ses) {
      ses = new Audio(dosyaYolu);
      ses.preload = "auto";
      this.sesHavuzu[dosyaYolu] = ses;
    }

    this.aktifSes = ses;
    ses.currentTime = 0;

    ses.onended = () => {
      if (this.aktifIslemNo !== islemNo) return;
      this.aktifSes = null;
      this.konusmaSonrasiMuzigiYukselt();
      if (bitince) bitince();
    };

    ses.onerror = () => {
      if (this.aktifIslemNo !== islemNo) return;
      console.warn("Ses dosyası yüklenemedi:", dosyaYolu);
      this.aktifSes = null;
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
    if (this.aktifSes) {
      this.aktifSes.pause();
      this.aktifSes.currentTime = 0;
      this.aktifSes = null;
    }

    if (muzigiYukselt) {
      this.konusmaSonrasiMuzigiYukselt();
    }
  }
}
