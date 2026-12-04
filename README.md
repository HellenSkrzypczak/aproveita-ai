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
│   ├── receitas.js       (cards, busca e filtro)
│   └── calculadora.js
├── data/
│   ├── receitas.json
│   └── instituicoes.json
├── img/
├── package.json
└── README.md
```

## Autora

Hellen Skrzypczak
