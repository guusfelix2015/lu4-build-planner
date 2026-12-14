# Grimório LU4

Planner pessoal de talentos para Spoiler, Paladin, Spellhowler e Phantom Ranger. O ponto de partida é Spoiler 67, Paladin 45 e duas subclasses planejadas. As 20 propostas usam o catálogo do LU4 Alpha 1, patch #20 de 14/12/2026.

## Abrir

Abra **`index.html`** em um navegador. O arquivo inclui o catálogo, os ícones e a aplicação e pode ser hospedado em um serviço de páginas estáticas. O progresso fica no armazenamento local do navegador e origin usados. Ao mudar de dispositivo ou de endereço, configure os níveis e o checklist novamente.

- Em **Builds dos amigos**, veja as classes principais de Bailarino (Bladedancer), Kesinha (Bishop), Ojuara (Overlord) e Skoll (Gladiador). Cada perfil aceita o nível da main e de uma sub e oferece um link direto para cada build.
- Em **Talentos**, escolha classe, build e etapa. O mapa usa as posições oficiais do planejador web. A grade oferece uma visão compacta.
- Em **Progressão**, use os níveis editáveis para refletir o personagem real. A escolha de etapa projeta saldos e ranks.
- O checklist registra aquisições locais por classe e build. Os slots simulam acesso e seleção de presets. A compra e o salvamento no jogo são feitos na interface do LU4.
- O bloco **Fontes e escopo** linka as fichas e regras consultadas.

## Editar e testar

O projeto usa HTML, CSS e JavaScript. O Node.js é necessário apenas para regenerar o HTML ou rodar os testes.

```sh
npm run build
npm test
```

- `src/builds.js` mantém as 12 rotas do Irumi, seus ranks, equipamentos, marcos e referências.
- `src/friends.js` mantém as oito rotas dos amigos.
- `src/catalog.json` guarda o recorte de 78 nós por classe, os efeitos por rank, as restrições de classe e as coordenadas calculadas pelo planejador oficial.
- `src/app.js` calcula os pontos por tipo, limita o checklist e controla presets, comparação e mapa.
- `scripts/build.mjs` empacota os arquivos e os ícones em um HTML autônomo.

## Publicar no seu Git

O repositório local usa a branch `main`. Depois de criar um remoto vazio na sua conta, associe a URL e publique.

```sh
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

O conteúdo inicial da página é a raiz do projeto. Para publicação estática, configure a pasta raiz da branch `main` como origem.

## Fontes e autoria

As recomendações e a interface deste guia são independentes. Os ícones, os emblemas, os nomes e os dados de talentos usados como referência são do [planejador oficial do LU4](https://lu4.org/talent_system). Os efeitos do catálogo aparecem no inglês do cliente consultado. A orientação e a interface estão em português. Os traços entre talentos ilustram as seleções por faixa, seguindo a lógica visual do planejador. Para as regras, consulte também o [anúncio oficial de talentos](https://mw5.community/topic/220894-talent-system-%E2%80%94-new-possibilities-for-your-character/?comment=3135880&do=findComment) e o [patch #20](https://mw5.community/topic/220887-patchnote-141226-liberta-ultimata-alpha-1-global-update-20/).
