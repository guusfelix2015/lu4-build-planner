const SOURCES = {
  talent: ['Catálogo e FAQ de talentos', 'https://mw5.community/topic/220894-talent-system-%E2%80%94-new-possibilities-for-your-character/?comment=3135880&do=findComment'],
  patch: ['Patch #20 · 14/12/2026', 'https://mw5.community/topic/220887-patchnote-141226-liberta-ultimata-alpha-1-global-update-20/'],
  roguePatch: ['Patch #21 · mudanças de Rogue', 'https://mw5.community/topic/220927-patchnote-211226-liberta-ultimata-alpha-1-global-update-21/'],
  map: ['Planejador oficial · posições e ícones', 'https://lu4.org/talent_system'],
  sub: ['Wiki LU4 · subclasses', 'https://mw2.wiki/lu4-b-w-c/posts/post/800-sub-class-on-lu4'],
  sets: ['Wiki LU4 · bônus de sets', 'https://masterwork.wiki/lu4/posts/post/558-cba-grade-sets-upgrades'],
  dyes: ['Wiki LU4 · guia de dyes', 'https://masterwork.wiki/lu4/posts/post/328'],
  aSets: ['Patch LU4 · equipamento A-grade', 'https://mw5.community/topic/218948-patchnote-060726-liberta-ultimata-alpha-1-gamma-update-4/?comment=3102822&do=findComment'],
  dual: ['Wiki LU4 · adagas e blunts duplas', 'https://mw2.wiki/lu4-gamma/posts/post/561-dual-daggers-and-blunts'],
  weapons: ['Wiki LU4 · armas', 'https://mw2.wiki/lu4-gamma/posts/post/793-all-weapon-types'],
  blows: ['Wiki LU4 · dano de skills físicas e Blows', 'https://mw2.wiki/lu4-gamma/posts/post/146-game-mechanics-physical-skills-damage'],
  bountyhunter: ['Wiki LU4 · Bounty Hunter', 'https://mw2.wiki/lu4-gamma/class/55-bountyhunter/all'],
  paladin: ['Wiki LU4 · Paladin', 'https://mw2.wiki/lu4-gamma/class/5-paladin/all'],
  shillien: ['Wiki LU4 · Shillien Knight', 'https://mw2.wiki/lu4-gamma/class/33-shillienknight/all'],
  spellhowler: ['Wiki LU4 · Spellhowler', 'https://mw2.wiki/lu4-gamma/class/40-spellhowler'],
  phantomranger: ['Wiki LU4 · Phantom Ranger', 'https://wikipedia1.mw2.wiki/lu4-gamma/posts/post/749-3-in-1-phantom-ranger-profession-quest'],
  mechanics: ['Fórum LU4 · skills e mecânicas das classes', 'https://mw5.community/topic/214831-lu4-skills-and-mechanics/'],
  vortex: ['Wiki LU4 · Vortex', 'https://mw2.wiki/lu4-gamma/posts/post/591-skills-vortex']
};
const START = [67,45,0,0];
const STEPS = [
  ['Agora', START], ['Tank 55', [67,55,0,0]], ['Duas novas subs', [67,55,52,40]],
  ['Primeiro Master', [70,55,52,40]], ['Primeiro Master de arquétipo', [75,55,52,40]],
  ['Todas no 65+', [75,65,65,65]], ['Todas no 70+', [75,70,70,70]], ['Build completa', [75,75,75,75]]
];
const CLASS = {
  bountyhunter:{label:'Spoiler', full:'Bounty Hunter / Fortune Seeker', branch:'Rogue', color:'#eab46e', headline:'Tallum Heavy + dual blunt B HP', slots:['balanced','farm','assassin','ward'],
    dyes:[{
      name:'Comece com +2 STR',
      symbols:['+2 STR / −2 CON'],
      detail:'Use se ainda toma muito dano de magos ou morre antes da segunda rotação no mass. Você ganha ataque físico com uma perda menor de HP e CP.'
    },{
      name:'Aumente para +4 STR',
      symbols:['+4 STR / −4 CON'],
      detail:'Troque para esta dye quando já aguenta o foco com a Tallum Heavy e a dual blunt B HP, e quer mais pressão. As duas opções preservam DEX. Use só uma delas para começar.'
    }],
    skills:[['Crushing Strike','Ataque físico em área que reduz defesas e resistência a stun. Com blunt ou dual blunt, pode ativar Collector’s Guard quando o talento estiver aprendido.'],['Spoil / Sweeper','Spoil prepara o monstro e Sweeper recolhe os itens extras. Avalie o farm por itens por tempo, consumo e interrupções.'],['Hide / Backstab','Use Hide para escolher o ângulo. Backstab é um Blow pelas costas. Surgical Aim melhora a chance de acertar Blows.'],['Collector’s Experience / Potential Ability','Collector’s Experience favorece o kit de blunt. Potential Ability favorece dagger com light. Para Blows, avalie DEX, acerto e posicionamento.']],
    links:['bountyhunter','blows','sets','aSets','dual','weapons','roguePatch']},
  paladin:{label:'Paladin', full:'Tank · Paladin', branch:'Knight', color:'#77cac1', headline:'Segure a entrada e proteja a party.', role:'Seu Tank 45 usa Heavy, escudo e arma de uma mão nos dois presets.', slots:['defense','offense'],
    dyes:[{
      name:'Linha de frente',
      symbols:['+4 WIT / −4 INT', '+4 DEX / −4 STR', '+4 CON / −4 STR'],
      detail:'Compre WIT primeiro para acelerar as skills que usam cast. DEX ajuda na mobilidade e no bloqueio com escudo. CON aumenta HP e CP.'
    }],
    skills:[['Aggression / Aura of Hate','Ferramentas de pressão e proteção. Stand Firm concede mitigação ao usar essas habilidades quando elas estiverem disponíveis.'],['Ultimate Defence','Cooldown defensivo. Renewed Resolve adiciona recuperação de HP e remove um debuff quando disparado pelas skills listadas no talento.'],['Royal Sacrifice / Shield of Faith','Gatilhos de Royal Aegis. Sacrifice precisa ser usado em outro membro da party. Confira aquisição da skill na sua classe antes de contar com o gatilho.'],['Atributos','CON e mitigação são prioridades do preset defensivo. STR é uma opção para o agressivo. Preserve os requisitos de Heavy e escudo descritos nos talentos.']],
    links:['paladin','shillien','sets','aSets']},
  spellhowler:{label:'Spellhowler', full:'Spellhowler / Storm Screamer', branch:'Wizard', color:'#b7a6fa', headline:'Abra a janela de dano. Preserve a distância.', role:'Sub planejada. Programe os talentos agora e aplique o preset depois de desbloquear a classe.', slots:['farm','balanced','burst'],
    dyes:[{
      name:'PvP equilibrado · recomendado',
      symbols:['+4 WIT / −4 MEN', '+4 CON / −4 STR'],
      detail:'Compre WIT primeiro para ganhar velocidade de cast. CON aumenta HP e CP. Deixe a terceira vaga livre enquanto testa sua sobrevivência contra magos.'
    },{
      name:'Terceira dye · DEX para mobilidade',
      symbols:['+4 DEX / −4 STR'],
      detail:'Vale quando você perde lutas por ficar fora de posição ou por ter dificuldade de abrir distância. Aumenta a velocidade de movimento e, com a dye de CON, soma −8 STR.'
    },{
      name:'Terceira dye · INT para burst',
      symbols:['+4 INT / −4 MEN'],
      detail:'Vale quando você consegue manter posição e precisa de mais dano para fechar o combo. INT aumenta o ataque mágico. Com a dye de WIT, soma −8 MEN e reduz defesa mágica, MP máximo e regeneração de MP.'
    }],
    skills:[['Hurricane / Wind Vortex','Hurricane é a pressão single-target. Quando Wind Vortex e Vortex Resonance estiverem disponíveis, use Vortex antes de Hurricane para aproveitar a janela do talento.'],['Tempest','Use contra alvos agrupados. Mass Sorcery aumenta potência de AoE. Cataclysm trabalha o alcance das skills que lista.'],['Body to Mind / Shadow Flare','Body to Mind troca HP por MP. Arcane Replenishment usa Shadow Flare como gatilho para recuperar MP por dano mágico single-target durante sua janela.'],['Atributos','INT para pressão mágica e WIT para conjuração. Nas builds de PvP, preserve HP e considere joias e resistência para conseguir completar a rotação.']],
    links:['spellhowler','vortex','mechanics','sets','aSets','weapons']},
  phantomranger:{label:'Phantom Ranger', full:'Phantom Ranger / Ghost Sentinel', branch:'Archer', color:'#aacd79', headline:'Crie distância e puna a exposição.', role:'Sub planejada. Os presets partem de Bow + Light e ajustam a distância, pressão e reposicionamento.', slots:['farm','balanced','burst'],
    skills:[['Dead Eye','Cheque o custo de mobilidade no tooltip do seu nível. Use em janelas em que a posição e a proteção do grupo permitem manter pressão.'],['Stun Shot / Fatal Counter','Use o stun para abrir a janela de dano. Fatal Counter é uma ferramenta situacional. Evite se expor só para preparar a janela de HP.'],['Swift Rift / Mark of Hunter','Rift Guard e Focused Mark dependem das habilidades listadas e do equipamento exigido. Confira os níveis de aquisição e a disponibilidade no seu mundo.'],['Atributos','DEX e STR são candidatos para a build de arco. Preserve CON se a sua limitação for sobreviver a dives. Defina o ajuste depois de comparar dano e sobrevivência no mesmo cenário.']],
    links:['phantomranger','mechanics','sets','aSets','weapons']}
};

const make=(name,tag,summary,strength,weak,gear,play,g,a,m,x)=>({name,tag,summary,strength,weak,gear,play,order:[g,a,m,x]});
const BUILDS = {
 bountyhunter:{
  balanced:make('PvP · dual blunt','Tallum Heavy + dual blunt B HP','Sua build principal para mass e briga de spot. Prioriza HP e defesa mágica nos básicos, com consistência de acerto no arquétipo.','Sobrevive melhor à entrada e mantém acesso ao controle.','Precisa fechar distância. A chance de aplicar stun ainda depende da resistência do alvo.',['Tallum Heavy + dual blunt B com HP','Use as melhores joias de defesa mágica disponíveis para o seu nível'], 'Entre com Blazing Boost quando a party acompanhar. Use Crushing Strike para enfraquecer o alvo e Hammer Crush na janela de controle. Depois de liberar Collector’s Guard, mantenha a dual blunt equipada durante o bônus.',
   [['bless_the_body',3],['magic_barrier',3],['debuff',3],['fighting_spirit',3],['body_fortitude',3],['wind_walk',1]],
   [['tricks_of_the_trade',3],['combat_readiness',3],['stay_on_target',2]],
   ['vitality','area_control','physical_arts','magic_protection'],['collectors_guard','slip_the_net','tactical_entry','evasive_resolve']),
  farm:make('Farm / PvE','Blunt · rotação','Mais ciclos de Spoil e Sweeper por sessão. Prioriza dano a monstros e custo de MP para manter a rotação.','Dano constante em PvE e economia de MP.','Os principais multiplicadores de PvE perdem valor em luta contra players.',['Use sua Ice Storm Hammer +4 Focus com Tallum Heavy','Dual blunt com Majestic Heavy é uma rota futura, se o ganho real compensar','Compare kills e itens por minuto com o custo de shots'], 'Use Spoil antes da morte do mob. Ajuste o tamanho do pull pelo consumo e tempo de recuperação.',
   [['hunter',3],['physical_clarity',3],['skill_power',3],['bless_the_body',3],['skill_focus',3],['mana_recovery',1]],
   [['combat_readiness',3],['frontal_technique',3],['tricks_of_the_trade',2]],
   ['conservation','area_control','critical_attack','vitality'],['dungeon_stalker','collectors_guard','tactical_entry','slip_the_net']),
  assassin:make('Assassino','Light + dagger','PT x PT e flanco. Escolha um alvo e concentre Hide, posicionamento e Blows na mesma janela.','Abertura, consistência dos Blows e mobilidade.','A pressão cai quando perde o flanco ou fica exposto depois do combo.',['Doom Light + Demon’s Dagger (seu setup)','Nightmare Light como upgrade defensivo contra magia, Sleep e Hold','Avalie DEX e crítico com Blows testados de costas'], 'Acione Hide quando conseguir converter em ataque. Procure as costas antes de investir seus golpes principais.',
   [['bless_the_body',3],['haste',3],['wind_walk',3],['death_whisper',3],['fighting_spirit',3],['skill_power',1]],
   [['surgical_aim',3],['rear_technique',3],['fleet_footwork',2]],
   ['critical_attack','precision','dexterity','evasion'],['opening_gambit','tactical_entry','slip_the_net','re_entry']),
  ward:make('Anti-magos','Heavy + blunt','Especialização para mass com foco mágico. Defenda a entrada, preserve o HP e mantenha acesso ao seu controle físico.','Mitigação mágica e proteção quando inicia com Crushing Strike.','Menor investimento em aplicação de debuffs no início.',['Tallum Heavy ou Majestic Heavy + blunt / dual blunt','Priorize as melhores joias de M. Def. que estiverem disponíveis','Escolha o set pelo controle que mais interrompe sua entrada'], 'Troque para este preset em zona de paz antes de enfrentar composição de magos.',
   [['bless_the_body',3],['magic_barrier',3],['fighting_spirit',3],['critical_defense',3],['spirit_fortitude',3],['will_fortitude',1]],
   [['combat_readiness',3],['stay_on_target',3],['tricks_of_the_trade',2]],
   ['magic_protection','area_control','vitality','critical_resist'],['collectors_guard','slip_the_net','tactical_entry','evasive_resolve'])
 },
 paladin:{
  defense:make('Tank defensivo','Heavy + escudo','Segure a linha de frente, reduza pressão no grupo e sobreviva até a próxima rotação defensiva.','HP, M. Def. e mitigação em combate próximo.','Pouco investimento em dano e dependência de posição para Close Guard.',['Heavy + uma mão + escudo','Avalie Dark Crystal Heavy contra paralisia/medusa ou Majestic Heavy contra stun','Priorize joias de proteção e atributos defensivos'], 'Use Aggression e Aura of Hate conforme a pressão. Reserve proteção de grupo para o momento de foco.',
   [['bless_the_body',3],['magic_barrier',3],['shield',3],['prayer',3],['critical_defense',3],['bless_shield',1]],
   [['close_guard',3],['reliable_block',3],['weapon_ward',2]],
   ['vitality','area_control','magic_protection','fortification'],['stand_firm','royal_aegis','renewed_resolve','enduring_oath']),
  offense:make('Tank agressivo','Pressão com escudo','Entre para controlar, use skills ofensivas com escudo e preserve uma base de HP.','Pressão com skills e recargas de controle.','Mitigação inicial menor que a do perfil defensivo.',['Heavy + sword ou blunt de uma mão + escudo','Majestic Heavy é candidato A-grade para ataque e resistência a stun','Mantenha escudo para ativar Battle Arts'], 'Pressione durante janelas de habilidade, depois volte à posição de proteção.',
   [['bless_the_body',3],['skill_focus',3],['skill_power',3],['debuff',3],['fighting_spirit',3],['magic_barrier',1]],
   [['battle_arts',3],['battle_drill',3],['coercive_training',2]],
   ['critical_attack','vitality','physical_arts','precision'],['shield_reprisal','stand_firm','shield_advance','royal_aegis'])
 },
 spellhowler:{
  farm:make('Farm / PvE','Pressão e MP','Sustente séries de casts. Comece com dano a monstros e economia de MP; depois reforce rotações em área.','Boa sustentação nas lutas repetidas.','O bônus Hunter é exclusivo contra monstros.',['Robe de conjuração como Dark Crystal Robe na faixa A','Arma mágica e SA Acumen se disponível no item escolhido','Priorize INT e WIT conforme número de casts por kill'], 'Use Hurricane em alvo isolado e Tempest em grupos que consegue controlar. Gerencie o HP usado para recuperar MP.',
   [['hunter',3],['magical_clarity',3],['empower',3],['acumen',3],['mana_recovery',3],['bless_the_body',1]],
   [['focused_sorcery',3],['mass_sorcery',3],['measured_sorcery',2]],
   ['conservation','mana','intelligence','area_control'],['arcane_replenishment','cataclysm','vortex_resonance','blink']),
  burst:make('PvP / Burst','Vortex + Hurricane','Prepare a janela de Wind Vortex e converta em dano single-target.','Potência e crítico mágico para encurtar a janela de eliminação.','Requer espaço para conjurar e coordenação com controle aliado.',['Robe com conjuração, como Dark Crystal Robe','Arma mágica com SA Acumen conforme a ficha','Valorize INT e WIT sem desmontar o HP necessário no seu grupo'], 'Posicione, use Wind Vortex e siga com Hurricane quando tiver as skills. Guarde Blink para reposicionar.',
   [['empower',3],['spell_focus',3],['spell_power',3],['acumen',3],['bless_the_body',3],['targeting_practice',1]],
   [['focused_sorcery',3],['hex_reach',3],['measured_sorcery',2]],
   ['intelligence','critical_attack','wit','composure'],['vortex_resonance','blink','hex_discipline','break_the_seal']),
  balanced:make('PvP equilibrado','Cast + mobilidade','Ganhe HP e velocidade de conjuração para manter pressão enquanto se reposiciona.','Boa base defensiva com alcance de debuff.','Menos dano imediato do que o preset Burst.',['Dark Crystal Robe como referência A-grade','Arma mágica com utilidade de cast e joias de defesa','Preserve CON se o foco inimigo interromper todas as suas rotações'], 'Use o alcance do Hex Reach para preparar a troca. Use Blink para reposicionar depois da pressão.',
   [['bless_the_body',3],['acumen',3],['magic_barrier',3],['empower',3],['concentration',3],['wind_walk',1]],
   [['hex_reach',3],['mental_resolve',3],['focused_sorcery',2]],
   ['vitality','composure','area_control','magic_protection'],['blink','arcane_momentum','vortex_resonance','break_the_seal'])
 },
 phantomranger:{
  farm:make('Farm / PvE','Bow + Light','Mate alvos à distância com autohits e skills. Priorize rendimento e MP entre ciclos.','Dano direto contra monstros e bom uso de distância.','O alcance real do spot determina a frequência do bônus de Long-Range Training.',['Arco físico da sua grade · Soul Bow é um candidato A-grade','Light com bônus físicos · Doom Light na faixa B','Prefira mobs que permitam manter distância de tiro'], 'Inicie de longe, use ataques básicos entre skills e aproveite Mana Draw quando estiver desbloqueado.',
   [['hunter',3],['focus',3],['haste',3],['death_whisper',3],['physical_clarity',3],['bless_the_body',1]],
   [['long_range_training',3],['sightline',3],['field_readiness',2]],
   ['critical_attack','dexterity','conservation','vitality'],['mana_draw','wide_volley','trajectory','long_range_guard']),
  burst:make('PvP / Burst','Bow + crítico','Pressione alvos expostos com crítico, alcance e preparação rápida de skills.','Dano de abertura em posição protegida.','Pode perder o bônus de distância quando um melee fecha o espaço.',['Arco físico da sua grade · Soul Bow na faixa A','Majestic Light quando o objetivo for dano de arco e resistência a stun','Use DEX/STR conforme o balanço entre crítico, dano e HP'], 'Comece posicionado. Aplique Mark of Hunter quando disponível e concentre o dano dentro da janela de Focused Mark.',
   [['focus',3],['death_whisper',3],['skill_focus',3],['might',3],['haste',3],['bless_the_body',1]],
   [['long_range_training',3],['quick_release',3],['field_readiness',2]],
   ['critical_attack','precision','dexterity','strength'],['focused_mark','trajectory','crippling_arrows','rift_guard']),
  balanced:make('PvP equilibrado','Bow + mobilidade','Preserve espaço contra melee ou magos. Mantenha o arco ativo enquanto protege a rota de fuga.','HP, mobilidade e alcance dos tiros normais.','Burst imediato menor que o preset ofensivo.',['Majestic Light como rota de arco A-grade','Nightmare Light como alternativa quando Sleep e Hold dominam a luta','Arco e joias voltados ao seu gargalo real'], 'Recuar enquanto corre ativa os bônus de Light selecionados. Use Swift Rift se disponível quando começar a receber pressão.',
   [['bless_the_body',3],['wind_walk',3],['focus',3],['magic_barrier',3],['fighting_spirit',3],['critical_defense',1]],
   [['kiting_discipline',3],['sightline',3],['suppressive_training',2]],
   ['vitality','magic_protection','precision','critical_attack'],['rift_guard','trajectory','long_range_guard','escape_instinct'])
 }
};
