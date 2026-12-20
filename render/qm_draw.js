// Queen Motherhood image renderer for cloud runs (Dec 20, 2026).
// The drawing code below (STY, plan, draw, btn, qmDraw) is the same code the
// browser tasks used, ported to node-canvas. Same styles, same rotation inputs.
//
// Usage:  node qm_draw.js specs.json OUTDIR [--sheet]
// specs.json = [{ "file":"name.jpg", "style":"night", "W":1000, "H":1500, "opts":{...} }, ...]
// opts are exactly the qmDraw options (seed, eyebrow, title, sub, bullets, cta, book, photo, titleSize).
// "photo" may be a full queenmotherhood.com URL or a file name: it is loaded from ../assets/<file name>.
// Prints one JSON line per image: {file, style, qmScale}. qmScale < 0.75 means: shorten text and redraw.
const path = require('path'), fs = require('fs');
const { createCanvas, loadImage, registerFont, CanvasRenderingContext2D } = require('canvas');
const F = path.join(__dirname, 'fonts');
registerFont(path.join(F, 'CormorantGaramond-600.ttf'), { family: 'Cormorant Garamond', weight: '600' });
registerFont(path.join(F, 'CormorantGaramond-500-italic.ttf'), { family: 'Cormorant Garamond', weight: '500', style: 'italic' });
registerFont(path.join(F, 'Montserrat-500.ttf'), { family: 'Montserrat', weight: '500' });
registerFont(path.join(F, 'Montserrat-700.ttf'), { family: 'Montserrat', weight: '700' });
registerFont(path.join(F, 'GreatVibes-400.ttf'), { family: 'Great Vibes', weight: '400' });
registerFont(path.join(F, 'DejaVuSans.ttf'), { family: 'DejaVu Sans' });
const ASSETS = path.join(__dirname, '..', 'assets');

// --- letterSpacing shim (browsers support ctx.letterSpacing; node-canvas does not) ---
const P = CanvasRenderingContext2D.prototype, _fill = P.fillText, _measure = P.measureText;
Object.defineProperty(P, 'letterSpacing', {
  get() { return (this.__ls || 0) + 'px'; },
  set(v) { this.__ls = parseFloat(v) || 0; }, configurable: true
});
P.measureText = function (t) {
  const m = _measure.call(this, t), ls = this.__ls || 0;
  if (!ls) return m;
  const w = m.width + ls * [...String(t)].length;
  return Object.assign({}, m, { width: w });
};
P.fillText = function (t, x, y) {
  const ls = this.__ls || 0;
  if (!ls) return _fill.call(this, t, x, y);
  const chars = [...String(t)], total = this.measureText(t).width, al = this.textAlign;
  let sx = al === 'center' ? x - total / 2 : (al === 'right' || al === 'end') ? x - total : x;
  this.textAlign = 'left';
  for (const ch of chars) { _fill.call(this, ch, sx, y); sx += _measure.call(this, ch).width + ls; }
  this.textAlign = al;
};
const document = { createElement: () => createCanvas(1, 1) };
const mk = (w, h) => createCanvas(w, h);
function assetPath(p) { return path.join(ASSETS, path.basename(String(p).split('?')[0])); }

// ================== original design code (unchanged except canvas/image creation) ==================
const C={plum:'#5A2D5F',deep:'#2E1431',ink:'#3E1D42',gold:'#D9B66A',dgold:'#A8823A',cream:'#F3E3B8',ivory:'#FBF4E6',blush:'#F3DED8',white:'#FFFFFF'};
const SERIF='"Cormorant Garamond", "DejaVu Sans", serif',SANS='Montserrat, "DejaVu Sans", sans-serif',SCRIPT='"Great Vibes", cursive';
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();}
function wrap(x,t,m){const w=t.split(' '),L=[];let l='';for(const s of w){const k=l?l+' '+s:s;if(x.measureText(k).width>m&&l){L.push(l);l=s}else l=k}if(l)L.push(l);return L}
function rng(s){s=s||7;return()=>{s=(s*9301+49297)%233280;return s/233280}}
function stars(x,W,H,seed,n,col){const r=rng(seed);for(let i=0;i<n;i++){const a=r()*W,b=r()*H,z=r()*1.8+0.4;x.globalAlpha=0.25+r()*0.6;x.fillStyle=col||C.cream;x.beginPath();x.arc(a,b,z,0,7);x.fill()}x.globalAlpha=1}
function moon(x,X,Y,R){const o=mk(R*4,R*4);const m=o.getContext('2d'),c=R*2;m.fillStyle=C.gold;m.beginPath();m.arc(c,c,R,0,7);m.fill();m.globalCompositeOperation='destination-out';m.beginPath();m.arc(c+R*0.45,c-R*0.25,R*0.9,0,7);m.fill();x.save();x.shadowColor='rgba(217,182,106,.55)';x.shadowBlur=35;x.drawImage(o,X-R*2,Y-R*2);x.restore()}
function spark(x,X,Y,R,col){x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?R*0.28:R;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fill()}
function grad(x,X,Y,W,H,a,b){const g=x.createLinearGradient(X,Y,X+W,Y+H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(X,Y,W,H)}
function cover(x,img,X,Y,w,h){const s=Math.max(w/img.naturalWidth,h/img.naturalHeight),iw=img.naturalWidth*s,ih=img.naturalHeight*s;x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.drawImage(img,X+(w-iw)/2,Y+(h-ih)/2,iw,ih);x.restore()}
const LIGHT={eye:C.dgold,title:C.plum,sub:C.ink,bul:C.ink,rule:C.gold,ctaBg:C.plum,ctaFg:C.cream,foot:C.plum,book:C.plum};
const DARK={eye:C.gold,title:C.cream,sub:C.white,bul:C.white,rule:C.gold,ctaBg:C.gold,ctaFg:C.ink,foot:C.gold,book:C.cream};
const STY={
night(x,W,H,o,u,p,L){grad(x,0,0,W,H,C.plum,C.deep);stars(x,W,H,o.seed,L?60:80);x.strokeStyle='rgba(217,182,106,.55)';x.lineWidth=3*u;x.strokeRect(p/2,p/2,W-p,H-p);
 if(L){moon(x,W-p-70*u,p+75*u,45*u);return{col:DARK,boxes:[{x:p+130*u,y:p+20*u,w:W-2*p-260*u,h:H-2*p-90*u}]}}
 moon(x,W/2,p+200*u,100*u);return{col:DARK,boxes:[{x:p+30*u,y:p+340*u,w:W-2*p-60*u,h:H-2*p-410*u}]}},
ivory(x,W,H,o,u,p,L){x.fillStyle=C.ivory;x.fillRect(0,0,W,H);x.strokeStyle=C.gold;x.lineWidth=4*u;x.strokeRect(p/2,p/2,W-p,H-p);x.lineWidth=1.5*u;x.strokeRect(p/2+14*u,p/2+14*u,W-p-28*u,H-p-28*u);
 const k=p/2+14*u;[[k,k],[W-k,k],[k,H-k],[W-k,H-k]].forEach(([a,b])=>{x.fillStyle=C.ivory;x.fillRect(a-16*u,b-16*u,32*u,32*u);spark(x,a,b,15*u,C.gold)});
 return{col:{...LIGHT,sub:C.dgold},script:1,boxes:[{x:p+40*u,y:p+50*u,w:W-2*p-80*u,h:H-2*p-120*u}]}},
split(x,W,H,o,u,p,L){if(L){const m=W*0.48;x.fillStyle=C.blush;x.fillRect(0,0,m,H);grad(x,m,0,W-m,H,C.plum,C.deep);stars(x,W,H,o.seed,30);x.fillStyle=C.gold;x.fillRect(m-3*u,0,6*u,H);spark(x,m,H/2,22*u,C.gold);
  return{col:{...DARK,eye:C.dgold,title:C.plum},boxes:[{x:p,y:p,w:m-2*p,h:H-2*p},{x:m+p,y:p,w:W-m-2*p,h:H-2*p-60*u}],footX:m+(W-m)/2}}
 const m=H*0.47;x.fillStyle=C.blush;x.fillRect(0,0,W,m);grad(x,0,m,W,H-m,C.plum,C.deep);stars(x,W,H-m,o.seed,40);x.fillStyle=C.gold;x.fillRect(0,m-3*u,W,6*u);spark(x,W/2,m,26*u,C.gold);
 return{col:{...DARK,eye:C.dgold,title:C.plum},boxes:[{x:p+20*u,y:p,w:W-2*p-40*u,h:m-p-40*u},{x:p+30*u,y:m+60*u,w:W-2*p-60*u,h:H-m-p-130*u}]}},
arch(x,W,H,o,u,p,L){grad(x,0,0,W,H,C.plum,C.deep);stars(x,W,H,o.seed,50);const aw=L?W*0.62:W-2*p-40*u,ax=(W-aw)/2,ay=p+(L?10:30)*u,ah=H-ay-p-(L?50:70)*u,r=L?Math.min(aw/2,ah*0.45):aw/2;
 const path=()=>{x.beginPath();x.moveTo(ax,ay+ah);x.lineTo(ax,ay+r);x.arc(ax+aw/2,ay+r,aw/2,Math.PI,0);x.lineTo(ax+aw,ay+ah);x.closePath()};
 if(L){x.beginPath();x.moveTo(ax,ay+ah);x.lineTo(ax,ay+r);x.arcTo(ax,ay,ax+r,ay,r);x.lineTo(ax+aw-r,ay);x.arcTo(ax+aw,ay,ax+aw,ay+r,r);x.lineTo(ax+aw,ay+ah);x.closePath()}else path();
 x.fillStyle=C.ivory;x.fill();x.strokeStyle=C.gold;x.lineWidth=4*u;x.stroke();spark(x,W/2,ay+(L?28:70)*u,(L?14:22)*u,C.gold);
 const top=L?ay+50*u:ay+aw*(o.photo?0.3:0.2);return{col:{...LIGHT,foot:C.gold},boxes:[{x:ax+40*u,y:top,w:aw-80*u,h:ay+ah-top-30*u}]}},
bold(x,W,H,o,u,p,L){grad(x,0,0,W,H,'#E6C886','#C79C4E');stars(x,W,H,o.seed,40,C.ivory);x.strokeStyle=C.ink;x.lineWidth=2*u;x.strokeRect(p/2,p/2,W-p,H-p);spark(x,W/2,p+(L?35:70)*u,(L?16:28)*u,C.plum);
 return{col:{eye:C.plum,title:C.deep,sub:C.ink,bul:C.ink,rule:C.plum,ctaBg:C.deep,ctaFg:C.cream,foot:C.deep,book:C.ink},upper:1,boxes:[{x:p+30*u,y:p+(L?60:130)*u,w:W-2*p-60*u,h:H-2*p-(L?120:200)*u}]}},
blush(x,W,H,o,u,p,L){x.fillStyle=C.blush;x.fillRect(0,0,W,H);const r=rng(o.seed);x.globalAlpha=0.10;x.fillStyle=C.plum;x.beginPath();x.arc(W*(0.8+r()*0.15),H*0.12,W*0.38,0,7);x.fill();x.globalAlpha=0.28;x.fillStyle=C.gold;x.beginPath();x.arc(W*0.08,H*(0.85+r()*0.1),W*0.3,0,7);x.fill();x.globalAlpha=1;
 x.fillStyle=C.gold;x.fillRect(p+10*u,p+40*u,6*u,H-2*p-150*u);
 return{col:LIGHT,align:'left',boxes:[{x:p+50*u,y:p+40*u,w:W-2*p-90*u,h:H-2*p-130*u}]}},
photo(x,W,H,o,u,p,L,img){if(L){const m=W*0.5;cover(x,img,0,0,m,H);grad(x,m,0,W-m,H,C.plum,C.deep);x.fillStyle=C.gold;x.fillRect(m-3*u,0,6*u,H);return{col:DARK,boxes:[{x:m+p,y:p,w:W-m-2*p,h:H-2*p-60*u}],footX:m+(W-m)/2}}
 const m=H*0.5;cover(x,img,0,0,W,m);grad(x,0,m,W,H-m,C.plum,C.deep);stars(x,W,H-m,o.seed,30);x.fillStyle=C.gold;x.fillRect(0,m-3*u,W,6*u);spark(x,W/2,m,24*u,C.gold);
 return{col:DARK,boxes:[{x:p+30*u,y:m+50*u,w:W-2*p-60*u,h:H-m-p-120*u}]}}};
const QM_STYLES=Object.keys(STY);
function plan(x,o,S,u,s,w,L){const up=t=>S.upper?t.toUpperCase():t,A=[],B=[];
 const T=(arr,size,font,color,text,lh,ls,before,max)=>{x.font=font;x.letterSpacing=(ls||0)+'px';const li=wrap(x,text,w);arr.push({font,color,ls:ls||0,lines:li,lh:size*lh,h:before+li.length*size*lh,before});return max&&li.length>max};
 let bad=false;const es=24*u*s,ts=(o.titleSize||100)*u*s*(S.upper?0.82:1)*(L?0.95:1),ss=(S.script?58:42)*u*s,bs=29*u*s,ks=30*u*s,cs=28*u*s;
 if(o.eyebrow)T(A,es,`700 ${es}px ${SANS}`,S.col.eye,o.eyebrow.toUpperCase(),1.2,es*0.22,0);
 bad=T(A,ts,`600 ${ts}px ${SERIF}`,S.col.title,up(o.title),S.upper?1.08:1.04,S.upper?ts*0.04:0,es*0.7,L?3:4)||bad;
 if(o.sub)bad=T(B,ss,S.script?`400 ${ss}px ${SCRIPT}`:`italic 500 ${ss}px ${SERIF}`,S.col.sub,o.sub,S.script?1.15:1.22,0,ts*0.3,3)||bad;
 if(o.bullets&&o.bullets.length){B.push({rule:1,h:bs*1.6});x.font=`500 ${bs}px ${SANS}`;x.letterSpacing='0px';for(const b of o.bullets){const li=wrap(x,'✦  '+b,w);bad=bad||li.length>1;B.push({font:x.font,color:S.col.bul,ls:0,lines:li,lh:bs*1.85,h:li.length*bs*1.85,before:0})}}
 if(o.book)T(B,ks,`italic 500 ${ks}px ${SERIF}`,S.col.book,o.book,1.2,0,ks*0.6,2);
 const sum=a=>a.reduce((t,e)=>t+e.h,0);return{A,B,ha:sum(A),hb:sum(B),cta:o.cta?{size:cs,h:cs*2.4,before:40*u*s}:null,bad}}
function draw(x,ops,box,y,al,S,u){for(const e of ops){if(e.rule){x.fillStyle=S.col.rule;const rw=110*u;x.fillRect(al==='left'?box.x:box.x+box.w/2-rw/2,y+e.h*0.35,rw,2*u);y+=e.h;continue}
 y+=e.before;x.font=e.font;x.letterSpacing=e.ls+'px';x.fillStyle=e.color;x.textAlign=al;for(const l of e.lines){x.fillText(l,al==='left'?box.x:box.x+box.w/2+e.ls/2,y);y+=e.lh}}return y}
function btn(x,c,box,y,al,S,u,text){x.font=`700 ${c.size}px ${SANS}`;x.letterSpacing=(c.size*0.06)+'px';const bw=x.measureText(text).width+80*u,bx=al==='left'?box.x:box.x+(box.w-bw)/2;rr(x,bx,y,bw,c.h,c.h/2);x.fillStyle=S.col.ctaBg;x.fill();x.fillStyle=S.col.ctaFg;x.textAlign='center';x.textBaseline='middle';x.fillText(text,bx+bw/2+c.size*0.03,y+c.h/2+1);x.textBaseline='top'}
async function qmDraw(style,W,H,o){let img=null;if(o.photo){img=await loadImage(assetPath(o.photo));if(!img.naturalWidth){img.naturalWidth=img.width;img.naturalHeight=img.height}}
 if(style==='photo'&&!img)style='night';const c=mk(W,H);const x=c.getContext('2d'),L=W>H,u=L?W/1500:W/1000,p=50*u;
 x.textBaseline='top';const S=STY[style](x,W,H,o,u,p,L,img),al=S.align||'center',bx=S.boxes,last=bx[bx.length-1],inset=img&&style!=='photo';
 let P,s=1;for(;s>0.5;s-=0.03){P=plan(x,o,S,u,s,last.w,L);const ch=P.cta?P.cta.h+P.cta.before:0,ph=inset?(L?200:330)*u:0;const ok=bx.length>1?(P.ha<=bx[0].h&&P.hb+ch+ph<=last.h):(P.ha+P.hb+ch+ph<=last.h);if(ok&&!P.bad)break}
 const ch=P.cta?P.cta.h+P.cta.before:0;
 if(bx.length>1&&!inset){draw(x,P.A,bx[0],bx[0].y+(bx[0].h-P.ha)/2,al,S,u);const y=draw(x,P.B,last,last.y+(last.h-P.hb-ch)/2,al,S,u);if(P.cta)btn(x,P.cta,last,y+P.cta.before,al,S,u,o.cta)}
 else if(inset){let y=bx.length>1?(draw(x,P.A,bx[0],bx[0].y+(bx[0].h-P.ha)/2,al,S,u),last.y):draw(x,P.A,last,last.y,al,S,u);y=draw(x,P.B,last,y,al,S,u);const ctaY=last.y+last.h-(P.cta?P.cta.h:0),top=y+30*u,bot=(P.cta?ctaY-P.cta.before:last.y+last.h),avail=bot-top;
  let pw=Math.min(last.w*0.92,avail*img.naturalWidth/img.naturalHeight),ph=pw*img.naturalHeight/img.naturalWidth,px=al==='left'?last.x:last.x+(last.w-pw)/2,py=top+(avail-ph)/2;
  x.save();rr(x,px,py,pw,ph,22*u);x.clip();x.drawImage(img,px,py,pw,ph);x.restore();x.strokeStyle=C.gold;x.lineWidth=4*u;rr(x,px,py,pw,ph,22*u);x.stroke();if(P.cta)btn(x,P.cta,last,ctaY,al,S,u,o.cta)}
 else{let y=last.y+(last.h-P.ha-P.hb-ch)/2;y=draw(x,P.A,last,y,al,S,u);y=draw(x,P.B,last,y,al,S,u);if(P.cta)btn(x,P.cta,last,y+P.cta.before,al,S,u,o.cta)}
 const fs=22*u;x.font=`700 ${fs}px ${SANS}`;x.letterSpacing=(fs*0.25)+'px';x.fillStyle=S.col.foot;x.textAlign='center';x.fillText('QUEENMOTHERHOOD.COM',(S.footX||W/2)+fs*0.125,H-p-(L?6:16)*u-fs);x.letterSpacing='0px';c.qmScale=+s.toFixed(2);return c}
// ================== end of original design code ==================

async function main() {
  const [specFile, out, flag] = process.argv.slice(2);
  const specs = JSON.parse(fs.readFileSync(specFile, 'utf8'));
  fs.mkdirSync(out, { recursive: true });
  const made = [];
  for (const s of specs) {
    if (!QM_STYLES.includes(s.style)) throw new Error('unknown style ' + s.style + '; use ' + QM_STYLES.join(','));
    const c = await qmDraw(s.style, s.W, s.H, s.opts);
    fs.writeFileSync(path.join(out, s.file), c.toBuffer('image/jpeg', { quality: 0.9 }));
    made.push({ c, s });
    console.log(JSON.stringify({ file: s.file, style: s.style, qmScale: c.qmScale }));
  }
  if (flag === '--sheet' && made.length) {
    // one contact sheet to look at before uploading (replaces the browser overlay screenshot)
    const h = 600, ws = made.map(m => Math.round(m.s.W * h / m.s.H)), W = ws.reduce((a, b) => a + b, 0) + 20 * (made.length + 1);
    const sh = mk(W, h + 40), x = sh.getContext('2d'); x.fillStyle = '#888'; x.fillRect(0, 0, W, h + 40);
    let px = 20; made.forEach((m, i) => { x.drawImage(m.c, px, 20, ws[i], h); px += ws[i] + 20; });
    fs.writeFileSync(path.join(out, '_sheet.jpg'), sh.toBuffer('image/jpeg', { quality: 0.85 }));
    console.log(JSON.stringify({ sheet: path.join(out, '_sheet.jpg') }));
  }
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
// For custom designs (e.g. the community pin), require this file to get the brand fonts registered,
// the letterSpacing shim and helpers: const Q = require('./qm_draw.js'); Q.createCanvas(...), Q.C colors, Q.SERIF, Q.SANS, Q.SCRIPT.
module.exports = { qmDraw, createCanvas, loadImage, assetPath, C, SERIF, SANS, SCRIPT, rr, wrap, spark, stars, grad, QM_STYLES };
