// oyun nerede kaldı: hangi aşama, hangi canavar, kaç hata
class OyunDurumu{
  constructor(){
    this.bastanBasla();
  }
  bastanBasla(){
    this.asamaSirasi=0;
    this.canavarSirasi=0;
    this.hataSayisi=0;
  }
  kacNoktaDolu(){
    return this.asamaSirasi*3+this.canavarSirasi;
  }
}
