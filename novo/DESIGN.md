# Al-Mizan NOVO: direção visual
Direção única: **atlas cartográfico e arquivo editorial**. Referência: manuscrito em anil e ouro, astrolábio, folha de mapa. Nada de roxo neon, brilho sem função ou fileira de cartões iguais.

## Cor
Tema de entrada `anil-theme` (`css/app.css`). Sempre por variável, porque há outros temas.
| Papel | Variável | Anil |
|---|---|---|
| Fundo, cartão, painel | `--bg-main` `--bg-card` `--bg-panel` | #0a1828 #142438 #1c3048 |
| Texto, corpo, apoio | `--text-main` `--text-body` `--text-muted` | #f8f0e0 #e8e0d0 #c0b8a8 |
| Ouro: títulos, aba aberta, ação principal | `--gold-alchemy`, `--gold-ink` | #e0a848 |
| Verde-água: ÚNICO destaque (dado ao vivo, ligado) | `--acid-lime` | #58c0b0 |
Cores de dado (quente, frio, mapa) são legenda, não enfeite, e vêm com nome escrito.

## Letra
- Título: Amiri. Texto e botões: a escolhida em Ajustes (`var(--f)`). Árabe: Amiri, sempre com `lang="ar"` e `dir="rtl"`; dentro de frase, `<bdi>`. Entrelinha do árabe 1,8 ou mais.
- Nada abaixo de 14 px em texto de leitura.

## Espaço e forma
Passo de 4 px (4, 8, 12, 16, 24, 32, 48). Cantos: 6 px em imagem, 12 px em cartão, inteiro só em botão redondo. Sombra só no que flutua.

## Estados
- Toque e teclado: alvo de 44 px nos controles principais, nunca menos de 24 px. Foco com contorno visível.
- Esperando: forma cinza do que vai chegar, com texto para leitor de tela. Vazio: diz o que fazer. Erro: diz o que houve, a última leitura com data e "Tentar de novo".
- Movimento só em `transform` e `opacity`; some com `prefers-reduced-motion`.

## Visual de controle de missão
Só no quadro de órbita e nos avisos de telemetria de Clima e Antártida: linhas finas, números alinhados, grade discreta. Usa as mesmas cores. Não entra em Clemesha, ensaios nem filosofia.
