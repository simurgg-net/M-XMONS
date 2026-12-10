// doğru ve yanlış cevap sesleri
class EfektSesleri{
  constructor(notaCalici){
    this.notaCalici=notaCalici;
  }
  dogruCevapSesiCal(){
    [523,659,784].forEach((frekans,sira)=>{
      this.notaCalici.notaCal(frekans,sira*.1,.25,.09);
    });
  }
  yanlisCevapSesiCal(){
    [220,170].forEach((frekans,sira)=>{
      this.notaCalici.notaCal(frekans,sira*.14,.3,.09);
    });
  }
}
