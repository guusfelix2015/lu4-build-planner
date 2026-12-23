'use strict';

const TYPES=['gb','ab','gm','am'];
const TITLES=['Básicos','Arquétipo','Master','Master de arquétipo'];
const COLORS=['#efb876','#92c7ec','#ed9e80','#c6a4f5'];
const IDS=Object.keys(CLASS);
const FRIEND_IDS=Object.keys(FRIENDS);
const PERSONAL_IDS=IDS.filter(id=>!FRIENDS[id]);
const LIMITS=[16,8,4,4];
const KEY='lu4-grimorio-v1';
const defaults=()=>({
  classId:'bountyhunter',scope:'personal',friendId:FRIEND_IDS[0],friendLevels:{},friendStages:{},
  building:{},levels:[...START],stage:-1,view:'map',checked:{},slots:{},comparisons:{}
});
const state=defaults();
try { Object.assign(state,JSON.parse(localStorage.getItem(KEY))||{}); } catch {}
if(!PERSONAL_IDS.includes(state.classId))state.classId='bountyhunter';
if(!FRIENDS[state.friendId])state.friendId=FRIEND_IDS[0];
if(!state.irumiPvpRevision){
  const oldMarks=state.checked['bountyhunter:balanced'];
  if(oldMarks)state.checked['bountyhunter:balanced']=[Math.min(oldMarks[0],3),oldMarks[1],Math.min(oldMarks[2],1),oldMarks[3]];
  state.irumiPvpRevision=1;
}
const $=id=>document.getElementById(id);
const e=x=>String(x??'').replace(/[&<>"']/g,y=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[y]));
const int=x=>Math.min(75,Math.max(0,Math.trunc(Number(x)||0)));
const sum=nums=>nums.reduce((a,b)=>a+b,0);
const budget=levels=>CATALOG.milestones.reduce((p,[l,group])=>{p[group]+=levels.filter(x=>x>=l).length;return p},[0,0,0,0]);
const inFriends=()=>state.scope==='friends';
const activeId=()=>inFriends()?state.friendId:state.classId;
const isIrumi=()=>activeId()==='bountyhunter';
const friendLevels=(id=activeId())=>state.friendLevels[id]||[FRIENDS[id].level,0];
const currentLevels=()=>inFriends()?friendLevels():state.levels;
const stages=()=>inFriends()
  ? CATALOG.milestones.map(([level])=>['Main no '+level,[level,friendLevels()[1]]])
  : STEPS;
const stage=()=>inFriends()
  ? state.friendStages[activeId()]??(friendLevels()[0]?-1:CATALOG.milestones.findIndex(([level])=>level===65))
  : state.stage;
const selectStage=value=>{
  if(inFriends())state.friendStages[activeId()]=value;
  else state.stage=value;
};
const currentClass=()=>CLASS[activeId()];
const activeBuild=()=>BUILDS[activeId()][state.building[activeId()]]?state.building[activeId()]:currentClass().slots[0];
const build=()=>BUILDS[activeId()][activeBuild()];
const levels=()=>stages()[stage()]?.[1]||currentLevels();
const nodeFor=(id,cls=activeId())=>NODE_MAP[cls][id];
const getNodeStatusText=k=>({acquired:'Marcado',next:'Próximo da faixa',ready:'Cabe na etapa',future:'Planejado',unused:'Fora da build',locked:'Sem acesso'}[k]);

const NODE_MAP=Object.fromEntries(IDS.map(id=>[id,Object.fromEntries(CATALOG.classes[id].nodes.map(n=>[n.id,n]))]));
function planFor(cls,key){
  const branch=CLASS[cls].branch.toLowerCase();
  const prefixes=['basic_',branch+'_','master_',branch+'_master_'];
  return BUILDS[cls][key].order.map((group,g)=>{
    const rows=[];
    for(const entry of group){
      const [name,ranks]=Array.isArray(entry)?entry:[entry,1];
      const id=prefixes[g]+name;
      const n=nodeFor(id,cls);
      if(!n||n.kind!==TYPES[g]||n.locked||ranks>n.max||rows.some(s=>s.id===id))throw new Error('Talento inválido: '+cls+' / '+key+' / '+id);
      for(let rank=1;rank<=ranks;rank++)rows.push({id,rank,order:rows.length+1});
    }
    if(rows.length!==LIMITS[g])throw new Error('Saldo final inválido: '+cls+' / '+key+' / '+TYPES[g]);
    return rows;
  });
}
const PLANS=Object.fromEntries(IDS.map(id=>[id,Object.fromEntries(Object.keys(BUILDS[id]).map(b=>[b,planFor(id,b)]))]));
const plan=()=>PLANS[activeId()][activeBuild()];
const key=()=>activeId()+':'+activeBuild();
const checks=()=>state.checked[key()]||[0,0,0,0];
const slotData=()=>{
  const id=activeId();
  if(!state.slots[id])state.slots[id]={builds:[currentClass().slots[0],currentClass().slots[1],'',''],unlocked:[true,true,false,false],active:0};
  return state.slots[id];
};
const slotCost=[0,0,500000,5000000];
const money=new Intl.NumberFormat('pt-BR');
const stageTitle=()=>stages()[stage()]?.[0]||(inFriends()?'Níveis informados':'Seu personagem');
function tally(rows,limit){
  const out=[];
  for(const x of rows.slice(0,limit)){
    const prev=out.at(-1);
    if(prev?.id===x.id)prev.rank=x.rank;
    else out.push({...x});
  }
  return out;
}
function setStorage(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{toast('O navegador bloqueou o armazenamento local.');}}
function sourceLinks(ids){
  return ids.map(id=>SOURCES[id]).filter(Boolean).map(([name,url])=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(name)+'</a>').join(' · ');
}
function fullSources(ids){
  return ids.map(id=>SOURCES[id]).filter(Boolean).map(([name,url])=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(name)+'<span>'+e(url)+'</span></a>').join('');
}
const emblem=(id)=>CATALOG.classes[id].emblem;
let selected='', inspectRank=1;
function stageContext(){
  const pool=budget(levels()), actual=budget(currentLevels()), p=plan(), marks=checks();
  const endPool=inFriends()?budget([75,currentLevels()[1]]):LIMITS;
  return {pool,actual,p,marks,endPool,allocated:p.map((list,g)=>Math.min(list.length,pool[g]))};
}
function statusOf(node,ctx){
  const g=TYPES.indexOf(node.kind);
  const hits=ctx.p[g].slice(0,ctx.endPool[g]).filter(p=>p.id===node.id);
  const current=hits.filter(p=>p.order<=Math.min(ctx.marks[g]||0,ctx.actual[g])).length;
  const projected=hits.filter(p=>p.order<=ctx.pool[g]).length;
  let kind='unused';
  if(node.locked||(!ctx.pool[g]&&!hits.length))kind='locked';
  else if(current)kind='acquired';
  else if(hits.length&&hits[0].order===(ctx.marks[g]||0)+1&&projected)kind='next';
  else if(projected)kind='ready';
  else if(hits.length)kind='future';
  return {kind,g,hits,current,projected};
}
function descriptionFor(id){
  const b=build();
  const strip=id.replace(new RegExp('^(basic_|master_|'+currentClass().branch.toLowerCase()+'(_master)?_)'),'');
  const why={
    bless_the_body:'HP para sobreviver a pulls ou ao foco na primeira troca.',
    debuff:'Maior consistência ao aplicar o controle do seu kit.',
    magic_barrier:'Defesa complementar para sobreviver a dano mágico.',
    fighting_spirit:'CP para amortecer a primeira troca de PvP.',
    hunter:'Multiplica o dano disponível contra monstros.',
    physical_clarity:'Menor gasto de MP por skill física e mais rotações antes da pausa.',
    magical_clarity:'Menor gasto de MP por cast ofensivo e mais tempo em atividade.',
    tricks_of_the_trade:'Ajuda a sua skill física a chegar à etapa de aplicação contra alvos com esquiva.',
    combat_readiness:'Encadeia mais cedo as próximas skills com a arma do preset.',
    surgical_aim:'Prioriza acertar a abertura de Blow. Rear Technique aumenta o dano do acerto pelas costas.',
    rear_technique:'Aproveita ângulo traseiro na janela aberta por Hide.',
    collectors_guard:'Aproveita Crushing Strike com blunt ou dual blunt para amortecer a resposta inimiga.',
    dungeon_stalker:'Multiplicador PvE da sua rotação física.',
    opening_gambit:'Aproveita a janela de Hide para concentrar as skills físicas.',
    close_guard:'Mitiga durante o contato de linha de frente com heavy e escudo.',
    reliable_block:'Melhora ocorrência e eficácia dos bloqueios do escudo.',
    stand_firm:'Converte skills de aggro do seu kit em janelas defensivas.',
    battle_arts:'Aumenta a pressão de skills enquanto mantém escudo.',
    focused_sorcery:'Pressão single-target na rotação de Hurricane.',
    mass_sorcery:'Potência adicional de Tempest e da rotação em grupo.',
    hex_reach:'Facilita preparar Wind Vortex e Surrender a uma distância maior.',
    vortex_resonance:'Recompensa a rotação Wind Vortex seguida de Hurricane na janela do talento.',
    arcane_replenishment:'Combina com Shadow Flare e dano mágico single-target para sustentar MP.',
    long_range_training:'Recompensa criar distância de arco antes de abrir fogo.',
    sightline:'Dá espaço extra para os ataques normais de arco.',
    kiting_discipline:'Ajuda a manter movimento contra Hold e Slow quando se reposiciona de light.',
    focused_mark:'Concentra dano e acerto de arco na janela do Mark of Hunter.',
    rift_guard:'Adiciona proteção contra magia e arco quando você reposiciona com Swift Rift.',
    physical_arts:'Aumenta a chance de aplicar stun e a resistência a esse controle.',
    area_control:'Cobre uma área maior e reduz pressão inimiga de AoE.',
    precision:'Dá chance melhor de conectar skills contra alvos com esquiva.',
    vitality:'Combina HP máximo e cura recebida para sustentar o foco.',
    magic_protection:'Aumenta a defesa mágica para segurar pressão de conjuradores.',
    rhythm_clarity:'Reduz o custo de MP dos ritmos usados para manter a party.',
    swift_reprise:'Encadeia danças e debuffs com menos intervalo.',
    marchers_guard:'Protege contra armas melee e stun enquanto usa heavy.',
    dissonant_training:'Aumenta o alcance de debuffs direcionados e melhora a aplicação de Hex e Power Break.',
    restorative_study:'Aumenta a potência das curas que o Kesinha aplica.',
    healing_reach:'Permite curar aliados de mais longe com as curas listadas.',
    ritual_fluency:'Diminui a espera entre skills do Overlord.',
    measured_casting:'Economiza MP para manter buffs e seals ao longo da luta.',
    combat_technique:'Aumenta o dano das skills físicas com dual swords, incluindo a rotação Sonic.',
    rush_barrier:'Ao usar Rush, ajuda o Skoll a sobreviver ao foco da entrada.'
  };
  if(why[strip])return why[strip];
  const n=nodeFor(id);
  return n.category==='Attack'?'Aumenta a pressão ofensiva na função '+b.name+'. Confira os gatilhos e o equipamento exigido.':
    n.category==='Defense'?'Complementa a mitigação do preset '+b.name+' na janela descrita no efeito.':
    'Melhora a continuidade da rotação do preset '+b.name+'. Confira a condição de ativação.';
}
function sharePath(id=activeId(),preset=activeBuild()){
  return '#amigos/'+id+'/'+preset;
}
function renderHero(){
  const c=currentClass();
  const friend=inFriends()?FRIENDS[activeId()]:null;
  const group=inFriends()?FRIEND_IDS:PERSONAL_IDS;
  document.documentElement.style.setProperty('--accent',c.color);
  document.querySelectorAll('[data-action=scope]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.id===state.scope));
  $('classes').innerHTML=group.map((id,i)=>{
    const k=CLASS[id], f=FRIENDS[id], l=f?friendLevels(id)[0]:state.levels[i];
    const title=f?f.nick:k.label;
    const role=f?k.label+' · Main'+(l?' '+l:''):i===0?'Main · nível '+l:k.branch+' · '+(l?'nível '+l:'sub planejada');
    return '<button class="class-btn" style="--cc:'+k.color+'" data-action="class" data-id="'+id+'" aria-pressed="'+(id===activeId())+'"><img src="'+emblem(id)+'" alt=""><span><strong>'+e(title)+'</strong><small>'+e(role)+'</small></span></button>';
  }).join('');
  const heroLabel=friend?c.label+' · Main · '+c.branch:isIrumi()?'Irumi · Rogue':c.full+' · '+c.branch;
  $('hero').innerHTML='<div class="hero-copy"><p class="eyebrow">'+e(heroLabel)+'</p><h1 id="hero-title">'+e(friend?friend.nick:c.label)+'</h1><p class="tagline">'+e(c.headline)+'</p>'+(isIrumi()?'':'<p>'+e(c.role)+'</p>')+(friend?'<button type="button" class="chip-button share-button" data-action="share">Copiar link desta build</button><div id="share-fallback" hidden></div>':'')+'</div><div class="hero-art" aria-hidden="true"><img src="'+emblem(activeId())+'" alt=""></div>';
  $('section-planner-label').textContent=friend?'Builds dos amigos':'Planejador pessoal';
  $('section-progress-label').textContent=friend?'Progressão da classe principal':'Do 67 ao 75';
  $('estrategia').hidden=Boolean(friend);
}
function renderStage(ctx){
  const buildButtons=ids=>ids.map(id=>'<button class="build-btn" data-action="build" data-id="'+id+'" aria-pressed="'+(activeBuild()===id)+'">'+e(BUILDS[activeId()][id].name)+'</button>').join('');
  $('build-tabs').innerHTML=isIrumi()
    ? buildButtons(['balanced','ward'])+'<details class="other-builds" '+(['farm','assassin'].includes(activeBuild())||$('build-tabs').querySelector('details[open]')?'open':'')+'><summary>Outras builds</summary><div>'+buildButtons(['farm','assassin'])+'</div></details>'
    : buildButtons(Object.keys(BUILDS[activeId()]));
  const labels=inFriends()?['Nível da main','Nível da única sub']:PERSONAL_IDS.map(id=>CLASS[id].label);
  const chars=currentLevels();
  $('stage-bar').innerHTML='<label><small>Etapa exibida</small><select id="stage" data-field="stage"><option value="-1">'+(inFriends()?'Níveis informados':'Seu personagem')+'</option>'+stages().map(([label],i)=>'<option value="'+i+'" '+(stage()===i?'selected':'')+'>'+e(label)+'</option>').join('')+'</select></label>'+
  labels.map((label,i)=>'<label class="level"><small>'+e(label)+'</small><input type="number" min="0" max="75" value="'+(inFriends()&&!chars[i]?'':chars[i])+'" placeholder="—" data-field="level" data-id="'+i+'" inputmode="numeric" aria-label="'+e(inFriends()?label:'Nível atual de '+label)+'"></label>').join('')+
  (stage()>=0?'<span class="meta">Simulação '+levels().map(l=>l||'—').join(' / ')+'</span>':'')+
  (inFriends()&&chars.some(l=>!l)?'<p class="level-note">Preencha os níveis que faltam. A escadinha usa o nível informado da sub e projeta apenas a evolução da main.</p>':'');
  $('budget').innerHTML=TITLES.map((title,g)=>{
    const marked=Math.min(ctx.actual[g],ctx.marks[g]||0);
    return '<div style="--tone:'+COLORS[g]+'"><small>'+e(title)+'</small><b>'+ctx.pool[g]+'</b><span>'+ctx.allocated[g]+' planejados · '+(ctx.pool[g]-ctx.allocated[g])+' livres</span><span>'+marked+' marcados · '+(ctx.actual[g]-marked)+' a marcar</span></div>';
  }).join('');
  document.querySelectorAll('[data-action=view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===state.view));
}
function irumiMilestones(rows, levelsNow){
  const projected=levelsNow.slice();
  const steps=[];
  for(const [slot,level] of [[1,50],[1,55],[0,70],[0,75]]){
    if(projected[slot]>=level)continue;
    projected[slot]=level;
    const [,category]=CATALOG.milestones.find(([milestone])=>milestone===level);
    const point=rows[category][budget(projected)[category]-1];
    steps.push({...point,label:(slot===0?'Spoiler ':'Paladin ')+level});
  }
  return steps;
}
function renderIrumiQuick(ctx){
  const container=$('irumi-quick');
  container.hidden=!isIrumi();
  if(!isIrumi())return;
  const current=ctx.p.flatMap((rows,category)=>tally(rows,ctx.actual[category]));
  const steps=irumiMilestones(ctx.p,currentLevels());
  const pointLabel=point=>e(nodeFor(point.id).name)+' <span>nv. '+point.rank+'</span>';
  const talentRows=points=>points.map(point=>{
    const node=nodeFor(point.id);
    return '<li><img src="'+node.icon+'" alt="" width="25" height="25"><span>'+pointLabel(point)+'</span></li>';
  }).join('');
  container.innerHTML='<div class="quick-summary"><p>'+e(build().summary)+'</p><a href="#dyes">Ver dyes e equipamento</a></div>'+
    '<div class="quick-columns"><section class="data-card"><h3>Talentos para colocar agora</h3><ul class="quick-list">'+talentRows(current)+'</ul></section>'+
    (steps.length?'<section class="data-card"><h3>Próximos marcos</h3><ul class="quick-list quick-milestones">'+steps.map(point=>'<li><b>'+e(point.label)+'</b><span>'+pointLabel(point)+'</span></li>').join('')+'</ul></section>':'')+'</div>';
}
function drawConnections(canvas,nodes,ctx){
  const drawing=canvas.getContext('2d');
  const box=canvas.getBoundingClientRect().width;
  if(!box)return;
  const dpr=window.devicePixelRatio||1;
  canvas.width=box*dpr; canvas.height=box*dpr;
  const scale=box/1550;
  drawing.setTransform(dpr*scale,0,0,dpr*scale,canvas.width/2,canvas.height/2);
  const meta=CATALOG.classes[activeId()];
  drawing.lineWidth=2;
  for(const r of [205,690,727]){
    drawing.strokeStyle=r===727?'#2a2b36':'#3c3b47';
    drawing.beginPath();drawing.arc(0,0,r,0,Math.PI*2);drawing.stroke();
  }
  meta.sections.forEach(([angle,span],g)=>{
    drawing.strokeStyle=COLORS[g]+'65';drawing.fillStyle=COLORS[g]+'0b';
    drawing.beginPath();drawing.arc(0,0,690,angle,angle+span);drawing.arc(0,0,205,angle+span,angle,true);drawing.closePath();drawing.fill();drawing.stroke();
    const pending=nodes.filter(n=>n.kind===TYPES[g]&&statusOf(n,ctx).projected>0);
    const connected=pending.splice(0,1);
    drawing.strokeStyle=COLORS[g]+'95';drawing.lineWidth=3;
    while(pending.length&&connected.length){
      let best=[Infinity,0,0];
      for(let i=0;i<connected.length;i++)for(let j=0;j<pending.length;j++){
        const d=(connected[i].x-pending[j].x)**2+(connected[i].y-pending[j].y)**2;
        if(d<best[0])best=[d,i,j];
      }
      const from=connected[best[1]],to=pending.splice(best[2],1)[0];
      drawing.beginPath();drawing.moveTo(from.x,from.y);drawing.lineTo(to.x,to.y);drawing.stroke();connected.push(to);
    }
  });
}
function renderTree(ctx){
  const cat=CATALOG.classes[activeId()], nodes=cat.nodes;
  function btn(n,map){
    const q=statusOf(n,ctx), first=q.hits[0]?.order;
    return '<button type="button" data-action="node" data-id="'+e(n.id)+'" class="'+(map?'node':'grid-icon')+' '+q.kind+'" aria-label="'+e(n.name+' · '+getNodeStatusText(q.kind)+(q.projected?' · nível '+q.projected:'')+(first?' · ordem '+first:''))+'" aria-pressed="'+(selected===n.id)+'" title="'+e(n.name+(first?' · ordem '+first:''))+'" '+(map?'style="left:'+((n.x/1550+.5)*100)+'%;top:'+((n.y/1550+.5)*100)+'%"':'')+'><img src="'+n.icon+'" alt="">'+(first?'<span class="badge">'+first+'</span>':'')+'</button>';
  }
  if(state.view==='grid'){
    $('tree').innerHTML='<div class="grid-tree">'+TYPES.map((t,g)=>'<section class="grid-sector" style="--tone:'+COLORS[g]+'"><h4>'+TITLES[g]+'</h4><div>'+nodes.filter(n=>n.kind===t).map(n=>btn(n,false)).join('')+'</div></section>').join('')+'</div>';
  }else{
    const captions=cat.sections.map(([a,span],g)=>{
      let mid=a+span/2;const x=50+Math.cos(mid)*47,y=50+Math.sin(mid)*47;
      return '<span class="map-label" style="left:'+x+'%;top:'+y+'%;--tone:'+COLORS[g]+'">'+(g===3?'Arc. Master':TITLES[g])+'</span>';
    }).join('');
    $('tree').innerHTML='<div class="map-shell"><div class="star-map"><canvas class="map-lines" id="map-lines" aria-hidden="true"></canvas><div class="map-center" aria-hidden="true"><img src="'+emblem(activeId())+'" alt=""></div>'+captions+nodes.map(n=>btn(n,true)).join('')+'</div></div>';
    drawConnections($('map-lines'),nodes,ctx);
  }
}
function renderBrief(){
  const b=build(); const c=currentClass();
  $('brief').innerHTML='<p class="eyebrow">'+e(b.tag)+'</p><h2>'+e(b.name)+'</h2><p>'+e(b.summary)+'</p>';
}
function renderInspector(ctx){
  if(!nodeFor(selected))selected=ctx.p[0][0].id;
  const n=nodeFor(selected),d=statusOf(n,ctx);
  const rank=Math.min(n.max,Math.max(1,inspectRank));
  const remaining=Math.max(0,ctx.actual[d.g]-(ctx.marks[d.g]||0));
  const isNext=d.hits.some(h=>h.order===(ctx.marks[d.g]||0)+1);
  const category=(n.category==='Attack'?'Ataque':n.category==='Defense'?'Defesa':'Utilidade');
  $('inspector').innerHTML='<div class="inspector-top"><img class="mini-icon" src="'+n.icon+'" alt=""><div><p class="eyebrow">'+e(TITLES[d.g])+' · '+category+'</p><h3 id="inspect-title">'+e(n.name)+'</h3></div></div>'+
    '<div class="facts">1 ponto por nível · máximo '+n.max+' · '+e(getNodeStatusText(d.kind))+'</div>'+
    (d.hits.length?'<div class="facts">Ordem '+d.hits.map(h=>h.order).join(' → ')+' da faixa · '+d.projected+'/'+n.max+' na etapa'+(d.current?' · '+d.current+' marcado(s)':'')+'</div>':'')+
    '<div class="effect-tabs" aria-label="Nível do talento">'+n.effects.map((_,i)=>'<button class="build-btn" data-action="rank" data-id="'+(i+1)+'" aria-pressed="'+(rank===i+1)+'">'+(i+1)+'</button>').join('')+'</div>'+
    '<p class="effect">'+e(n.effects[rank-1])+'</p>'+
    '<p>'+(d.hits.length?e(descriptionFor(n.id)):'Fora da rota de '+e(build().name)+'. Pode ser consultado como alternativa.')+'</p>'+
    (n.only?.length?'<p>Restrito a '+e(n.only.join(', '))+'.</p>':'')+
    (d.hits.length?'<div class="inspect-actions"><button class="save-btn" data-action="mark" data-id="'+d.g+'" '+(!remaining||!isNext?'disabled':'')+'>Marcar próximo</button><button class="subtle-btn" data-action="unmark" data-id="'+d.g+'" '+(!d.current||ctx.p[d.g][ctx.marks[d.g]-1]?.id!==selected?'disabled':'')+'>Desmarcar</button></div>':'');
}
function renderSlots(){
  const sl=slotData();
  const options=Object.entries(BUILDS[activeId()]);
  $('presets').innerHTML='<h3>Presets da classe</h3><p>Simulação local. Dois slots gratuitos por classe.</p>'+
  '<div class="slots">'+sl.builds.map((id,i)=>{
   const unlocked=sl.unlocked[i];
   return '<div class="slot '+(i===sl.active?'active':'')+'"><div><b>Slot '+(i+1)+(i===sl.active?' · ativo':'')+'</b><small>'+(i<2?'Gratuito':money.format(slotCost[i])+' Adena')+'</small>'+
   (unlocked?'<select data-field="slot" data-id="'+i+'" aria-label="Build do slot '+(i+1)+'"><option value="">Sem build</option>'+options.map(([x,b])=>'<option value="'+x+'" '+(id===x?'selected':'')+'>'+e(b.name)+'</option>').join('')+'</select>':'')+'</div>'+
   (unlocked?'<button data-action="activate" data-id="'+i+'" class="chip-button" '+(!id?'disabled':'')+'>Abrir</button>':'<button data-action="unlock" data-id="'+i+'" class="chip-button">Simular compra</button>')+'</div>';
  }).join('')+'</div><p class="notice">O jogo memoriza o preset ativo de cada classe. Edite e troque em zona de paz.</p>';
}
function fmtList(l,limit,cls){
  return tally(l,limit).map(x=>e(nodeFor(x.id,cls).name)+' <b>'+x.rank+'</b>').join(' · ')||'—';
}
function renderProgress(ctx){
  const projections=stages().map(([label,lv],i)=>({label,lv,i,pool:budget(lv)}));
  const routeColumns=TITLES.map((t,g)=>'<div class="data-card"><h3>'+t+'</h3><p>'+(ctx.marks[g]||0)+' marcados · '+ctx.actual[g]+' ganhos hoje</p><div class="rank-list">'+ctx.p[g].slice(0,ctx.endPool[g]).map((x,i)=>{
    const checked=i<(ctx.marks[g]||0),disabled=i>=ctx.actual[g]||(!checked&&i!==(ctx.marks[g]||0));
    return '<label class="check-row"><input type="checkbox" data-field="check" data-id="'+g+':'+i+'" '+(checked?'checked ':'')+(disabled?'disabled':'')+'><span><strong>'+x.order+'.</strong> '+e(nodeFor(x.id).name)+' '+x.rank+'/'+nodeFor(x.id).max+'</span></label>';
  }).join('')+'</div></div>').join('');
  $('progress').innerHTML='<p>Marque o que já aprendeu no jogo. A ordem reinicia em cada tipo de ponto. A etapa exibida muda a projeção, e os níveis editáveis definem o limite do checklist.</p>'+
   '<div class="scroll-table"><table><thead><tr><th>Marco</th><th>'+(inFriends()?'Main / sub':'Spoiler / Tank / SPH / PR')+'</th>'+TITLES.map(t=>'<th>'+t+'</th>').join('')+'<th>Total</th></tr></thead><tbody>'+
   projections.map(x=>'<tr><td><button data-action="stage" data-id="'+x.i+'" class="chip-button">'+e(x.label)+'</button></td><td>'+x.lv.map(n=>n||'—').join(' / ')+'</td>'+x.pool.map(y=>'<td>'+y+'</td>').join('')+'<td>'+sum(x.pool)+'</td></tr>').join('')+
   '</tbody></table></div><h3 style="margin:17px 0 8px">Distribuição na etapa · '+e(stageTitle())+'</h3><div class="scroll-table"><table><thead><tr><th>Faixa</th><th>Distribuição nesta etapa</th><th>Próximo ponto</th><th>'+(inFriends()?'Main no 75 · mesma sub':'Build completa')+'</th></tr></thead><tbody>'+
   TITLES.map((t,g)=>{
     const x=ctx.p[g].slice(0,ctx.endPool[g])[ctx.allocated[g]];
     return '<tr><td>'+t+'</td><td>'+fmtList(ctx.p[g],ctx.allocated[g],activeId())+'</td><td>'+(x?e(nodeFor(x.id).name)+' '+x.rank:'Completo')+'</td><td>'+fmtList(ctx.p[g],ctx.endPool[g],activeId())+'</td></tr>';
   }).join('')+'</tbody></table></div><h3 style="margin:18px 0 9px">Ordem completa por ponto</h3><div class="data-grid">'+routeColumns+'</div>';
}
function renderCompare(ctx){
  const all=BUILDS[activeId()], keys=Object.keys(all);
  const other=keys.includes(state.comparisons[activeId()])&&state.comparisons[activeId()]!==activeBuild()?state.comparisons[activeId()]:keys.find(x=>x!==activeBuild());
  const pair=[activeBuild(),other];
  $('comparison').innerHTML='<label class="compare-select">Comparar com <select data-field="compare" aria-label="Build para comparar">'+keys.filter(x=>x!==activeBuild()).map(x=>'<option value="'+x+'" '+(other===x?'selected':'')+'>'+e(all[x].name)+'</option>').join('')+'</select></label>'+
  '<div class="data-grid">'+pair.map(id=>{
    const b=all[id],p=PLANS[activeId()][id];
    return '<article class="data-card"><p class="eyebrow">'+e(b.tag)+'</p><h3>'+e(b.name)+'</h3><p>'+e(b.summary)+'</p><p><b>Vantagem.</b> '+e(b.strength)+'</p><p><b>Limite.</b> '+e(b.weak)+'</p><ul>'+TITLES.map((t,g)=>'<li><b>'+t+'</b> '+fmtList(p[g],ctx.pool[g],activeId())+'</li>').join('')+'</ul></article>';
  }).join('')+'</div><h3 style="margin:18px 0 7px">Qual preset usar</h3><div class="scroll-table"><table><thead><tr><th>Preset</th><th>Quando usar</th><th>Abrir</th></tr></thead><tbody>'+
  Object.entries(all).map(([id,b])=>'<tr><td>'+e(b.name)+'</td><td>'+e(b.summary)+'</td><td><button class="chip-button" data-action="build" data-id="'+id+'">Ver</button></td></tr>').join('')+'</tbody></table></div>';
}
function renderEquipment(){
  const b=build(),c=currentClass();
  const gearIcons=Object.entries(CATALOG.classes[activeId()].gear||{});
  const dyes=c.dyes?'<article id="dyes" class="data-card dyes-card"><h3>Dyes</h3>'+c.dyes.map(({name,symbols,detail})=>
    '<h4>'+e(name)+'</h4><ul>'+symbols.map(symbol=>'<li><code>'+e(symbol)+'</code></li>').join('')+'</ul><p>'+e(detail)+'</p>'
  ).join('')+'<p>'+sourceLinks(['dyes'])+'</p></article>':'';
  const skills=c.skills.map(([title,detail])=>{
    const skill=CATALOG.classes[activeId()].skills?.[title];
    return '<article class="data-card"><div class="gear-row">'+(skill?'<img class="mini-icon" alt="" src="'+skill+'">':'')+'<h3>'+e(title)+'</h3></div><p>'+e(detail)+'</p></article>';
  }).join('');
  $('equipment').innerHTML='<div class="data-grid"><article class="data-card"><p class="eyebrow">'+e(b.tag)+'</p><h3>'+e(b.name)+'</h3>'+
  b.gear.map(g=>{
    const art=gearIcons.filter(([label])=>g.includes(label));
    return '<div class="gear-row">'+(art.length?art.map(([label,src])=>'<img class="mini-icon" alt="'+e(label)+'" src="'+src+'">').join(''):'<span aria-hidden="true">◇</span>')+e(g)+'</div>';
  }).join('')+
  '<p><b>Rotação.</b> '+e(b.play)+'</p></article>'+dyes+(isIrumi()?'':skills)+'</div>'+
  (isIrumi()?'<details class="equipment-details"><summary>Habilidades e referências</summary><div class="data-grid">'+skills+'</div><p>'+sourceLinks(c.links)+'</p></details>':'<p class="notice">As indicações de equipamento são recomendações de uso. Confira exigência da grade, SA, raridade, enchant e disponibilidade no seu mundo.</p><p>'+sourceLinks(c.links)+'</p>');
}
function renderStrategy(){
  const nextRoutes=['Paladin 45 → 50 → 52 → 55. Ganhe um básico no 50, abra acesso à segunda sub no 52 e ganhe um ponto de arquétipo no 55.','Spellhowler 20 → 40 → 45 → 50 → 52. No 52, abra o Phantom Ranger. Dois slots novos até 40 somam dois pontos básicos.','Leve o Spoiler ao 70 para o primeiro Master e ao 75 para o primeiro Master Rogue. Se já estiver jogando a main diariamente, pode antecipar esses marcos.','Leve cada sub a 60 para completar os básicos do slot. No 65 fecha o segundo ponto de arquétipo, no 70 entra Master e no 75 entra Master de arquétipo.'];
  $('strategy').innerHTML='<div class="data-grid"><article class="data-card"><h3>Ordem sugerida</h3><ol>'+nextRoutes.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol><p>'+sourceLinks(['sub','talent'])+'</p></article>'+
  '<article class="data-card"><h3>Presets para começar</h3><ul><li><b>Spoiler.</b> PvP com dual blunt e Farm são os dois gratuitos. Assassino e Anti-magos podem ocupar os slots extras.</li><li><b>Paladin.</b> Defensivo e Agressivo nos dois gratuitos.</li><li><b>Spellhowler e Phantom Ranger.</b> Farm e PvP equilibrado gratuitos. Burst no slot 3 quando justificar o gasto.</li></ul></article>'+
  '<article class="data-card"><h3>Um total por personagem</h3><p>Todos recebem o saldo completo. Os ranks e os slots salvos são independentes por classe. Bless the Body e Magic Barrier servem a várias classes, mas cada uma aprende sua própria versão do preset. O arquétipo da classe ativa determina as escolhas.</p><p>Slots 3 e 4 são desbloqueados separadamente por classe. O patch lista 500 mil e 5 milhões de Adena. Rebaixar ranks já salvos pode ter custo ao confirmar. '+sourceLinks(['patch','talent'])+'</p></article>'+
  '<article class="data-card"><h3>Manter seu Paladin</h3><p>Eu manteria o Tank 45 atual. Já investiu nele e ele complementa o grupo com Royal Sacrifice e Shield of Faith, conforme o nível. Se você ainda estivesse fazendo a escolha e quisesse utilidade ofensiva de controle, avaliaria Shillien Knight. A rota do planner é para Paladin. A troca preserva pontos já obtidos no slot, mas reinicia os presets da sub trocada. '+sourceLinks(['paladin','shillien','talent'])+'</p></article></div>';
}
function renderSources(){
  $('sources').innerHTML='<p>A disposição do mapa segue as coordenadas do planejador web oficial. As linhas unem as seleções da mesma faixa para leitura visual. Os ranks dependem do tipo de ponto e das condições listadas no talento. '+(inFriends()?'O saldo desta aba considera apenas a main e a sub informada. As builds recomendadas são para a main.':'O preset inicial supõe as outras duas subs ainda fechadas. O saldo completo de 32 pressupõe os quatro slots no 75.')+'</p><div class="source-grid">'+fullSources(Object.keys(SOURCES))+'</div>';
}
function renderLayout(){
  const shouldFocus=isIrumi();
  const main=$('inicio');
  if(main.classList.contains('irumi-layout')===shouldFocus)return;
  main.classList.toggle('irumi-layout',shouldFocus);
  $('talent-details').open=!shouldFocus;
  $('guide-details').open=!shouldFocus;
}
function revealGuide(hash){
  if(['#progressao','#comparar','#estrategia','#fontes'].includes(hash))$('guide-details').open=true;
}
function render(){
 const ctx=stageContext();
 if(!nodeFor(selected))selected=ctx.p[0][0].id;
 renderLayout();renderHero();renderStage(ctx);renderIrumiQuick(ctx);renderTree(ctx);renderBrief();renderInspector(ctx);renderSlots();renderProgress(ctx);renderCompare(ctx);renderEquipment();if(!inFriends())renderStrategy();renderSources();
}
let toastTimer;
function toast(message){
 clearTimeout(toastTimer);$('toast').textContent=message;
 toastTimer=setTimeout(()=>{$('toast').textContent='';},3400);
}
function mark(g,n){
 const max=stageContext().actual[g];
 const arr=checks().slice();
 arr[g]=Math.max(0,Math.min(n,max,plan()[g].length));
 state.checked[key()]=arr;
}
function setBuild(value){
 if(!BUILDS[activeId()][value])return;
 state.building[activeId()]=value;
 selected=plan()[0][0].id;inspectRank=1;
}
function syncSharePath(){
  window.history.replaceState(null,'',inFriends()?sharePath():'#inicio');
}
function openSharedBuild(){
  const [,id,preset]=window.location.hash.split('/');
  if(!window.location.hash.startsWith('#amigos'))return false;
  if(window.location.hash!=='#amigos'&&!FRIENDS[id])return false;
  state.scope='friends';
  if(FRIENDS[id])state.friendId=id;
  if(BUILDS[activeId()][preset])setBuild(preset);
  else {selected='';inspectRank=1;}
  return true;
}
async function copyShareLink(){
  const base=window.location.protocol==='file:'
    ? 'https://guusfelix2015.github.io/lu4-build-planner/'
    : window.location.href;
  const url=new URL(sharePath(),base).href;
  try {
    await navigator.clipboard.writeText(url);
    toast('Link da build copiado.');
  } catch {
    const target=$('share-fallback');
    target.innerHTML='<input class="share-url" type="url" readonly aria-label="Link da build" value="'+e(url)+'">';
    target.hidden=false;
    target.firstElementChild.select();
  }
}
function end(restore){
 setStorage();render();
 if(restore){
   const el=[...document.querySelectorAll(restore.tag)].find(el=>el.dataset.action===restore.action&&el.dataset.id===restore.id);
   el?.focus({preventScroll:true});
 }
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(link)revealGuide(link.hash);
  const b=event.target.closest('button[data-action]');
  if(!b||b.disabled)return;
  const id=b.dataset.id,a=b.dataset.action;
  switch(a){
    case 'scope': state.scope=id;selected='';inspectRank=1;syncSharePath();break;
    case 'class': {
      if(inFriends()){state.friendId=id;syncSharePath();}
      else state.classId=id;
      selected='';inspectRank=1;break;
    }
    case 'build':setBuild(id);if(inFriends())syncSharePath();break;
    case 'share':copyShareLink();return;
    case 'view':state.view=id;break;
    case 'node':{
      selected=id;
      const d=statusOf(nodeFor(id),stageContext());
      inspectRank=d.current||d.projected||1;
      if(matchMedia('(max-width: 790px)').matches&&event.detail>0)$('inspector').scrollIntoView({block:'nearest'});
      break;
    }
    case 'rank': inspectRank=Number(id);break;
    case 'mark': mark(Number(id),(checks()[Number(id)]||0)+1);break;
    case 'unmark': mark(Number(id),(checks()[Number(id)]||0)-1);break;
    case 'stage': selectStage(Number(id));break;
    case 'activate': {const sl=slotData();sl.active=Number(id);setBuild(sl.builds[sl.active]);if(inFriends())syncSharePath();toast('Slot '+(sl.active+1)+' aberto no planner.');break;}
    case 'unlock': {const sl=slotData(),i=Number(id);sl.unlocked[i]=true;sl.builds[i]=currentClass().slots[i]||'';toast('Slot '+(i+1)+' desbloqueado na simulação.');break;}
    default:return;
  }
  end(document.activeElement===b?{tag:'button[data-action]',action:a,id}:null);
});
document.addEventListener('change', event=>{
  const el=event.target, id=el.dataset.id;
  switch(el.dataset.field){
    case 'stage':selectStage(Number(el.value));break;
    case 'level':{
      const friend=inFriends();
      const values=currentLevels().slice();
      values[Number(id)]=int(el.value);
      if(friend)state.friendLevels[activeId()]=values;
      else state.levels=values;
      selectStage(-1);
      const now=budget(values);
      for(const [key,marks] of Object.entries(state.checked)){
        const [cls]=key.split(':');
        if(friend?cls===activeId():PERSONAL_IDS.includes(cls))state.checked[key]=marks.map((n,i)=>Math.min(n,now[i]));
      }
      if(!friend&&((values[2]>0&&values[1]<52)||(values[3]>0&&values[2]<52)))toast('Confira a liberação da próxima sub no nível 52 da anterior.');
      break;
    }
    case 'compare':state.comparisons[activeId()]=el.value;break;
    case 'slot':{const sl=slotData();sl.builds[Number(id)]=el.value;break;}
    case 'check':{
      const [g,i]=id.split(':').map(Number);mark(g,el.checked?i+1:i);break;
    }
    default:return;
  }
  end();
});
let resize;
window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{const map=$('map-lines');if(map)drawConnections(map,CATALOG.classes[activeId()].nodes,stageContext());},70);});
window.addEventListener('hashchange',()=>{
  if(openSharedBuild())end();
  else revealGuide(window.location.hash);
});
$('talent-details').addEventListener('toggle',()=>{
  if($('talent-details').open)renderTree(stageContext());
});
openSharedBuild();
render();
revealGuide(window.location.hash);
