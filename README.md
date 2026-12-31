<p align="center"><img src="img/logo.svg" alt="Quarta Descida" width="460"></p>

# Quarta Descida

Jogo de técnico de futebol americano que roda no navegador, em português. Não precisa instalar nem compilar: basta abrir `index.html` em um servidor de arquivos ou no GitHub Pages.

## Logos, estádios e jogadores para todos

1. No site, abra **Times e logos**.
2. Envie as logos, mude nomes e estádios ou edite a lista de jogadores. Fica tudo guardado no seu navegador.
3. Em **Publicar para todos**, cole uma chave do GitHub com permissão *Contents: Read and write* só neste repositório.

A publicação grava `nuvem/base.json` e `nuvem/logos/SIGLA.png`. O site mostra as mudanças a todos em cerca de um minuto. A chave não fica guardada.

## Atualizar os elencos

```bash
python3 ferramentas/gera_elencos.py 2026 PASTA_DOS_DADOS
```

O script baixa os dados abertos do [nflverse](https://github.com/nflverse/nflverse-data) e refaz `js/elencos.js`. As notas são estimativas do jogo.

## Antes de publicar uma mudança no código

```bash
node ferramentas/versao.js
```

Isso dá um endereço novo aos arquivos, para o navegador de quem joga não misturar versões.

## Testes

```bash
node teste/motor.test.js 3
```

Os testes de tela (`tela`, `partida`, `temporada` e `nuvem`) usam Playwright.

## Aviso

Projeto independente, sem vínculo com a NFL, seus times ou jogadores. Nomes servem só para identificação. Quem envia logos responde pelo direito de usá-las.
