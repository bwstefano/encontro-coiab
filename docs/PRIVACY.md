# Plano de privacidade e estatísticas

**Estado em 28/11/2026.** O responsável aprovou a Fase 3 e decidiu manter o GA4 desligado durante a preparação da Fase 4. A prévia apresenta a preferência de oposição em Sobre. A configuração de distribuição vem com a medição desligada, o ID vazio e a origem de coleta em branco. O ensaio em Chrome usou um ID fictício e um coletor em memória em um domínio reservado interceptado localmente. O recebimento por uma propriedade do Google e as decisões jurídicas aguardam os insumos do responsável. [Resultados dos testes](TESTING.md)

## Finalidade e fluxo pretendido

Medir o alcance da exposição, os formatos explorados e o uso de recursos de navegação para prestação de contas. As métricas serão agregadas nos relatórios. O GA4 convencional utiliza cookies e identificadores de navegador para produzir parte desses resultados. Esses dados exigem avaliação própria, inclusive quando o relatório final contém apenas totais.

| Camada | Dados e destino previstos | Ação antes da publicação |
| --- | --- | --- |
| Hospedagem | O navegador solicita páginas e arquivos ao GitHub Pages. O provedor recebe dados técnicos de conexão para atender às requisições. | Verificar os termos e práticas vigentes do provedor e distingui-los do GA4 no aviso. |
| Preferências locais | A oposição fica no armazenamento local da origem, com uma chave específica para a base da exposição. Ordem do feed, progresso e retorno pelo histórico ficam na sessão. | Conferir o comportamento entre abas, navegações e sob restrições de armazenamento. Nenhum desses estados exige identificador próprio de pessoa. |
| GA4 opcional | Navegador envia eventos à infraestrutura do Google quando autorizado e habilitado. Cookies analíticos, contexto do dispositivo e páginas visitadas podem permitir associação de interações. | Documentar destinatários, dados efetivos, retenção, acessos, finalidades, transferências e salvaguardas com a propriedade definitiva. |
| Compartilhamento | Ao escolher um canal, o navegador abre o serviço escolhido com o endereço permanente do trabalho. | Usar links ou recurso nativo. Carregar o site e visualizar as opções deve dispensar scripts das redes sociais. |

## Como funciona a medição

- O build editorial só inclui o ID quando `analytics.enabled` está ativo, `measurementId` tem formato de GA4 e `allowedOrigin` coincide com a origem HTTPS do site. A coleção de demonstração e o servidor de desenvolvimento ficam excluídos. O navegador volta a conferir a origem do documento antes de solicitar o script oficial. Para a configuração inicial e a publicação, consultar o [README](../README.md).
- A preferência é consultada antes da primeira requisição. Se a leitura ou a gravação local estiver indisponível, a medição fica desligada. Em Sobre, o botão **Desativar estatísticas neste navegador** registra a oposição. A preferência sobrevive a recargas. O mecanismo escuta mudanças de armazenamento entre abas e confere a oposição ao retornar à página e antes de novos eventos.
- Ao desativar, o site aplica `ga-disable-<ID>`, descarta a fila de eventos e expira os cookies analíticos acessíveis da exposição. Os cookies usam o prefixo `coiabexpo`, o hostname da publicação e o caminho base do site, com `Secure`, `SameSite=Lax` e validade de 60 dias sem renovação a cada visita. A oposição se aplica aos próximos envios. A eliminação de dados já recebidos e o atendimento de direitos dependem do controlador. Limpar os dados locais pode apagar a preferência. [Controle de coleta](https://developers.google.com/tag-platform/security/guides/privacy) · [Configuração de cookies](https://developers.google.com/tag-platform/security/guides/customize-cookies)
- A integração usa diretamente a biblioteca `gtag.js`. O comando inicial permite armazenamento analítico e nega `ad_storage`, `ad_user_data` e `ad_personalization`. A configuração desliga Signals, personalização de anúncios e a primeira visualização automática. O site aplica a política de referência `no-referrer`, envia à tag o endereço canônico sem consulta ou fragmento, título técnico por tipo de página e referência vazia. Cada documento elegível emite um `page_view`, inclusive no retorno servido pelo cache de navegação. A configuração manual do fluxo precisa acompanhar essas opções. [Configuração do GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config) · [Medição de páginas](https://developers.google.com/analytics/devguides/collection/ga4/views)
- Durante o carregamento da tag, até 100 eventos aguardam em memória. Falha no carregamento ou oposição descartam a fila. A navegação, o progresso visual, os players e o compartilhamento funcionam independentemente da entrega de eventos. Um evento aceito pela integração pode se perder se a visita terminar antes do envio, se o navegador bloquear o serviço ou se a fila estiver cheia.

## Contrato dos eventos

Associar `content_id` neutro e `content_format` (`texto`, `video`, `audio`) a cada evento relativo a uma obra. Nunca enviar nome do autor, povo, localização editorial, transcrição, destino de e-mail ou texto livre. O identificador da sequência, usado para deduplicação local, fica no navegador. No feed, a unidade de deduplicação é o trabalho na sequência. Na página individual, é o trabalho naquela visita à página.

| Evento | Momento e significado | Parâmetros adicionais e repetição |
| --- | --- | --- |
| `content_view` | Cartão no feed atinge o mesmo critério de visibilidade contínua do indicador. | Uma vez por ID na sequência, inclusive após troca de filtro e retorno pelo histórico. |
| `article_expand` | A pessoa efetivamente passa de texto recolhido para expandido. | Um evento por ação explícita de abertura. Ignorar restauração, renderização e recolhimento. |
| `video_start` | Primeiro início confirmado pelo player. | `play_origin` = `automatico` ou `manual`. Uma vez por trabalho na unidade definida. |
| `video_progress` | Reprodução alcança 25%, 50% ou 75% da duração. | `percent` e `play_origin` da reprodução em curso. Um evento por marco. Ignorar saltos de busca e não retrodisparar marcos ultrapassados. |
| `video_complete` | O player chega ao fim. | `play_origin`. Uma vez por trabalho. Chegar ao fim pode ocorrer após busca. |
| `audio_start` | Primeiro início confirmado de áudio. | `play_origin` = `manual`. Ignorar retomadas. |
| `audio_complete` | O player de áudio chega ao fim. | Uma vez por trabalho. |
| `share` | Acionamento de opção de compartilhamento do link individual. | `method` = `copiar`, `whatsapp`, `facebook`, `email` ou `nativo`. Um por escolha. O envio ao destinatário é desconhecido. |
| `filter_change` | Seleção explícita de um filtro diferente do ativo. | `filter` = `todos`, `texto`, `video` ou `audio`. Ignorar estado inicial e restauração. |
| `feed_shuffle` | Acionamento do botão gera uma nova sequência. | Uma vez por ação. Ignorar ordenação da primeira carga e navegação de retorno. |
| `feed_complete` | Todos os IDs da coleção publicada cumpriram o critério de descoberta na mesma sequência. | Uma vez por sequência não vazia, independentemente do filtro. A chegada do último lote, sozinha, é insuficiente. |
| `about_open` | A pessoa abre o modal institucional. | Um por abertura efetiva. A página estática Sobre entra na medição de páginas. |

O Google também pode gerar eventos automáticos na propriedade. Conferir esses eventos, os parâmetros de dispositivo e a configuração efetiva do fluxo durante o teste externo.

A visibilidade exige metade da menor altura entre cartão e área de leitura por 1 segundo contínuo com a aba visível. O evento representa exposição relevante. A leitura integral, a escuta contínua e a identidade da pessoa não podem ser inferidas dessas contagens.

## Configuração manual da conta e da propriedade

1. Designar quem administra a propriedade, restringir acessos e identificar o fluxo web e o ID de medição. Guardar o registro da decisão de ativação e da revisão de configuração.
2. Desligar Google Signals, coleta de dados fornecidos pelos usuários, personalização publicitária e compartilhamentos não essenciais da conta. Conferir ausência de vínculos com Google Ads. [Configuração do Google Signals](https://support.google.com/analytics/answer/9445345)
3. Selecionar a menor retenção disponível de dados de eventos e usuários (referência atual de 2 meses na propriedade padrão). Revisar reinício da retenção a cada atividade, duração de cookies e retenção de relatórios agregados separadamente. [Retenção no Google Analytics](https://support.google.com/analytics/answer/7667196)
4. Revisar a medição otimizada do fluxo. Desligar a medição otimizada automática do fluxo para evitar eventos paralelos de página, vídeo, busca, links, arquivos e formulários. Validar os parâmetros efetivos na rede.
5. Cadastrar dimensões de escopo de evento para `content_id`, `content_format`, `play_origin`, `filter` e, quando as dimensões nativas forem insuficientes, para o método de compartilhamento (`method`) e o marco de reprodução (`percent`). Verificar nomes e valores em ambiente de teste antes do cadastro na propriedade final.

### Preparação da propriedade em 28/11/2026

O projeto tem uma conta, uma propriedade e um fluxo Web dedicados ao endereço publicado. A configuração usa o fuso de Manaus e o real brasileiro, retenção de dois meses para eventos e usuários e prazo sem reinício com nova atividade. O compartilhamento opcional da conta, o Google Signals, a coleta de dados fornecidos pelo usuário, os dados granulares de localização e dispositivo, a personalização de anúncios e a medição otimizada do fluxo estão desligados. A propriedade está sem vínculos com o Google Ads.

As dimensões de evento cadastradas são `content_id`, `content_format`, `play_origin`, `filter` e `percent`. O método de compartilhamento usa a dimensão nativa `method` em Explorações. A configuração pública do site segue com o GA4 desligado e a avaliação abaixo pendente. [Dimensões nativas em Explorações](https://developers.google.com/analytics/devguides/reporting/data/v1/exploration-api-schema)

## Decisão jurídica antes da ativação pública

O briefing propõe legítimo interesse e ausência de banner. A avaliação deve documentar finalidade específica, necessidade de cookies e das métricas por trabalho, expectativas razoáveis dos visitantes, riscos e possíveis medidas menos intrusivas. O interesse por uma narrativa indígena pode ser sensível em contexto, e o responsável deve avaliar riscos de inferência e reidentificação, sobretudo com públicos pequenos. Considerar minimização, acesso restrito, oposição e limites dos relatórios. [Guia de legítimo interesse da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_hipoteses_legais_tratamento_de_dados_pessoais_legitimo_interesse) · [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/processo-guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf)

Antes de liberar o GA4, registrar a decisão com a equipe responsável pela proteção de dados.

| Questão a decidir | Elemento para a avaliação |
| --- | --- |
| Necessidade e proporcionalidade | Comparar o que os totais por formato e obra respondem com o benefício adicional de relacionar visitas por cookies. Explicar a escolha do prazo, quem pode abrir relatórios e quando agrupar ou suprimir contagens pequenas. |
| Dados sensíveis e expectativas | Considerar possíveis inferências de pertencimento étnico, inclusive em cruzamentos com localização e grupos pequenos. A hipótese de legítimo interesse não se aplica ao tratamento de dados pessoais sensíveis. A equipe deve avaliar o tratamento concreto e alternativas antes de autorizar a coleta. [Orientação da ANPD](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-lanca-guia-orientativo-sobre-legitimo-interesse) |
| Fornecedores e transferências | Identificar a entidade contratada, destinatários, países, papéis e mecanismo aplicável. Conferir os termos da propriedade e as salvaguardas concretas para a transferência. [Regulamento de transferências internacionais da ANPD](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados) |
| Alcance territorial e consentimento | Avaliar a legislação de cookies nas jurisdições envolvidas. Na União Europeia, verificar a exigência de consentimento prévio e suas exceções. Onde essa exigência se aplicar, a coleta deve aguardar solução adequada. [TJUE, julgamento Planet49](https://eur-lex.europa.eu/legal-content/PT/TXT/?uri=CELEX:62017CJ0673) |
| Titulares e transparência | Confirmar controlador, canal de direitos, duração efetiva, destinatários e redação do aviso em Sobre antes de habilitar a propriedade. |

Registrar conclusão, responsável, data e autorização. Se a hipótese não se sustentar, manter a coleta desligada e levar a alternativa ao responsável. A exposição pode funcionar integralmente nessa configuração.
