// tek bir nota çalar
class NotaCalici{
  constructor(sesDurumu,sesBaglami){
    this.sesDurumu=sesDurumu;
    this.sesBaglami=sesBaglami;
  }
  notaCal(frekans,beklemeSuresi,sure,sesSeviyesi){
    const sesMotoru=this.sesBaglami.sesMotorunuGetir();
    if(!sesMotoru||this.sesDurumu.susturuldu){
      return;
    }
    const osilator=sesMotoru.createOscillator();
    const sesAyari=sesMotoru.createGain();
    osilator.type="triangle";
    osilator.frequency.value=frekans;
    sesAyari.gain.value=sesSeviyesi;
    sesAyari.gain.exponentialRampToValueAtTime(.001,sesMotoru.currentTime+sure);
    osilator.connect(sesAyari);
    sesAyari.connect(sesMotoru.destination);
    osilator.start(sesMotoru.currentTime+beklemeSuresi);
    osilator.stop(sesMotoru.currentTime+beklemeSuresi+sure);
  }
}
