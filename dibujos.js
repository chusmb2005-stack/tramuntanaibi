/* =====================================================================
   Café Tramuntana · dibujos compartidos por la portada y la carta
   - TR.icono(id,titulo): dibujo de cada categoría (burbujas)
   - TR.corto(titulo): nombre corto para debajo de la burbuja
   - Rellena solo los huecos [data-lampara] y [data-helecho]
   ===================================================================== */
window.TR=(function(){
  var S='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var D={
    cafes:'<path class="r" d="M10 20h23v8a9 9 0 0 1-9 9h-5a9 9 0 0 1-9-9z"/><path d="M33 22h2.5a4.5 4.5 0 0 1 0 9H33M8 41h27M17 7c0 3 3 3.5 3 7M25 7c0 3 3 3.5 3 7"/>',
    tapas:'<path class="r" d="M7 27h34c0 7-6 11-12 11H19c-6 0-12-4-12-11z"/><path d="M4 27h40M13 27c0-4 3-6 6-6s4 2 5 3c1-3 3-5 6-5 4 0 6 4 6 8M24 21 31 7"/><circle cx="31.5" cy="7.5" r="2.3"/>',
    bocadillos:'<path class="r" d="M7 22c0-7 6-11 17-11s17 4 17 11z"/><path d="M5 27c3 0 3 3 6.3 3s3.2-3 6.3-3 3.2 3 6.4 3 3.2-3 6.3-3 3.2 3 6.3 3 3.4-3 6.4-3M7 34h34c0 3-2 5-5 5H12c-3 0-5-2-5-5zM17 16l2 1M25 15l2 1M32 17l1.5 1"/>',
    cervezas:'<path class="r" d="M12 18h20v21a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z"/><path d="M32 22h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-3M18.5 25v10M25.5 25v10M12 18c-3-1-4-7 1-8 1-4 7-5 9-2 3-3 9-1 9 3 4 1 4 6 1 7"/>',
    cocteles:'<path class="r" d="M12 19h22L24 29z" stroke="none"/><path d="M8 12h30L23 28zM23 28v13M15 41h16M12 18h22M31 12l5-7"/><circle cx="37" cy="13" r="4.5"/>',
    otra:'<path class="r" d="M11 8h26v32H11z"/><path d="M17 17h14M17 24h14M17 31h8"/>'
  };
  function icono(id){return S+(D[id]||D.otra)+'</svg>'}
  function corto(t){return String(t).split(/\s*(?:&|,|\/|\sy\s)\s*/)[0]}

  /* Lámpara de mimbre: campana trenzada con su bombilla */
  function lampara(alta){
    var i,s='',borde=alta?'M42 40Q60 30 78 40C92 70 98 100 98 132Q60 142 22 132C22 100 28 70 42 40Z':'M44 42Q60 32 76 42C100 58 108 90 110 122Q60 134 10 122C12 90 20 58 44 42Z';
    var id='lp'+(alta?1:0)+Math.random().toString(36).slice(2,6);
    for(i=0;i<(alta?17:14);i++){var y=44+i*6;s+='<path d="M4 '+y+'Q60 '+(y+13)+' 116 '+y+'" stroke="'+(i%2?'#8a5a2b':'#b98546')+'" stroke-width="2.6"'+(i%3?' stroke-dasharray="7 2"':'')+'/>'}
    for(i=-7;i<=7;i++)s+='<path d="M'+(60+i*2.4)+' 34Q'+(60+i*6.5)+' 80 '+(60+i*7.6)+' 138" stroke="#7a4d23" stroke-opacity=".55" stroke-width="1.3"/>';
    return '<svg viewBox="0 0 120 150" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="'+borde+'"/></clipPath><radialGradient id="g'+id+'" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#f7bd55" stop-opacity=".75"/><stop offset="1" stop-color="#f0a030" stop-opacity="0"/></radialGradient></defs>'+
      '<path d="'+borde+'" fill="#d9ad6c"/><g clip-path="url(#'+id+')" fill="none">'+s+'<rect class="luz-in" width="120" height="150" fill="url(#g'+id+')"/></g>'+
      '<path d="'+borde+'" fill="none" stroke="#7a4d23" stroke-width="2.5"/><path d="M50 40V24q0-8 10-8t10 8v16z" fill="#2b1d14"/></svg>';
  }

  /* Helecho: frondas que salen de un mismo punto */
  function fronda(ang,L,curva,tono){
    var s='',n=Math.round(L/8),i,k;
    function P(t){return [curva*t*t,-L*t+L*.16*t*t]}
    for(i=2;i<=n;i++){
      var t=i/n,p=P(t),q=P(t-.02),a=Math.atan2(p[1]-q[1],p[0]-q[0])*180/Math.PI,l=L*.24*Math.pow(Math.sin(Math.PI*Math.pow(t,.62)),.8)+3;
      for(k=-1;k<=1;k+=2)s+='<path transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+(a+k*(66-20*t)).toFixed(1)+')" d="M0 0Q'+(l*.45).toFixed(1)+' -5 '+l.toFixed(1)+' 0Q'+(l*.45).toFixed(1)+' 3.4 0 0"/>';
    }
    return '<g transform="rotate('+ang+')"><g class="fr" style="animation-delay:-'+(Math.abs(ang*7)%50/10)+'s" fill="'+tono+'"><path d="M0 0Q0 '+(-L*.5)+' '+curva+' '+(-L*.84)+'" fill="none" stroke="'+tono+'" stroke-width="2"/>'+s+'</g></g>';
  }
  function helecho(){
    var f=[[-78,150,-34],[72,160,40],[-40,195,-26],[38,190,30],[0,205,10]],c=['#38522b','#3f5c30','#4d6b3a','#486636','#5c7d45','#557540','#6b8d50'];
    return '<svg viewBox="-200 -215 400 235" aria-hidden="true">'+f.map(function(x,i){return fronda(x[0],x[1],x[2],c[i])}).join('')+'</svg>';
  }
  function llenar(){
    document.querySelectorAll('[data-lampara]').forEach(function(e){e.innerHTML='<i class="cable"></i>'+lampara(e.dataset.lampara==='alta')});
    document.querySelectorAll('[data-helecho]').forEach(function(e){e.innerHTML=helecho()});
  }
  return {icono:icono,corto:corto,llenar:llenar};
})();
