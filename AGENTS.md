# Simplifica-Carta

Leia [CLAUDE.md](CLAUDE.md) para conhecer as regras do projeto. O modelo de registro e as seções por feature estão em [Ajustes de implementação](docs/ajustes-de-implementacao.md).

## Conversa Ajustes de implementação

Use esta conversa para receber, esclarecer, registrar e revisar ajustes levantados nas páginas implementadas. Ao receber uma descrição e os prints, registre o ajuste no CSV. A aplicação dos ajustes e a atualização do Markdown base são etapas posteriores, acionadas por pedido explícito.

Formato sugerido para cada envio:

- **Página, rota ou elemento** — onde fazer o ajuste.
- **Ajuste** — o que acontece hoje e como deve ficar.
- **Print atual** — captura do local que precisa mudar.
- **Print esperado** — captura ou exemplo do resultado desejado.
- **Viewport, estado ou contexto** — acrescente quando ajudar a reproduzir ou validar o caso.

Aceite descrições livres. Use a primeira imagem como print atual e a segunda como print esperado quando a mensagem não indicar outra ordem. Se a ordem ou o escopo forem ambíguos, registre o que estiver claro e peça apenas o dado necessário para completar a ficha.

## Registro no CSV

- Use [ajustes-de-implementacao.csv](docs/ajustes-de-implementacao.csv), em UTF-8, delimitado por vírgula. Use um leitor e gravador de CSV para preservar cabeçalho, aspas, vírgulas e quebras de linha nos campos.
- Registre uma alteração por linha. Para uma nova entrada, consulte os IDs do CSV, do documento base e dos arquivos de referência e use o próximo número livre após o maior ID, no formato `AJ-001`. Para complementar uma entrada, conserve seu ID e atualize a linha existente.
- Use `pendente` como status inicial. Para tipo, use `visual`, `conteúdo`, `comportamento`, `acessibilidade` ou `responsividade`. Para prioridade, use `alta`, `média` ou `baixa` quando for possível classificá-la. Deixe em branco os dados desconhecidos e use as observações para registrar dúvidas úteis.
- Identifique a feature pelo código e pelo nome da pasta correspondente em `specs/`. Use `transversal` para ajustes que abrangem várias páginas ou componentes compartilhados. Escreva um critério de aceite observável a partir do relato e das imagens.

## Arquivamento dos prints

- Copie os arquivos originais acessíveis para `docs/referencias/ajustes/`. Use nomes como `AJ-001-botao-continuar-atual-desktop.png` e `AJ-001-botao-continuar-esperado-desktop.png`, mantendo a extensão original. Omita o viewport do nome quando for desconhecido. Para novas versões ou referências adicionais, use um sufixo numérico livre e preserve os arquivos existentes.
- Preencha `print_atual` e `print_esperado` com caminhos relativos à raiz do projeto. Se houver mais de um caminho para o mesmo papel, use uma quebra de linha entre os caminhos. Nos campos `contexto_print_atual` e `contexto_print_esperado`, indique viewport, estado, áreas destacadas e se a referência esperada é normativa ou serve de inspiração, quando essas informações estiverem disponíveis.
- Arquive apenas imagens sem dados pessoais, credenciais ou conteúdo restrito. Se um anexo estiver visível na conversa mas seu arquivo original estiver indisponível para cópia, registre a descrição no campo de contexto, deixe o caminho em branco e solicite o arquivo acessível ou seu caminho local.
- Confirme na conversa o ID, o título, as referências efetivamente arquivadas e eventuais pendências. Antes de confirmar, confira a linha no CSV e a existência dos arquivos indicados.

## Consolidação posterior

Quando a consolidação for solicitada, use o ID para inserir ou atualizar o item e a linha do índice em `docs/ajustes-de-implementacao.md`. Use a seção da feature ou **Ajustes transversais** correspondente. Os campos do CSV seguem o modelo do Markdown. Reúna os dois caminhos e seus contextos no campo **Referência visual**, identificando qual é a situação atual e qual é o resultado esperado. Preserve os demais registros e as informações já validadas.
