// "bunu bil" kartlarının html'ini yapar
class KartListesi{
  static kartlariHtmlYap(kartlar){
    let kartlarHtml="";
    kartlar.forEach(kart=>{
      const baslik=kart[0];
      const aciklama=kart[1];
      kartlarHtml+=`<div class="ci">${IkonCizici.ikonuCiz(baslik)}<div><b>${baslik}</b><span>${aciklama}</span></div></div>`;
    });
    return `<div class="cards">${kartlarHtml}</div>`;
  }
}
