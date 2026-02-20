/**
 * Converte uma string CSV em uma string JSON formatada.
 *
 * @param {string} csvString - A string no formato CSV a ser convertida.
 * @returns {string|false} Retorna a string JSON formatada ou `false` caso o CSV seja inválido.
 *
 * @remarks
 * - Detecta automaticamente o delimitador entre vírgula (`,`) e ponto e vírgula (`;`).
 * - Retorna `false` se o número de colunas for inconsistente entre as linhas.
 * - O JSON gerado é formatado com indentação de 2 espaços.
 */
export function csv2Json(csvString) {
    const lines = csvString.trim().split(/\r?\n/);
    const delimiter = lines[0].includes(",") && lines[0].split(",").length > lines[0].split(";").length ? "," : ";";

    if (!isValidCsv(csvString, delimiter)) return false;

    const headers = lines[0].split(delimiter).map((col) => col.trim());

    return JSON.stringify(
        lines.slice(1).reduce((result, line) => {
            const values = line.split(delimiter).map((v) => v.trim());
            result.push(Object.fromEntries(headers.map((key, i) => [key, values[i]])));
            return result;
        }, []),
        null,
        2
    );
}

/**
 * Verifica se uma string CSV é válida.
 *
 * @param {string} csvString - A string no formato CSV.
 * @param {string} delimiter - O delimitador utilizado nas colunas (`,` ou `;`).
 * @returns {boolean} Retorna `true` se o CSV for válido; caso contrário, `false`.
 *
 * @remarks
 * - Verifica se há ao menos duas colunas no cabeçalho.
 * - Verifica se todas as linhas de dados possuem o mesmo número de colunas do cabeçalho.
 */
function isValidCsv(csvString, delimiter) {
    const lines = csvString.trim().split(/\r?\n/);
    if (lines.length < 2) return false;

    const headerCols = lines[0].split(delimiter).map((col) => col.trim());

    const hasValidHeaders = headerCols.filter((h) => h !== "").length >= 2;
    if (!hasValidHeaders) return false;

    const expectedColCount = headerCols.length;

    for (let i = 1; i < lines.length; i++) {
        const dataCols = lines[i].split(delimiter).map((v) => v.trim());
        if (dataCols.length !== expectedColCount) return false;
    }

    return true;
}
