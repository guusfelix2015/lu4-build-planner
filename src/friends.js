const FRIENDS = {
  bladedancer: {nick:'Bailarino', level:0},
  bishop: {nick:'Kesinha', level:0},
  overlord: {nick:'Ojuara', level:0},
  gladiator: {nick:'Skoll', level:72}
};

Object.assign(SOURCES,{
  bladedancer:['Wiki LU4 · Bladedancer','https://mw2.wiki/lu4-gamma/class/34-bladedancer/all'],
  bishop:['Wiki LU4 · Bishop','https://masterwork.wiki/lu4/class/16-bishop/all'],
  overlord:['Wiki LU4 · Overlord','https://mw2.wiki/lu4-gamma/class/51'],
  gladiator:['Wiki LU4 · Gladiator','https://mw2.wiki/lu4-b-w-c/class/2-gladiator/all']
});

Object.assign(CLASS,{
  bladedancer:{label:'Bladedancer',full:'Bailarino · Bladedancer',branch:'Bard',color:'#b6a1e9',headline:'Mantenha os ritmos e cubra a entrada da party.',
    role:'Bailarino tem um preset de suporte para mass PvP e uma opção de pressão com dual swords.',slots:['support','pressure'],
    skills:[['Rhythm of Defence','Use conforme a pressão do grupo. O talento Warding Harmony cria uma defesa adicional contra AoE ao ativar esse ritmo.'],['Hex e Power Break','Dissonant Training melhora a aplicação e amplia o alcance dos debuffs direcionados listados pelo catálogo.'],['Deadly Strike','É o gatilho de Battle Crescendo com dual swords ou dual blunt, se o talento estiver aprendido.']],links:['bladedancer','talent']},
  bishop:{label:'Bishop',full:'Kesinha · Bishop',branch:'Healer',color:'#e7bf80',headline:'Cure de uma posição que você consegue manter.',
    role:'Kesinha tem uma build de cura para mass PvP e outra para sobreviver sob foco.',slots:['healing','survival'],
    skills:[['Major Heal e Greater Battle Heal','Healing Reach melhora o alcance de curas direcionadas listadas pelo talento. Restorative Study melhora o poder de cura que você aplica.'],['Cleanse','Quando aprender Protective Touch, Cleanse ganha alcance adicional e protege o alvo por uma janela curta.'],['Posicionamento','Jogue perto o suficiente para curar e mantenha uma rota de fuga. Escolha a build defensiva se o foco estiver interrompendo sua rotação.']],links:['bishop','talent']},
  overlord:{label:'Overlord',full:'Ojuara · Overlord',branch:'Enchanter',color:'#88c5a4',headline:'Proteja a party e controle o espaço.',
    role:'Ojuara tem uma build de controle para mass PvP e outra para lutas prolongadas, com foco em MP.',slots:['control','sustain'],
    skills:[['Seal of Binding e Seal of Slow','Use os seals na chamada da party. Lasting Curse beneficia duração de debuffs e raio dos debuffs em área.'],['Arcane Shelter','Use antes de uma troca de AoE. A proteção tem condições de party e tempo de espera descritas no talento.'],['Robe e MP','Warding Vestments depende de robe. Measured Casting economiza MP das skills ao longo da rotação.']],links:['overlord','talent']},
  gladiator:{label:'Gladiador',full:'Skoll · Gladiador',branch:'Warrior',color:'#ef9c7a',headline:'Entre com cargas prontas e escolha a janela.',
    role:'Skoll começa no nível 72 informado. Use a build Mass para trocas em área ou Burst para focar um alvo no PT x PT.',slots:['mass','burst'],
    skills:[['Sonic Focus e Sonic Rage','Prepare cargas para a rotação de skills Sonic. Combat Technique aumenta o dano das skills físicas com dual swords.'],['Rush','Rush Barrier protege a entrada depois de liberar o Master Warrior. Extended Rush ajuda quando alcance de entrada é o gargalo.'],['Pressão em área','Area Control aumenta o raio das skills em área e reduz dano recebido de AoE. No burst, Critical Attack fortalece os críticos das skills físicas.']],links:['gladiator','talent']}
});

Object.assign(BUILDS,{
  bladedancer:{
    support:make('Suporte no mass','Heavy + dual swords','Sustente os ritmos e os debuffs enquanto acompanha a linha de frente.','Menor gasto de MP com ritmos e resistência em heavy.','Menos dano pessoal que o preset de pressão.',['Heavy para ativar Marcher’s Guard','Dual swords para manter a opção de pressão do kit','Joias de M. Def. se houver muito dano mágico'],'Renove os ritmos na chamada do grupo. Abra a janela de debuff quando a party puder aproveitar.',
      [['bless_the_body',3],['rhythm_clarity',3],['magic_barrier',2],['debuff',3],['fighting_spirit',3],['wind_walk',2]],
      [['swift_reprise',3],['marchers_guard',3],['dissonant_training',2]],
      ['area_control','vitality','conservation','magic_protection'],['sheltering_chorus','warding_harmony','resonant_reach','battle_canticle']),
    pressure:make('Pressão no PT x PT','Heavy + dual swords','Combine debuffs direcionados e uma janela de ataque com dual swords.','Melhora Hex, pressão com Deadly Strike e contribuição ofensiva da party.','Prioriza dano e debuff antes da economia de MP.',['Dual swords para Twin Verse e Battle Crescendo','Heavy para aguentar trocas de perto'],'Aplique Hex antes da janela de ataque. Use Deadly Strike para acionar Battle Crescendo quando aprendido.',
      [['bless_the_body',3],['debuff',3],['skill_focus',2],['skill_power',3],['rhythm_clarity',3],['fighting_spirit',2]],
      [['dissonant_training',3],['twin_verse',3],['swift_reprise',2]],
      ['critical_attack','vitality','precision','area_control'],['battle_crescendo','battle_canticle','dissonant_entry','sheltering_chorus'])
  },
  bishop:{
    healing:make('Cura no mass','Robe + cura em grupo','Prioriza ficar vivo, manter a frequência de cura e proteger aliados com Cleanse.','Cura consistente com velocidade de conjuração e alcance na progressão.','Sujeito a foco direto e desgaste de MP.',['Robe com velocidade de conjuração','Arma mágica com Acumen, quando disponível','Joias defensivas para sobreviver ao foco'],'Mantenha cobertura para sua party. Use Cleanse quando o debuff estiver impedindo o aliado de agir.',
      [['bless_the_body',3],['acumen',3],['magical_clarity',2],['magic_barrier',3],['concentration',3],['mana_recovery',2]],
      [['restorative_study',3],['healing_reach',3],['clinical_pacing',2]],
      ['area_control','conservation','vitality','composure'],['protective_touch','unwavering_faith','inner_purity','reviving_grace']),
    survival:make('Sob foco','Robe + defesa','Use quando a party inimiga estiver abrindo em você e sua cura parar na primeira troca.','HP, defesa mágica e resistências a controle.','Alcance e poder de cura chegam mais tarde.',['Robe para Cloth Guard, se armar contra melee','Arma de Acumen e joias defensivas'],'Comece em cobertura. Reserve Cleanse e o reposicionamento para a janela de controle inimiga.',
      [['bless_the_body',3],['magic_barrier',3],['acumen',2],['will_fortitude',3],['concentration',3],['magical_clarity',2]],
      [['unbroken_prayer',3],['cloth_guard',3],['spell_shelter',2]],
      ['vitality','composure','magic_protection','area_control'],['unwavering_faith','inner_purity','protective_touch','reviving_grace'])
  },
  overlord:{
    control:make('Controle no mass','Robe + debuffs','Use seals para travar a entrada e proteção de AoE na troca organizada.','Boa base de HP e debuffs com progressão de raio e proteção coletiva.','A rotação custa MP em lutas prolongadas.',['Robe com cast e defesa mágica','Arma mágica com Acumen, quando disponível','Joias para resistir ao foco ao entrar'],'Entre junto da frontline e aplique os seals na chamada. Quando disponível, use Arcane Shelter para cobrir o dano de AoE.',
      [['bless_the_body',3],['debuff',3],['acumen',2],['magical_clarity',3],['magic_barrier',3],['fighting_spirit',2]],
      [['ritual_fluency',3],['warding_vestments',3],['hex_inscription',2]],
      ['area_control','vitality','binding_arts','conservation'],['arcane_shelter','lasting_curse','malefic_reach','benediction_reach']),
    sustain:make('Luta prolongada','Robe + economia de MP','Use quando os combates duram e o MP acaba antes da última rotação de buffs e debuffs.','Economiza MP nos casts desde o começo.','HP e consistência de debuffs chegam mais tarde.',['Robe voltada para cast e reserva de MP','Arma mágica com Acumen e joias de defesa'],'Gaste MP nas janelas do grupo e mantenha os buffs importantes para a próxima entrada.',
      [['magical_clarity',3],['bless_the_body',3],['debuff',2],['acumen',3],['mana_recovery',3],['magic_barrier',2]],
      [['measured_casting',3],['ritual_fluency',3],['warding_vestments',2]],
      ['conservation','mana','vitality','area_control'],['lasting_curse','arcane_shelter','lasting_blessing','benediction_reach'])
  },
  gladiator:{
    mass:make('Mass PvP','Heavy + dual swords','Use a primeira troca para causar dano de skills em área e sair vivo para a próxima rotação.','HP, dano físico de skill e proteção contra AoE no primeiro Master.','O raio ampliado tem pouco valor em uma troca isolada.',['Dual swords para Combat Technique','Heavy. Priorize defesa para sustentar a entrada'],'Carregue antes de entrar. Use as skills em área no grupo inimigo quando a party chamar o foco.',
      [['bless_the_body',3],['skill_focus',3],['fighting_spirit',2],['skill_power',3],['magic_barrier',3],['physical_clarity',2]],
      [['combat_technique',3],['battle_readiness',3],['extended_rush',2]],
      ['area_control','vitality','critical_attack','precision'],['rush_barrier','guard_break','indomitable','tenacity']),
    burst:make('Burst no PT x PT','Heavy + dual swords','Concentre suas skills Sonic e seus críticos no alvo escolhido pela party.','Críticos físicos mais fortes e rotação ofensiva mais rápida.','Menos proteção contra pressão de área no primeiro Master.',['Dual swords da sua faixa de equipamento','Heavy para manter resistência na aproximação'],'Prepare as cargas. Quando o grupo abrir a janela, concentre as skills no alvo marcado.',
      [['skill_focus',3],['bless_the_body',3],['skill_power',2],['fighting_spirit',3],['physical_clarity',3],['magic_barrier',2]],
      [['combat_technique',3],['combat_tempo',3],['battle_readiness',2]],
      ['critical_attack','precision','vitality','area_control'],['rush_barrier','follow_through','guard_break','clean_break'])
  }
});
