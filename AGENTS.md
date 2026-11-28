# Orientações permanentes do projeto

## Escopo e fases

- Trabalhe na fase aprovada e consulte [o roadmap](docs/ROADMAP.md) antes de editar. Entre a apresentação das duas direções visuais e o protótipo completo, aguarde a escolha do responsável.
- Ao encerrar cada fase, atualize a documentação, execute os testes pertinentes, apresente evidências e limitações e aguarde aprovação explícita. Registre a aprovação com data. Faça commits por entrega quando houver repositório Git.
- A publicação de materiais reais, a exposição pública do repositório e a ativação pública do GA4 exigem autorização do responsável. Durante o desenvolvimento, use conteúdo fictício identificado e mantenha as referências originais fora do controle de versão e da saída pública.

## Princípios editoriais e de design

- Dê a cada trabalho a mesma oportunidade de descoberta. Nunca ordene por autoria, data, território, formato ou desempenho. Preserve a equivalência dos três formatos e o destaque para os comunicadores.
- Use apenas nomes, povos, territórios e créditos fornecidos e autorizados. Respeite autorias coletivas e múltiplas. Não infira pertencimento, coordenadas ou localização de fotos e dispositivos.
- Preserve proporções, grafismos, grafias e vínculos institucionais das marcas. Reorganize a régua somente com autorização. Submeta as direções visuais à avaliação antes de escolher uma.
- Priorize celular, conectividade limitada, teclado, leitura confortável, movimento reduzido e alternativas nativas. A referência de avaliação é a WCAG 2.2 AA. Registre barreiras editoriais e testes efetivamente realizados.

## Manutenção técnica

- Use Astro estático, Markdown, CSS e JavaScript nativos. Valide o conteúdo durante a geração. Garanta endereços permanentes, metadados no HTML e funcionamento na raiz e em subdiretório.
- Mantenha dados gerais em configuração e o texto institucional em uma fonte única. Prefira controles nativos. Justifique qualquer dependência adicional.
- Respeite as exclusões e o contrato de conteúdo da [especificação](docs/SPECIFICATION.md). Prepare mídia com FFmpeg separadamente do build. Inclua apenas derivados preparados e autorizados na distribuição.
- O acesso a um trabalho independe do GA4 e de qualquer serviço opcional. Nunca use a propriedade de produção em protótipos ou testes. Siga o [plano de privacidade](docs/PRIVACY.md).

## Commits

Em alterações de autoria ou com assistência substancial do Codex, acrescente o trailer abaixo ao fim da mensagem, em linha própria, precedido por uma linha em branco. Preserve todos os coautores humanos e trailers existentes, inclusive `Signed-off-by` e `Reviewed-by`. Omita a coautoria do Codex se o usuário pedir explicitamente.

```text
Co-authored-by: Codex <codex@openai.com>
```
