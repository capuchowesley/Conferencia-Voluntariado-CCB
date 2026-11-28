# Conferência de Livros — CCB (Região Costa Sul)

App web (PWA) para conferir os livros C48, C2 e C4 das Casas de Oração e gerar relatórios em PDF.

## Como usar
- Escolha a Casa de Oração e confira cada livro. Use **✓ OK** na linha do livro quando não houver avarias; para registrar avarias, abra o livro, marque e confirme (o próximo livro pendente abre sozinho).
- **✎ Renomear**: altera o nome de qualquer igreja (o nome padrão pode ser restaurado a qualquer momento).
- **PDF**: *C48 + C2*, *Somente C4*, *Pendências* (só avarias e livros que não vieram, por igreja) ou *Tudo*.
- Tudo é **salvo automaticamente no aparelho**. Para começar outra conferência, use **↺ Nova conferência** (mantém os nomes das igrejas).
- O **índice de conformidade** do PDF conta os livros OK e também os casos "Não veio / Não teve esse mês / Não tem".

## Funciona sem internet
Depois da primeira visita com internet, o app abre e funciona offline (inclusive o PDF), porque o `sw.js` guarda o app, o jsPDF, o Chart.js e as fontes.

## Ao publicar uma atualização
1. Troque os arquivos no repositório.
2. Em `sw.js`, mude `VERSION` (ex.: `ccb-v3` → `ccb-v4`) para os aparelhos receberem a versão nova.

## Arquivos
`index.html` (o app inteiro) · `sw.js` (offline) · `manifest.json` e ícones (instalação como app).
