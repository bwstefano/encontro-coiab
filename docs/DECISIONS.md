# Registro de decisões

## 28/11/2026 — Diretrizes recebidas e decisões para aprovação

| Situação | Decisão | Justificativa e alternativa considerada |
| --- | --- | --- |
| Diretriz do briefing | Usar Astro estático, Markdown, HTML semântico, CSS e JavaScript nativos. Publicar pelo GitHub Actions no Pages. | A equipe poderá editar obras em arquivos e transferir a saída para outro servidor estático. CMS, SPA e backend acrescentariam manutenção sem atender uma necessidade do acervo. |
| Diretriz do briefing | Identificação territorial manual, múltiplas autorias e sorteio independente do formato. | Visibilidade horizontal e controle dos comunicadores sobre sua apresentação. Descartadas ordenação editorial, popularidade e geolocalização. |
| Diretriz do briefing | Hospedar derivados no próprio site inicialmente e aceitar referências externas no schema. | Um só destino simplifica a operação. O volume efetivo do acervo orientará eventual decisão sobre armazenamento externo na Fase 4. |
| Diretriz do briefing | GA4 opcional, convencional com cookies analíticos, restrições de uso e oposição. | Estatísticas de alcance servirão à prestação de contas. A hipótese de legítimo interesse sem banner requer avaliação jurídica e autorização antes da coleta pública. |
| Proposta | Usar os controles nativos de mídia e uma composição gráfica estática para áudio. | Preserva familiaridade, acessibilidade e acesso à transcrição. Uma onda fiel exigiria análise prévia de cada arquivo. Reavaliar apenas se houver ganho editorial demonstrado. |
| Proposta | Começar pela assinatura estática do encontro, tipografia de sistema e régua original acompanhada de créditos em texto. | A vinheta de 2,52 MB contém toda a arte. Um personagem animado isolado e uma nova disposição das marcas dependem de material ou autorização. A fonte do lettering não foi identificada. |
| Proposta | Seis itens por lote e descoberta contada com metade da altura útil por 1 segundo contínuo. | Permite comparar cartões de diferentes alturas, inclusive textos expandidos. Contar itens carregados inflaria o indicador. Ajustar após teste em celular e manter uma só regra para a interface e o evento. |
| Proposta | Usar uma página estática por obra, links acessíveis no HTML inicial e uma só fonte de conteúdo para o modal e a página Sobre. | O mesmo trabalho permanece acessível quando o script falha ou o link circula fora da exposição. Evita duplicação editorial e dependência de um roteador no navegador. |
| Constatação local | A pasta de trabalho não é um repositório Git. Registrar as decisões em arquivos locais nesta fase. | O briefing condiciona os commits à existência de um repositório. A escolha do repositório e de sua visibilidade continua com o responsável. |

## Riscos e tratamento previsto

| Risco concreto | Como verificar e tratar | Marco |
| --- | --- | --- |
| Siglas e créditos ilegíveis ao reduzir a régua de 8000 px | Ler em tela estreita, oferecer créditos acessíveis na ordem correta. Uma composição alternativa precisa de aprovação. | Design e revisão final |
| Uma localização ou metadado revela informação territorial sensível | Obter a forma de identificação diretamente da equipe/autoria. Inspecionar derivados, legendas, créditos, nomes de arquivos e saída estática. Guardar autorizações em separado. | Ingestão editorial |
| Arquivo privado entra em `public/` mesmo com ficha em rascunho | Manter originais fora da área versionada e pública. Conferir artefato final contra a relação de mídias liberadas. | Build e publicação |
| Mídia consome o plano de dados antes de a pessoa escolher reproduzir | Medir requisições com cache vazio, teste de autoplay bloqueado, movimento reduzido e rede instável. Validar pausa e retomada. | Funcional e publicação |
| Quantidade de vídeos pressiona o orçamento e a hospedagem | Somar derivados antes da liberação, ajustar codificação com revisão da qualidade e medir reprodução progressiva no destino. | Publicação |
| Voltar pelo histórico perde a sequência ou o ponto de leitura | Testar navegação com e sem restauração nativa, cartão expandido e mais de um lote. Restaurar pela entrada de histórico quando necessário. | Funcional |
| Faltam legendas, transcrições, autorizações ou créditos | Registrar a lacuna por obra e encaminhá-la para decisão editorial. Distinguir barreiras documentadas de problemas já resolvidos. | Revisão do acervo |
| Medição transmite URLs ou hábitos de interesse sensíveis | Restringir parâmetros, revisar contextos em que se mede e documentar necessidade e proporcionalidade. Aguardar validação jurídica e autorização. | Privacidade e publicação |

As aprovações de fase, a escolha visual, as alterações de parâmetro e a decisão final sobre estatísticas deverão ser acrescentadas em ordem cronológica com data, responsável e justificativa.

## 28/11/2026 — Aprovação do planejamento e abertura da comparação visual

O responsável aprovou explicitamente a Fase 0 e indicou a primeira imagem como referência para o celular. Para desktop, solicitou a grade da segunda imagem e uma alternativa em coluna central antes de escolher. A aprovação do planejamento e a autorização para produzir os estudos estão registradas. A escolha do desktop e a aprovação da Fase 1 seguem pendentes.

Os estudos usam o título provisório “Narrativas da Amazônia Indígena”, as mesmas três fichas fictícias e a mesma ordem inicial para facilitar a comparação. A grade favorece ver os três formatos ao entrar. A coluna oferece mais largura para ler o texto expandido e mantém os controles ao lado. A largura dos cartões e o comportamento no celular foram verificados no navegador.

**Proveniência das peças de estudo.** Os arquivos `arte-celular.webp` e `arte-panoramica.webp` são recortes ilustrados das referências fornecidas pelo responsável, usados apenas para a avaliação local. As marcas COIAB, a assinatura do encontro e a régua são derivados proporcionais das peças originais. As três capas foram geradas com o ImageGen integrado. O vídeo de 6 segundos aplica um movimento sobre a capa sintética do rio. O áudio de 8 segundos contém três notas sintetizadas. Nenhum desses trabalhos descreve um acontecimento ou um comunicador real.

| Capa local | Orientação usada na geração |
| --- | --- |
| [Caderno](../exemplos/public/estudo/caderno.webp) | Caderno de campo aberto com desenhos de curvas do rio, lápis amarelo, mesa de madeira e folha, vista de cima em luz lateral. |
| [Rio](../exemplos/public/estudo/rio.webp) | Curva de rio na floresta em luz de fim de tarde, vista próxima à água, sem pessoas ou lugar identificável. |
| [Gravador](../exemplos/public/estudo/som.webp) | Gravador de campo com protetor de vento e cabo sobre prancha de madeira, vegetação desfocada e luz natural. |

## 28/11/2026 — Escolha da grade e composição sem fotografia

O responsável escolheu a grade para desktop e pediu que áudio e texto possam prescindir de fotografias. A prévia principal aplica o título em destaque e a linha fina ao texto, o botão circular centralizado ao vídeo e a onda com reprodução e pausa ao áudio. A rota em coluna demonstra a mesma estrutura com as capas fornecidas. A escolha de layout foi registrada separadamente do aceite do protótipo.

A onda usa 72 intervalos de igual duração. O preparo com FFmpeg e Node calcula a amplitude eficaz (RMS) de cada intervalo e normaliza a altura em escala de 48 dB relativos ao intervalo mais intenso. A exposição pode mostrar a onda e sua duração antes do primeiro download da mídia. A apresentação da identidade continua estática no protótipo.

## 28/11/2026 — Aprovação visual e implementação estática

O responsável aprovou a Fase 1 e autorizou a Fase 2 com a grade e os cartões selecionados. A versão funcional usa esses componentes para todas as obras, incluindo as páginas individuais. As capturas comparativas da Fase 1 preservam a alternativa em coluna para referência histórica.

A coleção de demonstração e sua pasta de mídia ficam em `exemplos/`. O fluxo de publicação seleciona outras raízes para Markdown e para a pasta pública. O build confere referências e rejeita arquivos públicos sem vínculo com uma obra ou peça institucional. As referências locais nos conteúdos acompanham a base do site.

O HTML inicial traz links acessíveis a todas as obras e modelos de cartão inertes. O navegador sorteia os IDs e insere apenas os cartões do lote ativo. Isso evita uma chamada de dados por lote e preserva a leitura das páginas individuais sem JavaScript. A ordem, os trabalhos explorados, o filtro, o texto expandido e a rolagem são guardados na entrada atual do histórico.

O workflow está preparado para validar o site sem publicar. Um disparo manual na branch padrão, com a opção de publicação marcada, prepara o acervo editorial e o entrega ao Pages. O ID de medição e a ativação de estatísticas permanecem para a fase seguinte.

## 28/11/2026 — Revisão da grade durante a avaliação da Fase 2

O responsável solicitou a retirada do controle de economia de dados e do botão de ampliação da régua. A imagem institucional conserva sua composição e os créditos por extenso estão em Sobre. O plano de medição acompanha a retirada do controle.

O vídeo vertical passou a tocar dentro da mesma moldura usada para a capa na listagem. O navegador ajusta o vídeo inteiro dentro desse espaço. Nas grades de duas ou três colunas, a leitura expandida tem rolagem interna. Em uma coluna e na página individual, a leitura acompanha a página. A demonstração inclui um texto e uma faixa narrada de quase três minutos com a respectiva transcrição.

## 28/11/2026 — Aprovação funcional e estatísticas opcionais

O responsável aprovou a Fase 2 e autorizou a Fase 3. O controle de oposição está em Sobre, no modal e na página individual. O acervo de demonstração fica excluído da integração com o Google. Os testes exercitam o código de produção com uma cópia temporária, um ID sintético e uma tag substituta confinada ao navegador de teste.

O contrato tem 12 eventos próprios após a retirada da economia de dados. A visualização de página é enviada separadamente. Os cookies analíticos da exposição recebem prefixo próprio e duração de 60 dias sem renovação automática. Esse prazo é uma proposta técnica para revisão de proporcionalidade antes de qualquer ativação.

## 28/11/2026 — Aprovação da Fase 3 e início da Fase 4

O responsável aprovou a implementação de estatísticas e privacidade e orientou manter o GA4 desligado. A configuração continua com `enabled: false`, sem ID e sem origem de coleta. O primeiro lote de obras ainda não está disponível. Os testes desta etapa usam o acervo fictício local, e o pacote editorial contém somente o início, Sobre e os recursos técnicos da interface.

## 28/11/2026 — Revisão de privacidade para coleta por trabalho

Com o primeiro lote publicado, o responsável reafirmou as seções 14.1 e 14.2 do briefing. A implementação prevê GA4 convencional com cookies, oposição persistente em Sobre e medição por trabalho para avaliar alcance e uso. Os códigos de catálogo identificam as obras nos eventos e os caminhos de medição são genéricos. A autorização expressa da coleta pública foi concedida em 28/11/2026. O plano de privacidade conserva o registro da avaliação e das pendências. [Plano de privacidade](PRIVACY.md#avaliação-do-legítimo-interesse)

A régua fornecida e os derivados da demonstração continuam disponíveis para conferência interna. A equipe editorial ainda precisa confirmar o título, o texto institucional, as grafias das organizações e as peças que podem entrar na publicação. A autorização para publicar será solicitada após a conferência da prévia com o acervo real.
