# Conversor de CSV para JSON

Conversor simples de CSV para JSON, direto no navegador.

## Sobre

Este projeto oferece uma solução leve e funcional para conversão de arquivos CSV em JSON, ideal para testes rápidos ou pré-processamentos.
Embora existam bibliotecas mais robustas, como [Papa Parse](https://www.papaparse.com/), este conversor é útil quando há a necessidade de uma conversão rápida e sem dependências externas.

## Funcionalidades

-   Detecta automaticamente o separador usado no CSV (`,` ou `;`).
-   Valida se o CSV possui cabeçalho, pelo menos uma linha de dados e consistência no número de colunas.
-   Converte CSV válido em JSON formatado.
-   Interface com textarea para entrada CSV e saída JSON.
-   Botões para converter, limpar campos e copiar JSON para área de transferência.

## Uso

1. Insira o texto CSV no campo "CSV".
2. Clique em **Converter** para gerar o JSON.
3. O JSON formatado aparecerá no campo "JSON".
4. Use **Copiar** para copiar o JSON para a área de transferência.
5. Use **Limpar** para resetar os campos.

## Licença

Este projeto está licenciado sob os termos da [Licença MIT](https://opensource.org/licenses/MIT).

## Autor

Rafael Carls
