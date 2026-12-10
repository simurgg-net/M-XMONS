// yazıyı harf harf yazdırır (daktilo gibi)
class YaziMakinesi{
  harfHarfYaz(eleman,yazi){
    let kacHarfYazildi=0;
    clearInterval(this.zamanlayici);
    eleman.textContent="";
    this.zamanlayici=setInterval(()=>{
      kacHarfYazildi++;
      eleman.textContent=yazi.slice(0,kacHarfYazildi);
      if(kacHarfYazildi>=yazi.length){
        clearInterval(this.zamanlayici);
      }
    },16);
  }
  yazmayiDurdur(){
    clearInterval(this.zamanlayici);
  }
}
