# Plano de desenvolvimento

**Marco atual — Primeiro lote publicado em 28/11/2026.** Os 28 trabalhos estão no GitHub Pages. A Fase 4 segue em revisão editorial. A conta e a propriedade do Analytics estão configuradas, com a coleta do site desligada.

Uma caixa aberta indica **pendente**. Uma atividade iniciada recebe a indicação **em desenvolvimento**. Marcar a caixa como **concluída** quando houver evidência. A indicação **aprovada** exige manifestação do responsável e data registrada. Em cada passagem de fase, atualizar os documentos, executar os testes aplicáveis, demonstrar o resultado, registrar limitações e fazer commit se houver repositório.

## Fase 0 — Planejamento e especificação

**Aprovada em 28/11/2026 pelo responsável do projeto.** Insumos utilizados — briefing, pasta de trabalho e sete peças gráficas.

- [x] **Concluída** — Examinar ambiente e materiais. Os seis PNGs e o MP4 estão descritos na [especificação](SPECIFICATION.md). Inspeções e resultados estão no [registro de testes](TESTING.md).
- [x] **Concluída** — Definir arquitetura, rotas, estratégia de publicação, estrutura de diretórios, modelo editorial e exclusões.
- [x] **Concluída** — Criar os sete documentos solicitados, registrar escolhas, alternativas, riscos e insumos em falta.
- [x] **Concluída** — Definir atividades, dependências, critérios de aceitação e plano de testes por fase.
- [x] **Concluída** — Disponibilizar o planejamento para análise do responsável.
- [x] **Aprovada** — O responsável aprovou a Fase 0 em 28/11/2026 e autorizou a comparação visual da Fase 1.

## Fase 1 — Design e navegação

**Aprovada pelo responsável em 28/11/2026**, com grade no desktop e cartões do protótipo.

- [x] **Concluída** — Preparar e testar duas direções locais. As duas seguem a primeira imagem no celular. No desktop, a [grade](../output/playwright/grade.png) retoma a segunda imagem e a [coluna central](../output/playwright/coluna.png) separa apresentação, leitura e controles. Ambas contêm os mesmos três trabalhos fictícios e permitem expandir a mesma reportagem.
- [x] **Concluída** — Escolha expressa da grade e refinamentos dos cartões registrados na mesma data.
- [x] **Concluída** — Prototipar a direção escolhida em estrutura reaproveitável no Astro. Demonstrar celular e desktop, cabeçalho compacto, texto expansível, vídeo e áudio com igual destaque, filtros, embaralhamento, progresso, economia de dados, estados vazios e fim da sequência.
- [x] **Concluída** — Demonstrar cópia do link local do cartão, modal, régua ampliável e estado com movimento reduzido. Abertura estática nesta versão. Reprodução de mídia por ação explícita.
- [x] **Concluída** — Examinar contraste, tipografia, foco, toque, largura de leitura, proporções das marcas e legibilidade dos créditos no celular. Entregar capturas e prévia navegável local com conteúdo identificado como fictício.
- [x] **Aprovada** — Aceite visual explícito em 28/11/2026 e autorização para iniciar a Fase 2.

## Fase 2 — Site estático funcional

**Aprovada pelo responsável em 28/11/2026.** O build local gerou 15 páginas a partir do acervo de demonstração. A revisão da grade inclui vídeo vertical em moldura estável e ensaios de texto e transcrição com 2.500 caracteres.

- [x] **Concluída** — Coleção Markdown validada, autoria múltipla, fontes institucionais e configuração central. Rotas individuais, canonical e Open Graph estáticos. Exemplos dos três formatos e instruções de edição no README.
- [x] **Concluída** — Grade aprovada, sequência Fisher–Yates, lotes de seis, filtros estáveis, descoberta por permanência, reembaralhamento e retorno pelo histórico.
- [x] **Concluída** — Leitura expandida, players coordenados, autoplay mudo condicionado à visibilidade, prioridade manual, legendas, transcrições, mídia local ou HTTPS.
- [x] **Concluída** — Modal, página Sobre, compartilhamento e alternativas para JavaScript desligado, cópia manual e carregamento manual. Navegação por teclado e telas representativas exercitadas.
- [x] **Concluída** — Ferramentas de preparo e validação, build na raiz e em subdiretório. Workflow configurado e validado localmente. Execução no GitHub e publicação dependem do repositório e de autorização.
- [x] **Aprovada** — O responsável aprovou o site funcional em 28/11/2026 e autorizou a Fase 3. Os resultados e limites estão em [TESTING.md](TESTING.md).

## Fase 3 — Estatísticas e privacidade

**Aprovada pelo responsável em 28/11/2026.** A prévia permite experimentar a oposição com a coleta desligada. O teste da integração ativa usou um coletor local em memória.

- [x] **Concluída** — Integração opcional por configuração, parâmetros de evento restritos e preferência persistente, verificada antes do carregamento da tag. Aviso e controle disponíveis na página Sobre e no modal.
- [x] **Concluída** — Doze eventos e visualização de página testados no Chrome. O ensaio cobriu limiares de vídeo, origem da reprodução, retomadas, histórico, URLs, exclusão de cookies, duas abas e bloqueio do serviço. [Resultados](TESTING.md#fase-3--estatísticas-e-privacidade--28112026)
- [x] **Concluída** — Contrato de eventos, configurações da propriedade e questões jurídicas documentados. O responsável avaliará finalidade, proporcionalidade, cookies, transferências e jurisdições antes de qualquer coleta pública. [Plano de privacidade](PRIVACY.md)
- [x] **Aprovada** — O responsável deu o aceite técnico, autorizou iniciar a Fase 4 e pediu manter o GA4 desligado. O teste em uma propriedade dedicada fica para eventual retomada da medição.

## Fase 4 — Acervo definitivo e publicação

**Primeiro lote no ar desde 28/11/2026.** A revisão editorial das fichas e dos materiais pode seguir a partir do [site público](https://bwstefano.github.io/encontro-coiab/).

- [x] **Preparação técnica** — Gerar e inspecionar o pacote editorial na raiz e em subdiretório com GA4 desligado. Repetir o build, conferir equivalência dos arquivos, rever limites do Pages e documentar manutenção e recuperação. [Procedimentos](../README.md#manutenção-e-recuperação)
- [x] **Testes com a demonstração** — Medir a abertura em conexão limitada, conferir recuperação da mídia após falha, testar navegação, acessibilidade e retorno de foco nos diálogos. [Resultados locais](TESTING.md#fase-4--preparação-local--28112026)
- [x] **Composição do primeiro lote confirmada em 28/11/2026** — Preparar 28 trabalhos, incluindo *Formação de Comunicação Indígena*, *Os saberes de um menino que observava o céu* e *Ser mãe e comunicadora*, de Bruna Sirayp. Exibir “Autoria em revisão” e “Território em revisão” para campos ausentes. Usar a primeira foto dos quatro textos ilustrados na largura do cartão, com a moldura 16:9 e recorte vertical.
- [x] **Lote preparado localmente** — Gerar e conferir as 28 páginas de trabalho na raiz e em subdiretório. Oito fichas exibem “Território em revisão” e duas exibem também “Autoria em revisão”.

- [ ] Conferir trabalho a trabalho autoria, localização autorizada, direitos, créditos, capas, metadados, legendas e transcrições. Preparar derivados e revisar páginas com a equipe editorial. Substituir fichas fictícias e comprovar sua ausência no artefato final.
- [ ] Aplicar identidade e régua definitivas. Revisar a apresentação de todas as categorias, links, compartilhamentos e metadados externos no domínio/base escolhido.
- [ ] Medir tamanho total, arquivos individuais e impacto do histórico. Revalidar limites e condições do GitHub Pages. Avaliar eventual migração separadamente, somente se a medição justificar.
- [ ] Testar desempenho em conexão limitada, acessibilidade, navegadores e dispositivos. Registrar aparelhos, versões, condições, resultados e barreiras editoriais.
- [x] **Publicação autorizada pelo responsável em 28/11/2026** — Usar o repositório `bwstefano/encontro-coiab`, tornar o repositório público e manter o README em português.
- [x] **GitHub Pages publicado e verificado em 28/11/2026** — Conferir as 28 obras, a resposta a pedidos `Range`, o avanço em áudio e vídeo e os metadados de compartilhamento no endereço público. [Resultados](TESTING.md#primeiro-lote-publicado-em-28112026)
- [x] **Propriedade do Analytics configurada em 28/11/2026** — Criar conta, propriedade e fluxo Web dedicados. A ativação da coleta continua condicionada à decisão jurídica e à autorização específica. [Plano de privacidade](PRIVACY.md)
- [ ] **Aceite** — Acervo autorizado publicado e verificado no endereço final, configurações de privacidade correspondem à decisão aprovada, documentação de manutenção/recuperação conferida e versão final aprovada.

## O que depende de quem

| Quando | Insumo ou decisão | Encaminhamento |
| --- | --- | --- |
| Agora | Revisão editorial do primeiro lote | A equipe confere as 28 fichas publicadas, as autorias e os territórios em revisão, as legendas e as transcrições. |
| Fase 1 | Manual, fontes/licenças, onça isolada, régua empilhada ou vetores, se disponíveis | Equipe de identidade confirma ativos e usos. Há alternativa local com os PNGs existentes para cada estudo. |
| Fase 2 | Destino Git, acesso de manutenção, branch e condições de uso do Pages | Responsável confirma onde versionar. O build pode ser testado localmente antes do deploy. |
| Se houver decisão futura de medir | Contato do controlador, avaliação jurídica, propriedade de teste e autorização específica | GA4 fica desligado na Fase 4 por decisão do responsável. |
| Fase 4 | Trabalhos, indicações territoriais, autorização por mídia, título final, créditos, links, domínio e liberação de publicação | Equipe editorial e responsável conferem o lote definitivo e o artefato gerado. |
