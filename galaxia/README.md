# Galáxia das favoritas

As 10 atividades favoritas (2 de cada área) como os braços de uma galáxia espiral, em 3D (three.js).
A página é a `galaxia.html`, na raiz do site. Por enquanto ela ainda não tem link no portfólio.

- **Dez braços**, dois para cada área: Linguagens, Matemática, Humanas, Natureza e Técnico.
  Os dois braços de uma área ficam um de frente para o outro e têm a cor dela.
- **Cada atividade é um aglomerado de estrelas** no seu braço, com um rótulo (número, nome e área).
- **O núcleo** tem um buraco negro com disco de acreção (o mesmo da animação do Big Bang).
- **Os dados** vêm de `data/favoritas.js`: as áreas (nome e cor) e as atividades, na ordem dos braços.

## O que dá para fazer na página

- Arrastar para girar, rolar (ou pinçar) para aproximar.
- Passar o mouse num aglomerado (ou no rótulo): o braço acende e os outros apagam.
  Passar o mouse numa área da legenda acende os dois braços dela.
- Clicar num aglomerado: a câmera vai até ele e abre o cartão da atividade
  (as setas ← → trocam de braço, Esc volta).
- **Pontos de vista:** Inclinada, De cima e Rasante. "Girar sozinho" liga e desliga a rotação da câmera.

## Mesmo modelo de arte do Big Bang

O céu, as texturas, os sprites e o pós-processamento (brilho e cor final) vêm de `bigbang/src`,
como nos sistemas solares.

## Arquivos

| Arquivo | O quê |
| --- | --- |
| `src/galaxia.js` | A galáxia: estrelas dos braços, nuvens de gás, núcleo, buraco negro e os aglomerados |
| `src/main.js` | Cena, câmera, rótulos, legenda, cartão, cliques e pontos de vista |

## Regerando o `galaxia.js`

Depois de mexer em `src/` (ou no `bigbang/src`), dentro desta pasta:

```bash
npm install
```

```bash
npm run build
```

## Apresentação automática (Ctrl+M)

Na página inicial do portfólio, **Ctrl+M** abre a galáxia em apresentação automática
(`galaxia.html?apresentacao`). A primeira atividade abre **5 segundos** depois de a galáxia aparecer;
depois, a cada **17 segundos sem ninguém mexer em nada** (mouse, toque, rolagem ou tecla), ela abre a
próxima atividade, na ordem dos braços: 01, 02... 10 e volta para a 01.
Qualquer movimento recomeça a contagem. Um aviso mostra o tempo até a próxima troca.
Na galáxia, Ctrl+M liga e desliga a apresentação.
