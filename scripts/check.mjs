import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const read = name => readFileSync(new URL('../src/'+name, import.meta.url), 'utf8');
const catalog = JSON.parse(read('catalog.json'));
const context = vm.createContext({CATALOG:catalog,localStorage:{getItem:()=>null}});
const model = read('app.js').split('function renderHero()')[0];
vm.runInContext([read('builds.js'),read('friends.js'),model].join('\n'),context);
const run = expr => JSON.parse(JSON.stringify(vm.runInContext(expr,context)));

test('50, 55, 70 e 75 dão pontos apenas na categoria correspondente',()=>{
  assert.deepEqual(run('budget([67,45,0,0])'),[6,2,0,0]);
  assert.deepEqual(run('budget([67,50,0,0])'),[7,2,0,0]);
  assert.deepEqual(run('budget([67,55,0,0])'),[7,3,0,0]);
  assert.deepEqual(run('budget([70,55,0,0])'),[7,3,1,0]);
  assert.deepEqual(run('budget([75,75,75,75])'),[16,8,4,4]);
});
test('20 builds usam talentos do arquétipo e respeitam os limites de rank',()=>{
  assert.equal(run('Object.values(PLANS).flatMap(x=>Object.keys(x)).length'),20);
  for (const c of Object.values(catalog.classes)) {
    assert.equal(c.nodes.length,78);
    assert.equal(new Set(c.nodes.map(n=>n.id)).size,78);
    assert.ok(c.nodes.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)&&n.max===n.effects.length));
  }
  assert.ok(run('Object.values(PLANS).every(group=>Object.values(group).every(plan=>plan.every((l,g)=>l.length===LIMITS[g])))'));
});
test('as etapas planejadas não antecipam a próxima subclass',()=>{
  assert.ok(run('STEPS.every(([,lv])=>(!lv[2]||lv[1]>=52)&&(!lv[3]||lv[2]>=52))'));
});
test('os presets atuais preservam a prioridade e o orçamento verificados',()=>{
  const result=run('PLANS.bountyhunter.balanced.slice(0,2).map((p,g)=>tally(p,[6,2][g]).map(x=>[x.id,x.rank]))');
  assert.deepEqual(result,[
    [['basic_bless_the_body',3],['basic_magic_barrier',3]],[['rogue_tricks_of_the_trade',2]]
  ]);
});

test('Skoll usa os pontos do Gladiador 72, sem gastar o saldo do Irumi',()=>{
  assert.deepEqual(run('budget([72,0])'),[4,2,1,0]);
  assert.equal(run('nodeFor(PLANS.gladiator.mass[2][0].id,"gladiator").name'),'Master Area Control');
  assert.deepEqual(run('(() => {state.scope="friends";state.friendId="gladiator";state.friendLevels.gladiator=[72,45];return stageContext().pool;})()'),[6,2,1,0]);
  assert.deepEqual(run('(() => {state.scope="personal";return stageContext().pool;})()'),[6,2,0,0]);
});


test('Irumi preserva as marcações que continuam na ordem do plano PvP',()=>{
  const saved={checked:{'bountyhunter:balanced':[6,2,2,1],'bountyhunter:farm':[5,1,1,0]}};
  const migrated=vm.createContext({CATALOG:catalog,localStorage:{getItem:()=>JSON.stringify(saved)}});
  vm.runInContext([read('builds.js'),read('friends.js'),model].join('\n'),migrated);
  const checked=JSON.parse(vm.runInContext('JSON.stringify(state.checked)',migrated));
  assert.deepEqual(checked,{'bountyhunter:balanced':[3,2,1,1],'bountyhunter:farm':[5,1,1,0]});
});

test('Collector’s Guard mantém a duração e a exigência de arma do patch 21',()=>{
  const node=catalog.classes.bountyhunter.nodes.find(n=>n.id==='rogue_master_collectors_guard');
  assert.match(node.effects[0],/8 sec/);
  assert.match(node.effects[0],/Keep a blunt or dual blunt equipped/);
});
