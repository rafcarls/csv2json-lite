import { csv2Json } from "./csv2json.js";

const csvInput = document.getElementById("csv-input");
const jsonOutput = document.getElementById("json-output");

const btnConvertCsv = document.getElementById("btn-convert-csv");
const btnClear = document.getElementById("btn-clear");
const btnCopyJson = document.getElementById("btn-copy-json");

btnConvertCsv.addEventListener("click", () => {
    const csv = csvInput.value.trim();

    if (!csv) {
        alert("Por favor, insira dados CSV.");
        return;
    }

    const resultado = csv2Json(csv);

    if (!resultado) {
        alert("Erro: CSV inválido ou mal formatado.");
        return;
    }

    jsonOutput.value = resultado;
});

btnClear.addEventListener("click", () => [csvInput, jsonOutput].forEach((cnt) => (cnt.value = "")));

btnCopyJson.addEventListener("click", () => {
    if (jsonOutput.value) navigator.clipboard.writeText(jsonOutput.value);
});
