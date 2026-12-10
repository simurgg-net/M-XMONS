// üstteki 9 noktalı ilerleme çubuğu
class IlerlemeNoktalari{
  constructor(){
    this.kutu=Dom.bul(ELEMAN.ilerlemeNoktalari);
  }
  noktalariBoya(oyunDurumu){
    const doluSayisi=oyunDurumu.kacNoktaDolu();
    let noktalarHtml="";
    for(let sira=0;sira<9;sira++){
      let sinif="";
      if(sira<doluSayisi){
        sinif="on";
      }else if(sira==doluSayisi){
        sinif="cur";
      }
      noktalarHtml+=`<i class="${sinif}"></i>`;
    }
    this.kutu.innerHTML=noktalarHtml;
    this.kutu.style.opacity=1;
  }
  noktalariGizle(){
    this.kutu.style.opacity=0;
  }
}
