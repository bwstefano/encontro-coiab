# Especificação da exposição digital

**Planejamento aprovado em 28/11/2026.** Esta especificação orienta a construção de uma exposição multimídia estática da COIAB. Os parâmetros numéricos de interação são propostas a testar no protótipo.

## 1. Experiência editorial

Ao abrir a exposição, a pessoa encontra trabalhos de comunicadores indígenas em uma sequência sem hierarquia editorial. Pode descobrir trabalhos de todos os formatos, ler, ouvir, assistir ou compartilhar um endereço permanente. Cada publicação identifica o formato por texto e ícone, destaca autoria e indicação territorial e traz título, apresentação e créditos pertinentes. A interface é em português do Brasil. O total de trabalhos é calculado a partir da coleção publicada.

Ficam fora do escopo curtidas, comentários, cadastro, login, seguidores, perfis e índice de autores, busca, rankings, recomendações, publicidade, notificações, sistema multilíngue, CMS e painel. A arquitetura exclui backend, banco de dados, frameworks de interface, Tailwind, bibliotecas de players, GTM, HLS e hospedagem externa inicial das mídias.

## 2. Identidade encontrada nos materiais

Inventário da pasta local `Materiais gráficos/`. Os nomes abaixo preservam a grafia dos arquivos entregues. Dimensões em pixels. A leitura combina inspeção visual das composições e verificação dos arquivos.

| Original | Dimensões | Leitura e uso previsto |
| --- | --- | --- |
| `92-DESCANSO-DE-TELA-ENCONTRO-DE-COMUNICADRORES.png` | 1920 × 1080 | Peça opaca com fundo creme, faixa marrom com linhas em zigue-zague no topo, onça, título, créditos e faixa ilustrada na base. Referência de composição e de relação entre os elementos. |
| `ENCONTRO-DE-COMUNICADRORES.png` | 1328 × 542 | Assinatura horizontal transparente com onça pintada, chamada em caixa alta e subtítulo. Usar a assinatura inteira e assegurar que a apresentação também possa ser lida em HTML. |
| `BARRA DE LOGOS ENCONTRO DE COM.png` | 8000 × 1071 | Régua transparente em duas linhas. Preservar as quatro categorias, as associações, a ordem e as proporções. Há detalhes pequenos para a largura de um celular. |
| `COIAB VERDE (1).png` | 1181 × 1181 | Marca verde com fundo transparente e denominação por extenso em arco. Variante institucional para fundo claro. |
| `Logo COIAB - PRETA 2021.png` | 1181 × 1181 | Variante preta transparente. Avaliar o contraste no fundo escolhido. |
| `COIAB LOGO BRANCA-02.png` | 4655 × 4500 | Variante branca transparente com margem interna. Avaliar sobre fundo escuro e preparar exportação proporcional ao uso. |
| `WhatsApp Video 2026-11-28 at 11.15.47.mp4` | 1024 × 576 | Vinheta completa com entrada da onça sobre a arte do encontro, título e régua já compostos. Duração de 17,10 s, H.264 a 30 quadros/s, trilha AAC estéreo, vídeo sem canal alfa. |

A assinatura identifica a **Formação de Comunicadores e Comunicadoras Indígenas da COIAB** com o subtítulo **Comunicação Indígena, Direitos Territoriais e Narrativas da Amazônia Indígena**. O título editorial da exposição aguarda definição.

Na régua, **Realização** reúne o bloco COIAB e suas siglas e a Rede de Comunicadores Indígenas COIAB. **Projeto** reúne Redes Indígenas da Amazônia e Garantindo os Direitos Territoriais dos Povos Indígenas da Amazônia Brasileira. **Apoio** reúne Fundo Amazônia, BNDES, The Nature Conservancy Brasil, Podáali e Tenure Facility. **Parceiros** identifica Pulitzer Center. Esta leitura orienta o protótipo. A transcrição pública, as siglas, os créditos e os links devem ser conferidos pela equipe responsável.

| Amostra observada | Onde aparece | Implicação para o design |
| --- | --- | --- |
| `#FCF8F0` e `#6E534A` | Fundo e marrom predominantes do descanso de tela | Marrom sobre creme alcança contraste de 6,61:1 em cores planas. Candidato para texto corrido. |
| `#F8AF3B` e `#130A03` | Pelagem e manchas da onça na assinatura | Escuro sobre amarelo alcança 10,43:1. Amarelo sobre creme alcança 1,77:1 e pede outro tratamento para informações essenciais. |
| `#298E43` | Verde predominante na marca avulsa da COIAB | Sobre creme alcança 3,93:1. Preservar a marca e escolher outra combinação para texto pequeno. |

As amostras foram extraídas dos PNGs e medem os pares indicados. A paleta normativa, a tipografia licenciada, arquivos vetoriais e grafismos avulsos não acompanham a entrega. O lettering já incorporado à assinatura deve ser preservado. Para o primeiro estudo, recomenda-se tipografia de sistema para leitura. Os sete arquivos somam 4,59 MB, dos quais 2,52 MB correspondem à vinheta.

### Validação visual na Fase 1

Comparar pelo menos duas direções com exemplos de texto, áudio e vídeo lado a lado em celular e desktop. Uma pode partir do fundo creme, da coluna de leitura e de intervenções gráficas nas margens. Outra pode usar planos de cor e composições assimétricas entre publicações de igual destaque. Ambas devem permitir chegar rapidamente ao primeiro trabalho. O responsável escolhe a direção antes da construção do protótipo completo.

O responsável escolheu a primeira referência como base mobile e solicitou comparar os dois desktops. No estudo em grade, a abertura panorâmica conduz a três cartões e os controles ficam acima da coleção. A coluna central usa uma faixa lateral verde com a apresentação, texto com serifa na coluna de leitura e controles em uma lateral própria. Abaixo de 721 px, as duas rotas compartilham a composição mobile. Título e amostras editoriais têm caráter provisório. Os trechos ilustrados dos layouts recebidos são insumos locais de direção de arte. Após a comparação, o responsável escolheu a grade. O protótipo da direção selecionada destaca título e linha fina nos textos sem foto e usa uma onda medida do arquivo de áudio. A identidade final dependerá de ativos aprovados para publicação.

Para o celular, testar a régua intacta com créditos equivalentes em texto na página Sobre. Uma versão empilhada oficial pode substituir essa solução mediante autorização. Para a onça, usar inicialmente a assinatura estática. Se a vinheta for escolhida, prever reprodução pontual com pausa, som por ação explícita e alternativa estática com movimento reduzido. Uma onça animada independente depende de um elemento isolado autorizado.

## 3. Estrutura e conteúdo

Astro gerará HTML estático com coleções de conteúdo validadas no build. CSS nativo controla a apresentação. JavaScript nativo aprimora navegação e reprodução onde houver suporte. O texto institucional abastece tanto a página quanto o modal. A estrutura abaixo é prevista para a implementação. [Coleções de conteúdo do Astro](https://docs.astro.build/en/guides/content-collections/)

| Caminho previsto | Responsabilidade |
| --- | --- |
| `src/content.config.ts`, `src/content/trabalhos/*.md` | Schema e coleção editorial |
| `src/config/site.json`, `src/config/sobre.md` | Configuração, referências de identidade, informações institucionais, links e créditos |
| `src/pages/`, `src/components/`, `src/styles/` | Rotas, marcação reutilizável, comportamento de interface e estilos |
| `public/media/{videos,audios,imagens,legendas}/` | Somente mídias preparadas e liberadas para o artefato correspondente |
| `public/identidade-visual/` | Apenas derivados de identidade aprovados para distribuição |
| `scripts/`, `.github/workflows/` | Preparação opcional com FFmpeg, validação e geração/publicação separadas |
| `docs/` | Especificação, decisões, roadmap, privacidade e resultados dos testes |

### Contrato dos arquivos Markdown

| Campo | Regra proposta |
| --- | --- |
| `id`, `slug` | Strings únicas, estáveis e independentes da sequência. ID neutro e slug em minúsculas, números e hífens. Evitar nomes pessoais e detalhes territoriais no endereço. Preservar URLs já distribuídas. |
| `title`, `description` | Obrigatórios para publicar. Descrição editorial curta para cartão e compartilhamento. |
| `authors` | Quando informada, lista não vazia com nomes autorizados, individuais ou coletivos, na grafia e ordem fornecidas. A ausência do campo exibe “Autoria em revisão”. |
| `location`, `people` | Indicação territorial manual. A ausência de `location` exibe “Território em revisão”. Povo opcional, apenas se informado e autorizado. |
| `format` | Um de `texto`, `video`, `audio`. Os rótulos da interface levam acentos. |
| `cover`, `coverAlt`, `coverPosition` | Capa opcional, preferível para vídeo. Exigir descrição alternativa quando houver imagem informativa. No cartão de texto, a capa preenche a moldura 16:9. O campo opcional `coverPosition` aceita `top`, `center` ou `bottom` para alinhar o recorte vertical. O padrão é centralizado. Quando a mesma foto integra o corpo de um texto, a página individual a apresenta no corpo. Sem capa, usar tratamento gráfico de formato e imagem institucional de compartilhamento aprovada. |
| `media`, `duration` | Obrigatórios para áudio e vídeo. Referência local relativa à base ou URL HTTPS, duração em segundos inteiros positivos. Mostrar minutos e segundos na interface. Conferir com a mídia preparada. |
| `captions`, `transcript` | Opcionais. Legendas WebVTT para vídeo. Transcrição em texto ou referência a documento acessível. Registrar ausências na revisão editorial. |
| `credits`, `published` | Créditos adicionais quando aplicáveis. Booleano de publicação com padrão `false`. A equipe libera o trabalho após revisão de todos os materiais associados. |
| Corpo Markdown | Artigo completo obrigatório para texto. Permitir intertítulos, parágrafos, citações, imagens, legendas e links. Em áudio e vídeo, pode complementar a apresentação. |

Validar campos condicionais para trabalhos publicáveis, IDs e slugs duplicados, formatos de URL, referências locais e coerência entre mídia e formato. Erros devem indicar arquivo, campo e correção esperada. Rascunhos não geram rotas nem entradas no feed. Como a pasta `public/` é copiada no build, um arquivo privado não deve entrar nela, mesmo que o Markdown esteja em rascunho. Conferir a saída por lista de derivados liberados.

### Exemplos de preenchimento

Fichas fictícias apenas para documentar o contrato. As referências de mídia ilustram caminhos futuros.

```markdown
---
id: demo-01
slug: demonstracao-texto
title: "Demonstração de texto"
description: "Trecho de demonstração para testar a leitura."
authors: ["Autoria fictícia A", "Autoria fictícia B"]
location: "Local fictício de demonstração"
format: texto
published: false
---
Parágrafo de demonstração do corpo do artigo.
```

```markdown
---
id: demo-02
slug: demonstracao-video
title: "Demonstração de vídeo"
description: "Exemplo fictício de ficha audiovisual."
authors: ["Autoria fictícia"]
location: "Local fictício de demonstração"
format: video
media: media/videos/demo-02.mp4
duration: 45
cover: media/imagens/demo-02.webp
coverAlt: "Formas geométricas usadas no vídeo de demonstração."
captions: media/legendas/demo-02.vtt
published: false
---
```

```markdown
---
id: demo-03
slug: demonstracao-audio
title: "Demonstração de áudio"
description: "Exemplo fictício de ficha sonora."
authors: ["Autoria fictícia"]
location: "Local fictício de demonstração"
format: audio
media: media/audios/demo-03.mp3
duration: 60
transcript: "Texto fictício usado para demonstrar a transcrição."
published: false
---
```

## 4. Páginas, navegação e reprodução

**Início.** Cabeçalho compacto com identidade e breve apresentação, acesso a Sobre, quatro filtros (Todos, Textos, Vídeos e Áudios), embaralhamento e progresso. O celular dedica sua largura aos trabalhos. No desktop, a direção selecionada apresenta os trabalhos em grade, com até três cartões por linha de acordo com o espaço disponível. O cartão mais alto determina a altura de sua linha. As bordas inferiores dos cartões ficam alinhadas, inclusive ao expandir ou recolher uma leitura. O fim da sequência apresenta mensagem, ação para reexplorar e régua completa.

**Sequência.** Em entrada nova ou recarga intencional, Fisher–Yates sobre todos os IDs publicados, sem pesos e sem repetição. Pode ocorrer coincidência legítima entre sequências. Começar em Todos, com seis itens por lote. Filtrar a sequência existente, preservando sua ordem e o conjunto global de explorados. Acrescentar lotes ao aproximar-se do fim por `IntersectionObserver`. Manter “Carregar mais” acionável por teclado e distinguir fim do filtro, filtro vazio e fim da exposição. Nunca reiniciar automaticamente. Sem JavaScript, entregar no HTML acesso a todos os endereços individuais, a Sobre e aos conteúdos completos nas rotas próprias.

**Progresso.** Contar um ID após pelo menos 1 segundo contínuo com a aba visível e pelo menos metade da menor altura entre o cartão e a área de leitura visível na tela. Descontar controles fixos que cubram conteúdo. Cancelar o tempo ao perder o limiar, trocar de filtro ou ocultar a aba. Isso admite cartões expandidos maiores que a tela. O indicador conta IDs únicos no conjunto completo, inclusive sob filtro. Chegar ao último lote indica que os itens foram apresentados. A conclusão da exploração exige que todos satisfaçam o critério.

**Embaralhar e voltar.** Novo embaralhamento explícito pausa todas as mídias, zera o progresso, mantém o filtro e retorna ao início do feed. Para Voltar/Avançar, aproveitar a restauração do navegador. Se necessário, associar à entrada do histórico uma cópia na sessão da sequência, IDs explorados, filtro, lotes e posição/âncora de rolagem. Restaurar após recompor os itens. Recarga explícita cria nova sequência. Tratar armazenamento indisponível e conteúdo removido entre visitas.

**Texto.** A fotografia é opcional. Sem capa, destacar o título e usar a descrição como linha fina editorial logo abaixo. Manter o controle “Continuar lendo”. Expandir ou recolher o corpo formatado no cartão, mantendo foco e posição compreensíveis. No feed com duas ou três colunas, a área de leitura cresce até 15 rem ou 36% da altura da janela, o que for menor. Depois é possível rolar por teclado, mouse ou toque. No celular de uma coluna e na página individual, o documento acompanha o texto completo.

**Vídeo.** Sobrepor à capa um botão de reprodução central, com contorno claro e fundo escuro. Respeitar o enquadramento horizontal, vertical ou quadrado, com capa e duração. Na listagem o player tem moldura estável de 16:9. A imagem do vídeo cabe inteira dentro dela. A página individual usa a proporção informada. Usar controles nativos, reprodução inline, volume, busca, tela cheia onde suportada e legendas quando fornecidas. Vincular mídia perto da tela ou após ação. Proposta inicial de autoplay a 60% da altura útil do player ou da tela, a menor delas, com aba visível, sem som e respeitando movimento reduzido, pausa voluntária e restrições do navegador. Se bloqueado, oferecer play manual.

**Áudio.** A fotografia é opcional. A composição principal usa um botão circular de reprodução e pausa, a onda derivada previamente do próprio áudio, a posição e a duração. Usar a mídia HTML nativa e um controle de busca operável por teclado. Sem dados de onda, exibir uma barra temporal. Exibir transcrição quando disponível. Uma transcrição em texto aceita parágrafos e segue as mesmas regras de leitura do artigo. Carregar e tocar apenas por ação do visitante.

**Coordenação.** Permitir apenas uma mídia tocando. Um play manual tem prioridade sobre autoplay. Pausar ao sair da área visível, ocultar a aba, navegar, trocar um filtro que remova o cartão ou embaralhar. Guardar a posição ao pausar. Uma pausa feita pela pessoa impede a retomada automática do mesmo vídeo.

**Trabalho individual.** Rota `/trabalhos/<slug>/` com conteúdo completo, autoria, território, créditos, convite para explorar e controles de compartilhamento. Título, descrição, canonical, Open Graph e imagem representativa absoluta já no HTML de cada página. Oferecer copiar link, WhatsApp, Facebook, e-mail e Web Share quando suportado. Permitir cópia manual do endereço em caso de falha da área de transferência. Usar sempre a URL permanente. Evitar SDKs e integrações específicas de Instagram ou TikTok.

**Institucional.** Modal “Sobre o projeto” acessível pelo cabeçalho e rota estática `/sobre/` com a mesma apresentação, contexto do encontro, objetivos da formação, realização, projetos, apoios, parcerias, régua, créditos, links e acesso à privacidade. Prever abertura por teclado, foco inicial, contenção de foco, fechamento por botão e Escape e retorno ao acionador.

## 5. Entrega estática e operação

Definir `site` (origem de produção) e `base` (raiz ou subdiretório) em uma única configuração de build. Resolver links, mídias, legendas e imagens sociais a partir dela, mantendo URLs externas absolutas. Validar e gerar HTML com npm no GitHub Actions. Separar a validação do job autorizado a publicar `dist/` no Pages. Durante o desenvolvimento, usar pré-visualização local. Fixar versões compatíveis de Node e dependências na primeira implementação. [Guia de publicação do Astro](https://docs.astro.build/en/guides/deploy/github/)

| Derivado público | Meta editorial inicial |
| --- | --- |
| Vídeo | Até 3 min, MP4 H.264 + AAC, preferencialmente até 720p, 10–25 MB, metadados de início rápido (`faststart`) |
| Áudio | Até 5 min, MP3, 2–5 MB |
| Fotografias e capas | WebP, respectivamente 100–300 KB e 50–150 KB. Manter legibilidade, enquadramento e texto alternativo. |

Preparar fora do build, revisar qualidade, retirar metadados sensíveis e versionar apenas derivados liberados. Somar o peso real do acervo e buscar publicação abaixo de 500 MB. Como cenário de planejamento, 20 vídeos a 25 MB já consumiriam essa meta antes de incluir imagens ou áudios. Conferir limites de arquivo, histórico, tamanho do site, tráfego e condições do serviço na Fase 4. Testar busca temporal e resposta HTTP parcial no endereço hospedado. Avaliar hospedagem alternativa apenas ao final e com decisão específica. [Limites do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [Limites de arquivos no GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

O plano de [estatísticas e privacidade](PRIVACY.md) define a integração opcional e os critérios dos eventos. O [plano de testes](TESTING.md) cobre as verificações técnicas, visuais, editoriais e de acessibilidade.

## 6. Implementação entregue na Fase 2

A rota inicial aplica a grade aprovada, o texto institucional reside em `src/config/sobre.md` e o catálogo editorial usa `src/content/trabalhos/`. No ambiente de demonstração, o mesmo schema e os mesmos componentes leem 13 fichas de `exemplos/trabalhos/`. As pastas públicas são selecionadas junto com a coleção. O build verifica campos condicionais, unicidade e referências locais, inclusive no HTML final.

O marcador `published` controla a inclusão no acervo selecionado. Rascunhos precisam de ID e slug para reservar os identificadores. Os campos opcionais `ratio` (por exemplo `9/16`) e `waveform` (valores de 0 a 100) preservam enquadramento e onda. Uma transcrição aceita texto ou um objeto com `href`. Endereços internos no Markdown partem da raiz do site e recebem a base configurada. As URLs individuais são geradas uma vez por slug.

O feed monta os cartões por lotes a partir de modelos HTML inertes. Um índice estático leva à versão completa de cada obra se o JavaScript estiver desligado. Ao sair, a entrada do histórico registra a sequência e a posição. Uma mudança no conjunto de obras invalida a cópia antiga. O áudio só é vinculado por ação, e o vídeo só recebe sua fonte quando a reprodução é solicitada, manualmente ou por visibilidade. A preferência do sistema por movimento reduzido desativa o autoplay. O indicador mede exposição de pelo menos metade da menor altura entre cartão e tela por um segundo contínuo.

O build editorial vazio produz a página inicial e Sobre. As opções de hospedagem, preparo de mídia e publicação estão no [README](../README.md). A operação pública depende da aprovação das fases restantes. A integração da Fase 3 e as condições para ativar a medição estão no [plano de privacidade](PRIVACY.md).
