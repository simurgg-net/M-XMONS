// üstteki sahne: arka plan, dedektifler, canavar, profesör
class SahneYoneticisi{
  arkaPlaniCiz(){
    Dom.bul(ELEMAN.arkaPlan).innerHTML=LaboratuvarCizici.laboratuvariCiz();
  }
  herkesiYerlestir(dedektifler,canavar,profesor){
    Dom.bul(ELEMAN.canavarEtiketi).textContent="";
    Dom.bul(ELEMAN.dedektifYeri).innerHTML=dedektifler||"";
    Dom.bul(ELEMAN.canavarYeri).innerHTML=canavar||"";
    Dom.bul(ELEMAN.profesorYeri).innerHTML=profesor||"";
    Dom.bul(ELEMAN.canavarYeri).className="slot bob";
  }
  canavarEtiketiniYaz(yazi){
    Dom.bul(ELEMAN.canavarEtiketi).textContent=yazi;
  }
  canavariTitret(){
    Dom.bul(ELEMAN.canavarYeri).classList.add("shake");
  }
}
