# Cozinha: dados das receitas

- `indice.json`: lista leve para a grade e os filtros. Traz todas as receitas, inclusive os rascunhos; a interface mostra só as com `status: "publicado"`.
- `lotes/AAAA-MM.json`: as receitas completas de cada mês, no modelo da seção 6.2 de `.claude/relatorios/pesquisa-culinaria.md`.
- `validar.py`: confere o índice e os lotes.

## Como adicionar um lote novo

1. Crie `lotes/AAAA-MM.json` com `{"lote": "AAAA-MM", "tema": "...", "receitas": [...]}`. Copie uma receita existente como modelo.
2. Use um `id` novo, em ascii minúsculo com hífen (ex.: `fatteh-hummus`), e `"lote": "AAAA-MM"` em cada receita.
3. Para cada receita, acrescente uma entrada em `indice.json` com os mesmos `id`, `lote`, `nome`, `regiao`, `dificuldade`, `totalTime` e `status`, e atualize `ultimo_lote` e `atualizado_em`.
4. Valores fixos:
   - `regiao`: palestina, gaza, levante, egito, iraque, golfo, iemen, magreb;
   - `ocasioes`: dia-a-dia, ramada, eid, colheita-oliva, casamento, sexta-familia, cafe-da-manha, festa, inverno, verao;
   - `unid`: g, ml, un, colher-sopa, colher-cha, xicara, pitada, a-gosto (com `qtd: null`).
5. Comece com `"status": "rascunho"`. Mude para `"publicado"` só depois de conferir o nome árabe, as quantidades e os passos. O que ficou pendente vai no campo opcional `a_conferir` (lista de textos).
6. Em `palavras[].audio`, aponte só para um MP3 que já exista em `audio/ar/`, com caminho a partir da raiz do repositório (ex.: `audio/ar/308c3755bd58.mp3`). Se não houver arquivo, use `null`.
7. Rode o validador.

## Texto próprio e direitos autorais

- A lista de ingredientes e as quantidades são fatos e podem ser usadas livremente.
- Os passos e a `historia_md` são **escritos com palavras próprias**. Não copie nem parafraseie de perto o texto de sites ou livros. Não use fotos de terceiros, a não ser do Wikimedia Commons com a licença exibida.
- Não cite nem copie poemas: nada de trechos de Darwish, Kanafani etc. dentro das receitas.
- Toda afirmação da história precisa de fonte em `fontes` (referência em ABNT, `url` real e data de `acesso`). Nunca invente uma URL ou uma página. Livro sem página conferida leva `"pagina": "a conferir"`.
- Só preencha `unesco` com uma inscrição documentada, com o ano e o link.
- Só marque `raiz.verificado: true` depois de conferir a raiz num dicionário (Wiktionary, Lane, Hans Wehr).

## Validador

```
python3 teste/cozinha/validar.py
```

Ele confere: JSON válido; campos obrigatórios; letras árabes em `nome.ar`; 5 a 12 passos; `qtd` numérica (ou `null` com `a-gosto`); `id` único e igual entre o índice e o lote; fontes com `ref` e `url`; `status` válido; durações ISO 8601 (ex.: `PT1H30M`); regiões e ocasiões da lista; e se o arquivo de áudio existe. Sai com código 0 quando passa e 1 quando há erro, listando cada um.
