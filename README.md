# Exposição digital de comunicadores indígenas da COIAB

Site estático em português do Brasil para descobrir textos, vídeos e áudios. O acervo editorial reúne 28 trabalhos da Formação de Comunicadores e Comunicadoras Indígenas da COIAB. A publicação é gerada pelo GitHub Pages com GitHub Actions.

[Visitar Narrativas da Amazônia Indígena](https://bwstefano.github.io/encontro-coiab/)

## Abrir no computador

Use Node 24 e npm. Esta entrega foi verificada com Node 24.14.0 e npm 11.9.0.

```sh
npm ci
npm run dev
```

O servidor informa o endereço no terminal. Para conferir exatamente os arquivos estáticos gerados:

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

[Feed local](http://127.0.0.1:4321/) · [Trabalho individual](http://127.0.0.1:4321/trabalhos/um-intervalo-de-escuta/) · [Sobre o projeto](http://127.0.0.1:4321/sobre/)

Por padrão a demonstração contém 13 trabalhos fictícios e usa lotes de seis. O feed sorteia a ordem a cada entrada ou recarga. Voltar pelo histórico recupera a sequência. As mídias sintéticas servem para testar as interações da demonstração.

## Incluir ou editar um trabalho

1. Confirme autoria, território publicável, uso da mídia e créditos com a equipe editorial. Guarde originais e registros de autorização fora da distribuição.
2. Para ensaiar localmente, crie um Markdown em `exemplos/trabalhos/` e coloque os derivados em `exemplos/public/`. Para o acervo editorial crie a ficha em `src/content/trabalhos/` e use `public/media/` para os derivados **liberados**. O build editorial usa exclusivamente essas raízes de conteúdo e de arquivos públicos.
3. Use uma ficha por obra. Mantenha `id` e `slug` estáveis. Informe título, descrição e formato. Inclua os autores e a localização quando confirmados. Na ausência do campo, a interface mostra “Autoria em revisão” ou “Território em revisão”. `published: true` inclui a obra no acervo selecionado. Um rascunho pode conter apenas ID e slug, com publicação desligada. Guarde a mídia de rascunhos fora da pasta pública.
4. Escreva o artigo no corpo Markdown. Imagens editoriais e links internos no corpo usam caminhos a partir da raiz do site, por exemplo `![Descrição](/media/imagens/foto.webp)`. Use `figure` e `figcaption` quando houver legenda editorial. Uma foto indicada em `cover` com `coverAlt` aparece na listagem. Nos cartões de texto, ela preenche a moldura 16:9 e pode receber `coverPosition` com `top`, `center` ou `bottom` para orientar o recorte. Quando essa foto também integra o corpo de um texto, a página individual a mostra no corpo. Na ficha, os caminhos são relativos à pasta pública, como `media/videos/obra.mp4`. URLs HTTPS externas também são aceitas.
5. Execute o build do acervo escolhido, abra o cartão e a página individual. Corrija os diagnósticos de campos, duplicatas ou referências. Incluir um trabalho dispensa alterações nos componentes.

| Formato | Exemplo editável | Particularidades |
| --- | --- | --- |
| Texto | [Antes da primeira pergunta](exemplos/trabalhos/antes-da-primeira-pergunta.md) | Linha fina em `description`, corpo completo em Markdown e fotografia opcional |
| Vídeo | [Travessia ao entardecer](exemplos/trabalhos/travessia-ao-entardecer.md) | `media`, duração em segundos, proporção opcional, capa com texto alternativo e legendas WebVTT |
| Áudio | [Um intervalo de escuta](exemplos/trabalhos/um-intervalo-de-escuta.md) | `media`, duração, onda opcional e transcrição em texto ou objeto `{href: "media/transcricoes/obra.html"}` |

O schema completo e as regras editoriais estão na [especificação](docs/SPECIFICATION.md). A página estática de cada trabalho usa `/trabalhos/<slug>/`. O título do cartão abre esse endereço. “Continuar lendo” expande o texto no próprio feed. Na grade, textos e transcrições extensos têm rolagem interna. No celular de uma coluna e na página individual, a leitura segue a rolagem da página. Para escrever uma transcrição em vários parágrafos no Markdown, use o campo YAML `transcript: |-` e separe os parágrafos com uma linha em branco. A [ficha de áudio narrado](exemplos/trabalhos/o-tempo-entre-notas.md) e o [texto em duas vozes](exemplos/trabalhos/uma-pauta-em-duas-vozes.md) exemplificam conteúdo de 2.500 caracteres.

## Configuração e acervo editorial

Edite [site.json](src/config/site.json) para mudar nome, descrição, identidade visual, links, lote, parâmetros de visibilidade, domínio e caminho base. Ao preparar o acervo definitivo, informe os derivados institucionais liberados, incluindo `identity.social`, a imagem de compartilhamento para obras sem capa. O [texto institucional](src/config/sobre.md) alimenta o modal e a página Sobre.

| Variável de build | Uso |
| --- | --- |
| `COIAB_ACERVO` | `demonstracao` por padrão. `publicacao` lê somente a coleção editorial e a pasta `public/`. |
| `COIAB_ORIGEM` | Origem absoluta sem barra final, como `https://exposicao.exemplo.org`. Sobrescreve `origin`. |
| `COIAB_BASE` | `/` para domínio próprio ou, por exemplo, `/encontro-coiab/` para Pages. Sobrescreve `base`. |
| `COIAB_SAIDA` | Destino do build. Padrão `dist/`. |

```sh
COIAB_ACERVO=publicacao COIAB_BASE=/encontro-coiab/ COIAB_ORIGEM=https://exemplo.invalid npm run build
```

Para compor o acervo editorial, reúna cada texto ou mídia com seu título, linha fina, autoria e território conforme a grafia autorizada, créditos e indicação de quais arquivos podem ser publicados. Anexe legendas, transcrição e capa, quando disponíveis. Registre lacunas de acessibilidade na revisão de cada obra. No build de demonstração, as ilustrações de referência e os derivados locais são lidos de `exemplos/public/estudo/`. O build verifica referências no HTML e recusa arquivos públicos órfãos. O conteúdo essencial e a página Sobre também podem ser lidos com JavaScript desativado.

## Estatísticas e privacidade

A página [Sobre, na seção Privacidade](http://127.0.0.1:4321/sobre/#privacidade), e o modal institucional oferecem o mesmo controle. É possível registrar a oposição mesmo quando a edição está com a medição desligada.

Os três campos em `analytics` de [site.json](src/config/site.json) controlam a integração. Para uma publicação cuja coleta tenha sido autorizada, informe o ID do fluxo em `measurementId`, a origem HTTPS exata em `allowedOrigin` e `enabled: true`. O valor de `allowedOrigin` não inclui o subdiretório nem a barra final. Gere novamente o build editorial. Para desligar a coleta no site, use `enabled: false` e redistribua o build. A configuração pública limita a medição à origem HTTPS do GitHub Pages da exposição.

A propriedade precisa da configuração manual de retenção, compartilhamento, medição otimizada e dimensões de evento descrita no [plano de privacidade](docs/PRIVACY.md). O mesmo documento registra a avaliação necessária para decidir sobre cookies e transferências internacionais.

Com Google Chrome instalado, `npm run test:analytics` gera cópias temporárias na raiz de testes, prepara um acervo fictício isolado em subdiretório e intercepta todas as requisições do navegador. A dependência de desenvolvimento `playwright-core` executa o teste de múltiplas abas, cookies, bloqueio de armazenamento, eventos e mídia sem instalar bibliotecas no site. A suíte funciona sem conta do Google.

## Preparar mídia

Gere derivados antes do build e escute ou assista ao resultado. O script preserva arquivos de saída existentes. Use nomes distintos de entrada e saída.

```sh
sh scripts/preparar-midia.sh video original.mov trabalho.mp4
sh scripts/preparar-midia.sh audio original.wav trabalho.mp3
sh scripts/preparar-midia.sh capa trabalho.mp4 capa.webp
node scripts/onda.mjs trabalho.mp3
```

O FFmpeg prepara H.264/AAC com início rápido, MP3 ou capa WebP. A extração da capa usa `cwebp` se o FFmpeg local não tiver o codificador WebP. A última instrução imprime a lista para o campo `waveform` no Markdown. Uma faixa sem essa lista usa o controle temporal convencional. O build não exige FFmpeg.

## Validar e publicar

```sh
npm run check
npm run test:build
npm run test:analytics
npm run build
```

O [ensaio de build](scripts/testar-build.mjs) usa uma cópia temporária e testa conteúdos válidos e inválidos, demonstração, produção, rascunhos e caminhos com prefixo. O [registro de testes](docs/TESTING.md) inclui o roteiro de navegador e os resultados.

Com a prévia da demonstração em `127.0.0.1:4321` e o Google Chrome instalado, o [ensaio de navegação](scripts/testar-navegacao.cjs) verifica os lotes, o retorno pelo histórico, os players, o compartilhamento e a alternativa sem JavaScript.

```sh
npx --yes --package @playwright/cli playwright-cli -s=coiab open http://127.0.0.1:4321/ --browser=chrome
npx --yes --package @playwright/cli playwright-cli -s=coiab run-code --filename=scripts/testar-navegacao.cjs
```

O [workflow de Pages](.github/workflows/pages.yml) valida pushes e pull requests. A publicação foi separada em dois jobs adicionais. Após configurar **Settings → Pages → GitHub Actions**, execute o workflow **Validar e publicar a exposição** na branch `main` com a opção `publicar`. O fluxo obtém a origem e a base a partir do Pages e publica a saída editorial com as obras liberadas.

## Manutenção e recuperação

1. Para corrigir uma ficha, edite seu Markdown e os derivados correspondentes. Preserve o endereço permanente da obra. Para retirá-la, defina `published: false`, retire da pasta pública os arquivos usados exclusivamente por ela e confira a saída após um novo build.
2. Antes de publicar um lote, gere o acervo editorial em uma pasta temporária, com a origem e a base de destino. Compare as rotas e mídias com a relação autorizada. Confira a autoria, a régua, os créditos, a prévia de compartilhamento e a disponibilidade de legendas e transcrições. A mídia deve manter a grafia e os créditos autorizados após a remoção dos metadados técnicos desnecessários.
3. Na publicação autorizada, registre a revisão do código, as versões de Node e npm, a origem, a base, o estado do GA4 e a execução do workflow. Guarde uma cópia do pacote validado com acesso da equipe. Use o histórico do Git para recuperar a fonte e a cópia do pacote para conferir os bytes enviados.
4. Para recuperar uma versão, use uma cópia local da revisão aprovada, instale as dependências com `npm ci` e gere novamente o acervo com a mesma configuração. Compare os arquivos com o pacote guardado, por exemplo com `diff -qr`. Confira também se as permissões de uso das obras continuam vigentes. Se houve retirada de material, prepare a recuperação com as exclusões atualizadas.
5. Com a versão de recuperação revisada e autorizada na branch padrão, execute o mesmo workflow manual de publicação. No endereço público, confira o início, Sobre, uma obra de cada formato disponível e os respectivos links de compartilhamento. Valide reprodução e busca temporal em uma mídia real. Uma requisição com `curl -H 'Range: bytes=0-1023' -D - -o /dev/null URL_DA_MIDIA` deve retornar `206` e o intervalo correspondente em `Content-Range`.

Para conferir o volume de uma distribuição local, `find dist -type f -exec wc -c {} +` lista os tamanhos em bytes, e `du -sh dist` mostra o espaço em disco. Compare o pacote completo com a meta de planejamento de 500 MB e com os limites de hospedagem. Quando houver repositório, `git count-objects -vH` mostra o volume dos objetos e pacotes Git, inclusive revisões anteriores de vídeos. [Limites do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

[Roadmap e aprovações](docs/ROADMAP.md) · [Decisões](docs/DECISIONS.md) · [Privacidade](docs/PRIVACY.md) · [Orientações de manutenção](AGENTS.md)
