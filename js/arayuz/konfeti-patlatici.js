// sahneye 30 tane renkli konfeti parçası yağdırır
class KonfetiPatlatici{
  konfetiPatlat(){
    const renkler=["#ff4d8d","#ffb703","#34d399","#38bdf8","#8b5cf6"];
    for(let sira=0;sira<30;sira++){
      const parca=document.createElement("i");
      parca.className="cf";
      parca.style.cssText=`left:${35+Math.random()*30}%;background:${renkler[sira%5]};--x:${(Math.random()-.5)*320}px;animation-delay:${Math.random()*.2}s`;
      Dom.bul(ELEMAN.sahne).appendChild(parca);
      setTimeout(()=>parca.remove(),1700);
    }
  }
}
