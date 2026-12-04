# Aproveita Aí

Site informativo de combate ao desperdício de alimentos, com dicas de conservação,
receitas de aproveitamento, uma calculadora de desperdício doméstico e uma lista de
instituições que recebem doações.

Projeto da disciplina de Desenvolvimento Web, alinhado à ODS 12 (meta 12.3).

## Tecnologias

HTML, Tailwind CSS (v4) e JavaScript

## Como rodar

Precisa do Node.js instalado. Na pasta do projeto:

```
npm install
npm run build
```

O `npm run build` lê o `css/input.css` e gera o `css/output.css`, que é o arquivo que as páginas usam. Durante o desenvolvimento, `npm run watch` gera o CSS de novo a cada alteração salva. Depois é só abrir o `index.html` no navegador ou acessar o link do GitHub Pages.

O `css/output.css` fica no repositório (a pasta `node_modules` não), para o site funcionar no GitHub Pages sem precisar do build.

## Wireframes

[Arquivo no Figma](https://www.figma.com/design/fZ7cM9FkduW9wYRDnmgd0K/Aproveita-A%C3%AD?node-id=0-1)

## Paleta de cores

As cores ficam no `css/input.css` (bloco `@theme`) e viram classes do Tailwind, como `bg-verde-escuro` e `text-laranja`.

| Cor | Código | Onde é usada |
|---|---|---|
| Verde escuro | `#1F4D2B` | cabeçalho, rodapé, títulos, quadro de resultado |
| Verde | `#2E7D3E` | botões, link ativo do menu |
| Laranja | `#B84A00` | links no texto |
| Amarelo | `#F2B84B` | números do resultado, detalhes |
| Creme | `#FFF9EF` | fundo das páginas |
| Areia | `#F3ECDD` | caixas de aviso e destaques |
| Texto | `#2B2B2B` | texto principal |
| Texto claro | `#5A5A52` | textos secundários |
| Borda | `#CFC6B2` | bordas dos cards e campos |

### Contraste

Conferi as combinações de texto e fundo que o site usa com a fórmula de contraste da WCAG. O mínimo para nível AA é 4,5:1 para texto normal e 3:1 para texto grande (a partir de 24px, ou 18,66px em negrito).

| Texto | Fundo | Contraste |
|---|---|---|
| Texto | Creme | 13,5:1 |
| Texto | Branco | 14,2:1 |
| Texto claro | Creme | 6,6:1 |
| Texto claro | Areia | 5,9:1 |
| Verde escuro | Creme | 9,3:1 |
| Verde escuro | Areia | 8,3:1 |
| Laranja | Creme | 5,0:1 |
| Branco | Verde escuro | 9,8:1 |
| Creme | Verde escuro | 9,3:1 |
| Branco | Verde | 5,1:1 |
| Amarelo | Verde escuro | 5,4:1 |
| Amarelo | Blocos do resultado | 4,1:1 (texto grande e em negrito) |

Todas passam no nível AA. A única abaixo de 4,5:1 é o amarelo nos blocos do resultado, que é texto grande em negrito e por isso precisa só de 3:1.

## Estrutura

```
aproveita-ai/
├── index.html            (Início)
├── conservacao.html
├── receitas.html
├── onde-doar.html
├── calculadora.html
├── sobre.html
├── css/
│   ├── input.css         (paleta, configuração e classes do Tailwind)
│   └── output.css        (gerado pelo Tailwind)
├── js/
│   ├── receitas.js       (busca e filtro)
│   └── calculadora.js
├── img/
├── package.json
└── README.md
```

## Autora

Hellen Skrzypczak
