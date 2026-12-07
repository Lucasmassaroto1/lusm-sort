# Sorte · lusm.

Roleta de sorteio honesta, feita em **TypeScript** com **Vite**, parte do ecossistema [lusm.com.br](https://lusm.com.br) (`sorte.lusm.com.br`). Cada nome ocupa uma fatia, o sorteado continua na roleta e o resultado é escolhido por um gerador criptográfico.

## Visual (padrão lusm.)

- **Casca comum do ecossistema:** cores e fontes do hub (Inter e JetBrains Mono), fundo de pontos com brilho perto do mouse, cabeçalho `lusm. / sorte`, rodapé padrão, botões e campos no padrão, página 404 e o mascote **LUSM**.
- **Própria do Sorte:** a roleta colorida, a cor dourada `#ffc83d` e o Bebas Neue só no título e no botão GIRAR.
- **LUSM:** robozinho no canto de baixo à direita. Faz suspense durante o giro (rosto `$ $`), comemora com o nome do vencedor, dá dicas no clique, faz truques com cliques seguidos e dorme depois de 40 s parado. Ele só reage a eventos (`src/eventos.ts`), sem mexer no HTML da roleta.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5173
```

Outros comandos:

```bash
npm run build     # verifica os tipos e gera a versão final em dist/
npm run preview   # serve a pasta dist/ para conferir o build
npm test          # roda os testes de honestidade do sorteio
```

A pasta `dist/` gerada pelo build pode ser publicada em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel…).

## Publicar na Vercel

O projeto já vem configurado (`vercel.json`). Tem dois jeitos:

**Pelo GitHub (recomendado, atualiza sozinho a cada push)**

1. Suba esta pasta para um repositório no GitHub.
2. Entre em [vercel.com/new](https://vercel.com/new), clique em **Import** no repositório.
3. A Vercel detecta tudo sozinha (Vite, `npm run build`, pasta `dist`). É só clicar em **Deploy**.

**Pelo terminal**

```bash
npm i -g vercel
vercel          # primeira vez: faz login e cria o projeto (prévia)
vercel --prod   # publica no endereço oficial
```

## Como o sorteio é honesto

1. Ao clicar em **GIRAR**, o vencedor é escolhido **antes** da animação, com `crypto.getRandomValues` e amostragem por rejeição. Cada nome tem exatamente a mesma chance (1 em N).
2. A roleta calcula quantas voltas dar para parar num ponto aleatório **dentro** da fatia sorteada, longe das bordas, sem empate visual.
3. O sorteado continua na roleta e ganha um selo de vitórias ao lado do nome (passe o mouse para ver a %); para tirar alguém, clique no × ao lado do nome.
4. Nomes repetidos (mesmo com maiúsculas ou espaços diferentes) são aceitos, mas a roleta avisa: cada repetição é uma fatia a mais e, portanto, mais chance de ganhar. Só a cópia mais nova pede confirmação: clique no ícone de alerta para manter. Cada item tem seu próprio selo de vitórias.
5. Qualquer nome pode ser editado pelo lápis ao lado dele (Enter salva, Esc cancela).
6. Cabem até 100 nomes (constante `MAX_NAMES` em `src/types.ts`); acima disso as fatias ficam finas demais para ler. O que passar do limite não é adicionado, e a roleta avisa quantos ficaram de fora.
7. Com o botão **Gravar** ligado (ao lado de Embaralhar e Limpar), cada giro vira um vídeo MP4 curto (roleta girando + resultado). Na janela do vencedor aparece a prévia e o botão **Baixar vídeo**; fechar a janela descarta o vídeo. Em navegadores que não gravam MP4 (como o Firefox), clicar no botão abre uma janela com os navegadores recomendados para aquele aparelho.
8. Nada é salvo no navegador: ao recarregar ou fechar a página, a lista e as vitórias começam do zero.

Os testes em `src/spin.test.ts` confirmam que a roleta sempre para no nome sorteado e que a distribuição é uniforme.

## Estrutura

```
index.html          página principal
404.html            página de erro (a Vercel mostra para endereços que não existem)
public/             favicons
src/
  assets/           ponteiro e ícones em SVG
  main.ts           interface: lista, botões, giro, resultado
  casca.ts          casca comum lusm. (brilho dos pontos, ano do rodapé)
  eventos.ts        avisos tipados entre as partes (ex.: "sorteio feito")
  lusm/             mascote: desenho, rostos, falas, truques, controlador e reações
  pagina404.ts      página 404 (404.html)
  projetos.ts       projetos do ecossistema (atalhos da 404)
  label.ts          encaixe dos nomes nas fatias
  recorder.ts       grava o vídeo do giro (canvas + MediaRecorder)
  text.ts           limpeza, comparação e corte de nomes
  browser.ts        identifica o navegador para o aviso da gravação
  stats.ts          contagem de vitórias por nome
  icons.ts          carrega os ícones SVG nos botões
  wheel.ts          desenho da roleta no canvas
  spin.ts           matemática do giro (sorteio → ângulo final)
  random.ts         aleatoriedade criptográfica e embaralhamento
  confetti.ts       animação de confete
  types.ts          tipos e cores
  styles/           visual, um arquivo por assunto (tokens, base, cabeçalho, rodapé, componentes, roleta, painel, janelas, 404)
  *.test.ts         testes
```

## Imagens

- `public/favicon.svg`, `favicon-32x32.png`, `favicon.ico`, `apple-touch-icon.png`: ícones do site: a roleta dentro da moldura do hub lusm. (quadrado escuro arredondado, brilho e borda dourados), com o ponto ciano da marca no centro
- `src/assets/pointer.svg`: ponteiro da roleta
- `src/assets/icons/`: ícones dos botões, do troféu e da coroa das vitórias (SVG)

---

© lusm.com.br · Lucas S. Massaroto
