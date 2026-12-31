/* Original illustrations. Coordinates shared by the knife, food and flying slices. */
(() => {
  'use strict';
  const ink = '#513329';
  const palette = {
    // skin, flesh, centre, silhouette
    cucumber:   ['#398558','#cced91','#88be57','long'],
    egg:        ['#fff6dc','#fffdf2','#ffb526','oval'],
    carrot:     ['#f77822','#ffab36','#ee631e','taper'],
    potato:     ['#c4874a','#ffdf8a','#dfac5e','oval'],
    onion:      ['#b64879','#fff0e8','#da80ae','round'],
    tomato:     ['#ed4932','#ff7350','#d93425','round'],
    pepper:     ['#d33825','#ff7252','#ffbf6a','bell'],
    lettuce:    ['#6ebc48','#d0ed76','#83bd45','leaf'],
    cabbage:    ['#95c860','#e4f397','#9bc351','round'],
    beet:       ['#942249','#e24e70','#a72049','round'],
    radish:     ['#ee3653','#fff6e2','#f8c5bd','round'],
    avocado:    ['#457345','#c8eb69','#ae592d','oval'],
    lemon:      ['#ffbe22','#fff0a4','#ffcb2e','oval'],
    apple:      ['#dc4530','#fff3c0','#905233','round'],
    celery:     ['#87bd51','#d7ec87','#93c854','long'],
    chicken:    ['#d78743','#ffe1b3','#e6ae79','block'],
    cheese:     ['#ffb631','#ffe77c','#eb9729','block'],
    parsley:    ['#388644','#90cd58','#448f45','leaf'],
    mango:      ['#f4982a','#ffcf38','#ffad25','oval'],
    pineapple:  ['#cf8438','#ffe465','#ffba2e','long'],
    watermelon: ['#409759','#ff6056','#642d24','long'],
    bread:      ['#ad5d27','#ffdca1','#db9954','block']
  };
  const path = (d, fill='none', stroke=ink, width=3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const oval = (x,y,w,h,fill,stroke='none',width=3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const group = (transform, children, opacity=1) =>
    `<g transform="${transform}" opacity="${opacity}">${children}</g>`;
  const repeat = (size, f) => Array.from({length:size}, (_,i) => f(i)).join('');
  const gloss = d => group('', path(d,'none','#fffce9',5),.67);

  const board = `
    <defs>
      <pattern id="gingham" width="30" height="30" patternUnits="userSpaceOnUse">
        <rect width="30" height="30" fill="#fff9de"/>
        <path d="M0 0H15V30H0Z M0 0H30V15H0Z" fill="#ec6e54" opacity=".52"/>
      </pattern>
    </defs>
    ${oval(251,241,222,31,'#63391219')}
    ${group('rotate(10 368 195)',path('M287 118H432Q442 118 442 128V257Q442 267 432 267H287Z','url(#gingham)',ink,3))}
    ${path('M30 216L46 160Q50 138 77 138H423Q449 138 454 160L470 216V233Q470 258 440 258H60Q30 258 30 233Z','#d58d42',ink,4)}
    ${path('M49 233V249M66 239V255M390 236V256M421 238V255M451 230V252','none','#b66c36',3)}
    ${path('M54 143Q59 127 85 127H415Q441 127 446 143L469 211Q476 237 440 237H60Q24 237 31 211Z','#ffcb76',ink,4)}
    ${path('M41 210L62 149Q65 136 89 136H411Q432 136 438 149L460 211','none','#ffdf99',5)}
    ${path('M87 154H160M66 190H99M382 156H424M410 219H432M116 222H195M71 222H99M350 143H365M195 144H212M58 201H79M338 227H370','none','#ebaa56',3)}
    ${oval(408,183,24,10,'#a85e32',ink)}
    ${oval(408,186,19,5,'#ffefd2')}
    <ellipse transform="rotate(10 247 206)" data-art="shadow" cy="205" ry="8" fill="#ac592c44"/>
  `;
  // The straight edge meets the board at (247,206). Lift along the vertical axis.
  const knife = `
    ${path('M211 185Q195 197 181 200L107 240Q93 248 101 260Q108 271 120 262L183 219Q194 211 214 206Z','#834332',ink,4)}
    ${path('M110 248L174 211','none','#cb7b50',4)}
    ${[119,150,180].map((x,i)=>oval(x,248-i*19,3.8,4.2,'#ffde88',ink,2)).join('')}
    ${path('M194 194L215 182L222 198L201 210Z','#c6dce4',ink)}
    ${path('M210 184Q266 147 316 139Q321 139 320 144Q315 157 286 177L222 224Q216 228 215 221L214 204Z','#c6dce4',ink,3.8)}
    ${path('M224 180L244 169L257 192L237 207Z M251 166L260 162L272 181L263 188Z M278 153L291 149L295 157L285 164Z','#f3ffff','none')}
    ${path('M215 215L281 169Q308 151 320 141Q322 154 286 177L222 224Q216 228 215 221Z','#fffdf1',ink,2.4)}
  `;
  const sprig = `
    ${path('M0 0Q-25 2 -29 -22Q-7 -26 0 0Z','#75b544')}
    ${path('M0 0Q-6 -26 17 -31Q27 -10 0 0Z','#a3d759')}
    ${path('M-16 -13L0 0L10 -19','none','#467e40',2)}
  `;
  function centre(id, fill, accent) {
    switch (id) {
      case 'cucumber':
        return repeat(3,i=>group('rotate('+i*120+')', oval(0,-14,8,13,'#ecfac2') +
          oval(-3,-16,1.9,5,accent) + oval(3,-11,1.8,4,accent)));
      case 'tomato':
        return repeat(4,i=>group('rotate('+i*90+')',path('M-14 -18Q0 -32 14 -18L0 -6Z',accent,'none') +
          oval(0,-16,2,4,'#ffe381') + oval(-7,-18,2,3,'#ffe381')));
      case 'lemon':
        return repeat(8,i=>group('rotate('+i*45+')',path('M0 -3L-9 -24Q0 -28 9 -24Z',accent,'none')));
      case 'beet': case 'onion': case 'cabbage':
        return [5,13,21,28].map(r=>oval(0,0,r,r,'none',accent,2)).join('');
      case 'watermelon': case 'apple':
        return repeat(id==='apple'?2:6,i=>group('rotate('+i*60+')',oval(-6,-9,2.8,5,accent)));
      case 'egg': case 'avocado':
        return oval(0,2,18,18,accent,ink,2) + gloss('M-11 -3Q-9 -8 -4 -9');
      case 'pepper':
        return oval(0,0,20,20,'#ffdc90',accent) + oval(0,0,15,15,'#ee9136');
      case 'lettuce': case 'parsley': case 'celery':
        return path('M0 29V-24M0 2L17 -13M0 17L-18 1M0 -10L-12 -20','none',accent);
      case 'cheese': return fill==='#fffdf2' ? gloss('M-19 -9Q-14 -20 -6 -20') : oval(7,-7,7,7,accent);
      case 'chicken': case 'bread': case 'potato':
        return oval(-10,8,5,5,accent) + oval(8,-13,7,7,accent) + oval(14,17,3,3,accent);
      default: return oval(0,0,14,14,accent);
    }
  }

  function cutPiece(id, cut, face, skin, fill, accent) {
    switch (cut) {
      case 'round': return face;
      case 'half':
        return path('M-34 -12H34A34 34 0 0 1 -34 -12Z',skin) +
          path('M-29 -12H29A29 29 0 0 1 -29 -12Z',fill,'none') +
          repeat(3,i=>oval(-14+14*i,2-i%2*4,2,5,accent));
      case 'wedge':
        return path('M-36 9Q-14 -32 32 -14L38 -6Q9 30 -32 18Z',skin) +
          path('M-36 9Q-14 -32 32 -14Q8 20 -36 9Z',fill) +
          (id==='egg' ? oval(-3,-3,15,9,accent,ink,2) :
            path('M-24 5L4 -12L-7 6M-5 5L13 -12L11 1','none','#fff1ac',3));
      case 'crescent':
        return path('M-34 -12Q-2 23 34 -12C18 27 -21 27 -34 -12Z',fill) +
          path('M-30 -6Q0 29 30 -6','none',accent,3);
      case 'strip': case 'baton':
        return path('M-37 0L27 -14L37 -9V0L-26 15L-37 10Z',skin) +
          path('M-37 0L27 -14L37 -9L-26 6Z',fill,ink,2) +
          path('M-26 6V14');
      case 'shred':
        return repeat(3,i=>group('translate(0 '+(i*9-9)+') rotate('+(i*9-12)+')',
          path('M-35 2Q-22 -8 -6 -3T32 -4L37 1Q15 9 -5 3T-35 7Z',i===1?skin:fill,ink,2)));
      case 'shaving':
        return path('M-31 -8L21 -19Q15 -7 33 7L-18 20Q-34 7 -31 -8Z',fill) +
          path('M-29 -6L-19 -13L-23 4Z',skin,ink,2);
      case 'leaf':
        return path('M-26 19Q-39 6 -29 1Q-41 -17 -19 -15Q-15 -32 1 -21Q18 -33 20 -14Q38 -10 28 4Q38 20 9 18L-9 25Z',skin) +
          path('M-22 18L15 -12M-7 5L-14 -11M0 0L19 4','none',fill,4);
      case 'pita':
        return path('M-31 16L9 -28L33 13L26 21Z',skin) +
          path('M-28 12L9 -28L30 10Z',fill,ink,2) + oval(7,-4,4,3,accent);
      case 'mince': case 'crumble': case 'grated':
        return repeat(7,i=>group('translate('+((i*23)%45-22)+' '+((i*17)%39-18)+') rotate('+i*67+')',
          path('M-8 -5L3 -9L10 2L5 9L-9 5Z',i%2?skin:fill,ink,1.7)));
      case 'dice': case 'fine': case 'chunk': {
        const color = id==='egg' ? '#fff6dc' : ['avocado','watermelon','potato','mango'].includes(id) ? fill : skin;
        const cube = path('M-24 -13L5 -25L25 -13V13L-4 26L-24 13Z',color) +
          path('M-24 -13L5 -25L25 -13L-4 0Z',fill,ink,2) +
          path('M-4 0V26M-4 0L-24 -13','none',ink,2) +
          path('M-4 0L25 -13V13L-4 26Z','#6d302124','none') +
          (id==='egg' ? oval(1,-12,11,6,accent) : gloss('M-15 -13L2 -20'));
        if (cut==='fine') return group('translate(-11 -10) scale(.53)',cube) + group('translate(13 7) scale(.54)',cube);
        return cut==='chunk' ? group('scale(1.24 1)',cube) : cube;
      }
      default: throw Error('Unknown cut: '+cut);
    }
  }

  function food(id,cut) {
    const [skin,fill,accent,shape] = id==='cheese' && cut!=='shaving' ?
      ['#f0e2bf','#fffdf2','#ebddc1',cut==='round'?'round':'block'] : palette[id];
    const leafy = shape==='leaf';
    const block = shape==='block';
    const contour = block?'M-28 -27Q-29 -34 -20 -34H20Q28 -34 28 -27V26Q28 34 20 34H-20Q-28 34 -28 26Z':
      leafy || shape==='bell'?'M0 -28C22 -44 43 -18 29 1C41 26 19 42 0 29C-19 42 -41 26 -29 1C-43 -18 -22 -44 0 -28Z':'';
    let face = (contour?path(contour,fill,ink,3):oval(0,0,34,34,skin,ink) + oval(0,0,29,29,fill)) + centre(id,fill,accent);
    const piece = cutPiece(id,cut,face,skin,fill,accent);
    if (['dice','chunk','fine','baton','strip'].includes(cut)) {
      const grid = cut==='baton' || cut==='strip' ? '' : 'M-29 -10H29M-29 10H29';
      face += group('',path('M-10 -29V29M10 -29V29'+grid,'none',ink,2),.55);
    }
    const shapes = {
      long:'M0 -34L-106 -31C-150 -30 -150 30 -106 31L0 34Z',
      taper:'M0 -34L-123 -9Q-148 0 -123 9L0 34Z',
      block:'M0 -34H-90Q-103 -34 -103 -18V20Q-103 34 -90 34H0Z',
      bell:'M0 -28C-25 -45 -97 -48 -95 -21Q-117 -9 -95 12C-107 43 -53 44 0 29Z',
      leaf:'M0 -28Q-20 -57 -48 -38Q-83 -53 -89 -29Q-125 -31 -111 1Q-124 27 -92 24Q-81 48 -54 34Q-26 56 0 29Z'
    };
    const cap = block ? 'Q16 34 16 21V-21Q16 -34 0 -34Z' :
      leafy || shape==='bell' ? 'C34 38 39 -44 0 -28Z' : 'C39 33 39 -33 0 -34Z';
    const radius = shape==='round' ? 51 : shape==='oval' ? 60 : 0;
    const height = shape==='round' ? 42 : 34;
    let body = radius ? oval(30-radius,0,radius,height,skin,ink,3.8) :
      path(shapes[shape].slice(0,-1) + cap,skin,ink,3.8);
    if(shape==='long') {
      body += path('M-117 10Q-91 19 -29 16M-101 23L-38 26','none',accent,4);
      if(id==='pineapple') body += group('translate(-130 0) rotate(-87) scale(1.25)',sprig);
    }
    if(shape==='taper') body += path('M-91 -12L-89 -4M-62 17L-60 8M-49 -20L-47 -10','none','#c1461a');
    if(shape==='round' || shape==='bell') body += '<g data-art="stem">' + group('translate(-27 -37) rotate(-8) scale(.86)',sprig) + '</g>';
    if(leafy) body += path('M-95 -15Q-75 -1 -26 1M-76 21L-48 1L-65 -23','none',fill,4);
    if(id==='cheese') body += oval(-62,6,9,9,accent) + oval(-86,-14,6,6,accent);
    body += gloss(shape==='long'?'M-120 -16Q-114 -22 -100 -22L-61 -23':shape==='taper'?'M-95 -6L-56 -14':shape==='round'?'M-54 -12Q-49 -24 -34 -27':'M-61 -12Q-56 -21 -42 -22');
    const length = radius ? 2*radius-30 : {long:139,taper:136,block:103,bell:104,leaf:114}[shape];
    return {body, piece, cut, face, shape, length, radius, height};
  }

  let scene, slug, item, count, total;
  const select = name => scene.querySelector('[data-art="'+name+'"]');
  function mount(container) {
    container.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
      viewBox="0 -52 500 330" style="display:block;width:100%;height:100%" stroke-linejoin="round" stroke-linecap="round">
      ${board}
      <clipPath id="cut"><rect x="0" y="80" width="247" height="160"/></clipPath>
      <path data-art="edgeShadow" d="M216 229L321 151" stroke="#8b462a" stroke-width="8" opacity="0"/>
      <g transform="rotate(10 247 172)" clip-path="url(#cut)"><g data-art="food"></g></g>
      <g data-art="face"></g>
      <g data-art="knife" style="transform:translateY(-155px)">${knife}</g>
      <g data-art="leaving"></g>
      <g data-art="pieces"></g>
      ${path('M52 40Q52 56 66 57Q52 59 52 74Q50 59 38 57Q50 56 52 40Z M427 88Q427 101 438 102Q427 103 427 116Q425 103 415 102Q425 101 427 88Z','#ffcb3c',ink,2.5)}
      ${oval(88,36,4,4,'#ffb637',ink,2)}
    </svg>`;
    scene = container.firstElementChild;
  }
  function sizeAt(n) {
    const fraction = Math.max(0,n-1) / total;
    if (item.shape === 'taper') return 1 - .85 * fraction;
    if (item.radius) {
      const x = (30 - item.radius + item.length*fraction) / item.radius;
      return item.height / 34 * Math.sqrt(1 - x*x);
    }
    return 1;
  }
  function position(n, animate) {
    const body = select('food'), face = select('face');
    const scale = sizeAt(n);
    const shift = n ? item.length * (n-1) / total : -33;
    select('stem')?.setAttribute('opacity', shift > 12 ? 0 : 1);
    const shadow = select('shadow');
    const width = n === total ? 0 : (item.length-shift)/2;
    shadow.setAttribute('cx',247-width);
    shadow.setAttribute('rx',width);
    const y = 206 - (item.radius && shift < item.radius-30 ? item.height : 34*scale);
    body.setAttribute('transform', 'translate('+(247+shift)+' '+y+')');
    body.setAttribute('opacity', n === total ? 0 : 1);
    face.setAttribute('transform', 'translate(247 '+y+') scale('+(.52*scale)+' '+scale+')');
    face.setAttribute('opacity', n && n < total ? 1 : 0);
    for (const node of [body,face]) {
      for (const a of node.getAnimations()) a.cancel();
    }
    if (animate && n < total) {
      const feed = n === 1 ? 33 : item.length / total;
      body.animate([{transform:'translate('+(247+shift-feed)+'px,'+y+'px)'},{transform:'translate('+(247+shift)+'px,'+y+'px)'}],65);
      face.animate([{opacity:0},{opacity:0,offset:.7},{opacity:1}],85);
    }
  }
  function addPiece(n, animate) {
    const pile = select('pieces');
    const piece = document.createElementNS(scene.namespaceURI,'g');
    const round = item.cut==='round';
    const scale = round ? sizeAt(n) : item.cut==='fine' || item.cut==='mince' ? .48 : .62;
    const x = round ? 355 - (n-1)*60/Math.max(1,total-1) : 289 + (n*47)%80;
    const y = round ? 207 - 23*scale + (n%2)*4 : 207 - (n*19)%47;
    const angle = round ? 55-(n%4)*8 : (n*37)%57-28;
    piece.dataset.cut = item.cut;
    piece.innerHTML = group('rotate('+(-angle)+')',oval(0,round?27:18,24,5,'#ac592c44')) +
      group(round?'scale(.68 1)':'scale(1 .9)',item.piece);
    const pose = (x,y,angle) => 'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+scale+')';
    piece.style.transform = pose(x,y,angle);
    pile.append(piece);
    if (!animate) return;
    const startY = 206 - 34*sizeAt(n);
    piece.animate([
      {transform:pose(247,startY,0), opacity:0},
      {transform:pose(247,startY,0), opacity:0, offset:.21},
      {transform:pose(249,startY,0), opacity:1, offset:.22},
      {transform:pose((x+247)/2,startY-23,angle*.8), offset:.47},
      {transform:pose(x-6,y,angle-6), offset:.78},
      {transform:pose(x-2,y-5,angle+3), offset:.88},
      {transform:piece.style.transform}
    ],360);
  }
  function chop() {
    const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate) {
      const blade = select('knife'), shadow = select('edgeShadow');
      const start = getComputedStyle(blade).transform;
      for (const element of [blade,shadow]) {
        for (const animation of element.getAnimations()) animation.cancel();
      }
      blade.animate([
        {transform:start,easing:'ease-in'},
        {transform:'translateY(0)',offset:.3},
        {transform:'translateY(0)',offset:.4,easing:'ease-out'},
        {transform:'translateY(-155px)'}
      ],260);
      shadow.animate([{opacity:0},{opacity:.4,offset:.3},{opacity:0}],260);
    }
    position(++count,animate);
    addPiece(count,animate);
  }
  function show(id, cut, n, cuts, animate) {
    if (animate && n && id === slug && n === count+1) {
      chop();
      return;
    }
    const transition = animate && !n && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (transition) chop();
    slug = id;
    item = food(id,cut);
    count = n;
    total = cuts;
    select('food').innerHTML = item.body;
    select('face').innerHTML = item.face;
    position(n,false);
    const pile = select('pieces');
    if (transition) {
      const leaving = select('leaving');
      for (const a of leaving.getAnimations()) a.cancel();
      leaving.replaceChildren(...pile.children);
      leaving.animate([{opacity:1},{opacity:0}],{delay:320,duration:160}).onfinish = () => leaving.replaceChildren();
      select('food').animate([{opacity:0},{opacity:1}],{delay:130,duration:150,fill:'backwards'});
    } else {
      pile.replaceChildren();
      select('leaving').replaceChildren();
    }
    for (let i=1;i<=n;i++) addPiece(i,false);
  }
  function plate(recipe) {
    const pieces = recipe.ingredients.map(([id,,cut])=>food(id,cut).piece);
    const place = (art,x,y,angle,size) =>
      group('translate('+x+' '+y+') rotate('+angle+') scale('+size+' '+size*.85+')',art);
    let salad = '';
    if (recipe.name==='Caprese') {
      salad = repeat(14,i => {
        const a = i*Math.PI/7;
        return place(pieces[i%2],160+83*Math.cos(a),138+62*Math.sin(a),0,1.04);
      });
    } else if (recipe.name==='Cobb') {
      salad = pieces.map((piece,col)=>{
        const rows = [3,5,6,6,5,3][col];
        return repeat(rows,i=>place(piece,68+col*37,138+(i-(rows-1)/2)*28,15-i*7,.72));
      }).join('');
    } else {
      const dakos = recipe.name==='Dakos';
      if (dakos) {
        salad = oval(160,145,112,89,'#a75b2a',ink,4) + oval(160,134,112,86,'#eda951',ink);
        salad += oval(160,134,100,77,'#df5034','#b43924',2);
      }
      if (recipe.name==='Piyaz' || recipe.name==='Olivier' || recipe.name==='Tabbouleh') {
        const base = recipe.name==='Piyaz' ? oval(0,0,15,10,'#fff4d9',ink,2) :
          recipe.name==='Olivier' ? oval(0,0,10,10,'#81b64f',ink,2) : pieces[0];
        salad += repeat(55,i=>place(base,160+14*Math.sqrt(i)*Math.cos(i*2.4),
          138+11*Math.sqrt(i)*Math.sin(i*2.4),i*31,1));
      }
      const lemon = recipe.ingredients.findIndex(([id])=>id==='lemon');
      const mixed = recipe.ingredients.map((_,i)=>i).filter(i=>i!==lemon && !(dakos && i===0));
      const fine = recipe.ingredients.some(([,,cut])=>cut==='fine');
      const rings = fine ? [[93,21],[70,16],[46,12],[23,7],[0,1]] : [[91,15],[61,11],[32,6],[0,1]];
      for (const [radius,amount] of rings) {
        salad += repeat(amount,i => {
          const angle = 2*Math.PI*i/amount + radius;
          const x = 160 + radius*Math.cos(angle);
          const y = 138 + radius*.78*Math.sin(angle);
          const k = mixed[(i+radius)%mixed.length];
          const cut = recipe.ingredients[k][2];
          const turn = ['dice','fine','chunk'].includes(cut) ? i*43%60-30 : i*137+radius;
          const size = cut==='mince' || cut==='crumble' ? .61 : .8;
          return place(pieces[k],x,y,turn,size);
        });
      }
      if (lemon>=0) salad += place(pieces[lemon],235,82,42,.92);
      if (recipe.name==='Tomato and Onion' || recipe.name==='Shopska') {
        const topping = recipe.name==='Shopska' ? pieces[4] : pieces[0];
        salad += repeat(10,i=>place(topping,160+27*Math.sqrt(i)*Math.cos(2.4*i),
          138+21*Math.sqrt(i)*Math.sin(2.4*i),i*79,.72));
      }
      if (['Olivier','Village Salad','Niçoise','Waldorf','Vinegret'].includes(recipe.name)) {
        const peas = recipe.name==='Olivier' || recipe.name==='Vinegret';
        const walnut = recipe.name==='Waldorf';
        const garnish = peas ? oval(0,0,8,8,'#85bf4e',ink,2)+oval(-2,-3,2,2,'#e1f1a4') :
          walnut ? path('M-13 0Q-16 -10 -6 -8Q0 -17 6 -8Q16 -9 12 3L6 10L0 6L-7 11Z','#ce8b40') :
          oval(0,0,11,15,'#443347',ink)+oval(-4,-6,3,5,'#ae9298');
        salad += repeat(peas?15:6,i=>place(garnish,160+(44+i*7%54)*Math.cos(i*2.4),
          138+(37+i*7%35)*Math.sin(i*2.4),i*24,1));
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 280" stroke-linejoin="round" stroke-linecap="round">
      ${oval(160,157,150,117,'#70361a30')}
      ${oval(160,146,153,122,'#ceddd5',ink,5)}
      ${oval(160,137,153,122,'#fffdf4',ink,4)}
      ${oval(160,137,140,110,'none','#50846b',4)}
      ${oval(160,137,119,94,'#e1eadc','#96af9f',2)}
      ${salad}
      ${group('translate(157 119) rotate(18) scale(1.05)',sprig)}
    </svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  window.kitchen = {mount,show,plate};
})();
