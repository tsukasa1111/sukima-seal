'use strict';

const $ = query => document.querySelector(query);
const board = $('#board');
const ctx = board.getContext('2d');
const types = [['いちご','#ffe2ec','#f6aaca'],['メロン','#dcfbef','#7dd9bc'],['すみれ','#efe5ff','#c1adfc']];
const journal = [];
const stamps = [];
const dims = [145,112,88,140,95,108,132,97,112,100,125,103];
let items = [[0,135,134,-10],[2,284,117,13],[3,264,271,10],[1,109,281,-9],[4,180,373,-11],[5,333,379,12]]
  .map(([kind,x,y,deg])=>({kind,x,y,deg,size:dims[kind]}));
let selected = -1;
let theme = 0;
let drag = null;
let timer;

function notify(text) {
  $('#status').textContent = text;
  clearTimeout(timer);
  timer = setTimeout(()=>$('#status').textContent='',2400);
}

function remember() {
  journal.push({items:items.map(item=>({...item})),theme,selected});
  if (journal.length>80) journal.shift();
}

function render(exporting=false) {
  ctx.setTransform(3,0,0,3,0,0);
  const [,bg,accent] = types[theme];
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,400,450);
  ctx.fillStyle = '#ffffffc0';
  for (let y=0;y<465;y+=19) {
    for (let x=(y%2)*9;x<415;x+=19) {
      ctx.beginPath();
      ctx.arc(x,y,3,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = accent;
  ctx.setLineDash([4,5]);
  ctx.beginPath();
  ctx.roundRect(13,13,374,424,10);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fffdf5';
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.roundRect(102,24,196,36,20);
  ctx.fill();
  ctx.stroke();
  ctx.font = 'bold 18px "Hiragino Maru Gothic ProN", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9f425c';
  ctx.fillText('♥  シール喫茶  ♥',200,49);
  for (const item of items) {
    const {kind,x,y,size,deg} = item;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(deg*Math.PI/180);
    ctx.drawImage(stamps[kind],-size/2,-size/2,size,size);
    ctx.restore();
  }
  if (!exporting && items[selected]) {
    const {x,y,size} = items[selected];
    ctx.save();
    ctx.strokeStyle='#a2275a';
    ctx.setLineDash([5,4]);
    ctx.beginPath();
    ctx.arc(x,y,size*.51,0,2*Math.PI);
    ctx.stroke();
    ctx.restore();
  }
}

function refresh() {
  render();
  $('#undo').disabled = !journal.length;
  $('#clear').disabled = !items.length;
  const current = items[selected];
  $('#smaller').disabled = !current || current.size<=44;
  $('#larger').disabled = !current || current.size>=184;
  $('#rotate').disabled = $('#remove').disabled = !current;
  for (const [index,button] of Array.from($('#papers').children).entries())
    button.setAttribute('aria-pressed',String(index===theme));
  $('#live').textContent = items.length+'枚。'+(current ? designs[current.kind][0]+'を選択中。':'');
}

function clamp(item) {
  const edge = item.size*.46;
  item.x = Math.min(400-edge,Math.max(edge,item.x));
  item.y = Math.min(450-edge,Math.max(edge,item.y));
}
function add(kind) {
  if (items.length>=60) { notify('1ページに貼れるシールは60枚までです。'); return; }
  remember();
  const size = dims[kind]*.86;
  let space = -Infinity;
  let position = {x:195,y:180};
  for (let y=105;y<=405;y+=37) {
    for (let x=62;x<=351;x+=41) {
      const gap = Math.min(...items.map(item=>Math.hypot(item.x-x,item.y-y)-item.size*.38));
      if (gap>space) { position={x,y};space=gap; }
    }
  }
  const item = {kind,...position,size,deg:[-6,8,0][items.length%3]};
  clamp(item);
  items.push(item);
  selected=items.length-1;
  refresh();
}
function change(fn) {
  if (!items[selected]) return;
  remember();
  fn(items[selected]);
  if (items[selected]) clamp(items[selected]);
  refresh();
}
$('#smaller').onclick = () => change(item=>item.size=Math.max(44,item.size-14));
$('#larger').onclick = () => change(item=>item.size=Math.min(184,item.size+14));
$('#rotate').onclick = () => change(item=>item.deg=(item.deg+30)%360);
$('#remove').onclick = () => change(()=>{items.splice(selected,1); selected=-1;});
$('#clear').onclick = () => {
  remember();
  items=[];
  selected=-1;
  refresh();
};
$('#undo').onclick = () => {
  if (!journal.length) return;
  ({items,theme,selected}=journal.pop());
  refresh();
};

function point(event) {
  const r = board.getBoundingClientRect();
  return {x:400*(event.clientX-r.left)/r.width,y:450*(event.clientY-r.top)/r.height};
}
board.onpointerdown = event => {
  if (event.button!==0 || drag) return;
  const p = point(event);
  let at=-1;
  for(let i=items.length-1;i>=0;i--) {
    const item=items[i];
    if (Math.hypot(item.x-p.x,item.y-p.y)<item.size*.49) { at=i; break; }
  }
  selected = at;
  if(at!==-1) {
    board.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,start:p,dx:items[at].x-p.x,dy:items[at].y-p.y,moved:false};
  }
  refresh();
};
board.onpointermove = event => {
  if (event.pointerId!==drag?.id || !items[selected]) return;
  const p = point(event);
  if (!drag.moved) {
    if (Math.hypot(p.x-drag.start.x,p.y-drag.start.y)<2) return;
    remember();
    drag.moved=true;
    items.push(...items.splice(selected,1));
    selected=items.length-1;
    $('#undo').disabled=false;
  }
  const item=items[selected];
  item.x=p.x+drag.dx;
  item.y=p.y+drag.dy;
  clamp(item);
  render();
};
board.onlostpointercapture = () => { drag=null; };
board.onkeydown = event => {
  if (event.key===' ' && items.length) {
    event.preventDefault();
    selected=(selected+1)%items.length;
    refresh();
  }
  if (event.key==='Delete' || event.key==='Backspace') {
    event.preventDefault();
    $('#remove').click();
  }
  if (event.key.startsWith('Arrow') && items[selected]) {
    event.preventDefault();
    const step = event.shiftKey ? 20 : 4;
    change(item=>{
      if (event.key==='ArrowLeft') item.x-=step;
      if (event.key==='ArrowRight') item.x+=step;
      if (event.key==='ArrowUp') item.y-=step;
      if (event.key==='ArrowDown') item.y+=step;
    });
  }
};
document.addEventListener('keydown',e=>{
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==='z') { e.preventDefault(); $('#undo').click(); }
});

async function sticker(kind) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(graphic(kind));
  await img.decode();
  const paper = document.createElement('canvas');
  paper.width=paper.height=360;
  const c=paper.getContext('2d');
  for(let t=0;t<Math.PI*2;t+=.19) c.drawImage(img,18+12*Math.cos(t),16+12*Math.sin(t));
  c.globalCompositeOperation='source-in';
  c.fillStyle='#fffefa';
  c.fillRect(0,0,360,360);
  c.globalCompositeOperation='source-over';
  c.drawImage(img,18,16);
  const result=document.createElement('canvas');
  result.width=result.height=360;
  const final=result.getContext('2d');
  final.shadowOffsetY=7;
  final.shadowColor='#95285270';
  final.shadowBlur=8;
  final.drawImage(paper,0,0);
  return result;
}
async function init() {
  stamps.push(...await Promise.all(designs.map((_,i)=>sticker(i))));
  designs.forEach(([name],index)=>{
    const button=document.createElement('button');
    button.setAttribute('aria-label',name+'を貼る');
    const img=new Image();
    img.src=stamps[index].toDataURL();
    img.alt='';
    button.append(img);
    button.onclick=()=>add(index);
    $('#list').append(button);
  });
  types.forEach(([name,,color],index)=>{
    const button=document.createElement('button');
    button.setAttribute('aria-label',name);
    button.style.background=color;
    button.onclick=()=>{ if (index!==theme) { remember();theme=index;refresh(); } };
    $('#papers').append(button);
  });
  attachExport(()=>{
    render(true);
    const output=document.createElement('canvas');
    output.width=board.width; output.height=board.height;
    output.getContext('2d').drawImage(board,0,0);
    render();
    return output;
  },'seal-kissa.png',notify);
  refresh();
}
init().catch(()=>notify('読み込みに失敗しました。再読み込みしてください。'));
