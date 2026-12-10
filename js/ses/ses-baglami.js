// tarayıcının ses motorunu açar ve uyandırır
class SesBaglami {
  constructor(sesDurumu) {
    this.sesDurumu = sesDurumu;
  }

  // ses motoru yoksa yapar, varsa aynısını verir
  sesMotorunuGetir() {
    try {
      if (!this.sesDurumu.sesMotoru) {
        this.sesDurumu.sesMotoru = new (window.AudioContext || window.webkitAudioContext)();
      }
    } catch (hata) {}
    return this.sesDurumu.sesMotoru;
  }

  // tarayıcılar kullanıcı dokunmadan sesi kapalı tutar, dokununca uyandırıyoruz
  sesMotorunuUyandir() {
    const sesMotoru = this.sesMotorunuGetir();
    if (sesMotoru && sesMotoru.state === "suspended") {
      sesMotoru.resume();
    }
  }
}
