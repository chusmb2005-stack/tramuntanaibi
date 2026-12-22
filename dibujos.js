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

  /* Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011).
     er: palabras con las que se reconocen en la columna «Alergenos» de la hoja */
  var AL=[
    ['gluten','Gluten',/glut|trigo|cereal/,'M12 21V8M12 8c-2-2-2-4 0-6 2 2 2 4 0 6zM12 13c-3 0-4-2-4-4 3 0 4 2 4 4zM12 13c3 0 4-2 4-4-3 0-4 2-4 4zM12 18c-3 0-4-2-4-4 3 0 4 2 4 4zM12 18c3 0 4-2 4-4-3 0-4 2-4 4z'],
    ['crustaceos','Crustáceos',/crust|gamba|marisco/,'M18 5c-7-2-12 2-12 7s4 7 8 6M6 12h6M7 8l5 2M8 16l4-2M14 18l4 3M14 18l5-1M18 5l3-2M18 5l3 2'],
    ['huevos','Huevos',/huevo/,'M12 3c4 0 7 6 7 10a7 7 0 0 1-14 0c0-4 3-10 7-10zM9 13a3 3 0 0 0 3 3'],
    ['pescado','Pescado',/pescad|\bpez/,'M3 12c4-6 10-6 14 0-4 6-10 6-14 0zM17 12l4-4v8zM7.5 11v.01'],
    ['cacahuetes','Cacahuetes',/cacahuet|mani\b/,'M9 3c4 0 5 3 4 5s0 3 2 4c4 3 2 9-3 9-4 0-6-4-4-7 1-2 1-3-1-5-2-3 0-6 2-6zM10 7v.01M12 16v.01M14 18v.01'],
    ['soja','Soja',/soja/,'M4 18C4 10 10 4 20 4c0 8-6 14-16 14zM9 15v.01M12 12v.01M15 9v.01'],
    ['lacteos','Lácteos',/lact|leche|queso/,'M9 3h6M10 3v4l-3 4v10h10V11l-3-4V3M7 14h10'],
    ['frutos-secos','Frutos secos',/frutos? (de cascara|seco)|nuez|nueces|almendra/,'M5 10h14c0 6-3 9-7 11-4-2-7-5-7-11zM4 10c0-4 4-5 8-5s8 1 8 5M12 5V2'],
    ['apio','Apio',/apio/,'M10 21V10M14 21V10M10 21h4M10 10C6 10 5 7 6 4c3 0 5 2 4 6zM14 10c4 0 5-3 4-6-3 0-5 2-4 6zM12 10V3'],
    ['mostaza','Mostaza',/mostaza/,'M8 9h8l1 12H7zM10 9l2-6 2 6M9.5 14h5'],
    ['sesamo','Sésamo',/sesamo/,'M8 4c2 2 2 4 0 6-2-2-2-4 0-6zM16 6c2 2 2 4 0 6-2-2-2-4 0-6zM11 14c2 2 2 4 0 6-2-2-2-4 0-6z'],
    ['sulfitos','Sulfitos',/sulfit|azufre/,'M7 3h10c1 6-1 10-5 10S6 9 7 3zM12 13v8M8 21h8M7 7h10'],
    ['altramuces','Altramuces',/altramu/,'M8 8a4 4 0 1 0 .01 0zM16 6a3 3 0 1 0 .01 0zM15 14a3.5 3.5 0 1 0 .01 0z'],
    ['moluscos','Moluscos',/molusc|calamar|mejillon/,'M12 20C5 18 3 12 4 8c4-5 12-5 16 0 1 4-1 10-8 12zM12 20V5M12 20L7 6M12 20l5-14']
  ].map(function(a){return {id:a[0],nombre:a[1],er:a[2],svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+a[3]+'"/></svg>'}});
  /* «Gluten, Huevos» -> {ids:['gluten','huevos'],otros:[]}; vacío -> null (sin datos); «Ninguno» -> lista vacía */
  function leerAlergenos(t){
    t=String(t||'').trim();if(!t)return null;
    var r={ids:[],otros:[]};
    t.split(/[,;\/+]|\sy\s/).forEach(function(x){
      x=x.trim();var n=x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      if(!n||/^(ninguno|sin alergenos|no)$/.test(n))return;
      var a=AL.filter(function(k){return k.er.test(n)})[0];
      if(!a)r.otros.push(x);else if(r.ids.indexOf(a.id)<0)r.ids.push(a.id);
    });
    return r;
  }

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
  return {alergenos:AL,leerAlergenos:leerAlergenos,icono:icono,corto:corto,llenar:llenar};
})();
