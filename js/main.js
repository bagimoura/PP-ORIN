import { gerarVetor } from "./gerador.js";

const btnExecutar = document.getElementById("btnExecutar");
const statusEl = document.getElementById("status");
const containerTabelas = document.getElementById("containerTabelas");
const inputArquivo = document.getElementById("arquivoTxt");
const btnLimparArquivo = document.getElementById("btnLimparArquivo");
const selectTamanhoBarras = document.getElementById("selectTamanhoBarras");


let resultados = [];
let charts = {};
let workersAtivos = 0;
let listasTbodyPorAlgoritmo = {};

const coresPorAlgoritmo = {
    "Bubble Sort": "#ea5878",            // Vermelho/rosa
    "Insertion Sort": "#f69446",         // Laranja
    "Insertion Sort Binario": "#f5dc3f", // Amarelo
    "Selection Sort": "#a566cc",         // Roxo
    "Shell Sort": "#4fd4b4",             // Verde água
    "Heap Sort": "#ea52e2",              // Magenta
    "Quick Sort": "#5078e2",             // Azul
    "Merge Sort": "#4fc358",             // Verde
};

//habilita o botão só quando há um arquivo selecionado
inputArquivo.addEventListener("change", () => {
    btnLimparArquivo.disabled = inputArquivo.files.length === 0;
});

selectTamanhoBarras.addEventListener("change", () => {
    renderizarGraficoBarras();
});

//desseleciona o arquivo
btnLimparArquivo.addEventListener("click", () => {
    inputArquivo.value = "";
    btnLimparArquivo.disabled = true;
});

btnExecutar.addEventListener("click", async () => {
    const tipoEntradaSelecionado = document.getElementById("tipoEntrada").value;
    const textoTamanhos = document.getElementById("tamanhos").value;

    const checkboxesMarcados = document.querySelectorAll('input[name="algoritmo"]:checked');
    const algoritmosSelecionados = Array.from(checkboxesMarcados).map(checkbox => checkbox.value);

    if (algoritmosSelecionados.length === 0) {
        alert("Selecione pelo menos um algoritmo para executar.");
        return;
    }

    // transforma a string de tamanhos em ints
    const tamanhos = textoTamanhos
        .split(",")
        .map(s => parseInt(s.trim(), 10))
        .filter(n => !isNaN(n) && n > 0);

    let vetorArquivo = null;
    let tipoFinal = tipoEntradaSelecionado;
    // se nenhum arquvo for selecionado ele usa o tipo selecionado para gerar o vetor, caso contrairo ele le o arquivo de maneira linear
    if (inputArquivo.files.length > 0) {
        const texto = await inputArquivo.files[0].text();

        vetorArquivo = texto
            .trim()
            .split(/[\s,;]+/)
            .filter(token => token !== "")
            .map(Number)
            .filter(v => !isNaN(v));

        if (vetorArquivo.length === 0) {
            alert("O arquivo selecionado não contém números válidos.");
            return;
        }

        const maiorN = Math.max(...tamanhos);
        if (vetorArquivo.length < maiorN) {
            alert(`O arquivo possui apenas ${vetorArquivo.length} números, mas você pediu para testar até n = ${maiorN}.`);
            return;
        }

        tipoFinal = "Arquivo";
    }

    // gera os vetores base antes de gerar os workers
    const vetoresPorTamanho = {};
    for (const n of tamanhos) {
        if (vetorArquivo !== null) {
            vetoresPorTamanho[n] = vetorArquivo.slice(0, n);
        } 
        else {
            vetoresPorTamanho[n] = gerarVetor(n, tipoFinal);
        }
    }

    // Limpa estado anterior
    resultados = [];
    containerTabelas.innerHTML = "";
    listasTbodyPorAlgoritmo = {};
    workersAtivos = algoritmosSelecionados.length;

    statusEl.textContent = `Executando ${workersAtivos} Worker(s) em paralelo...`;
    btnExecutar.disabled = true;

    // Cria 1 tabela e 1 Web Worker para cada algoritmo selecionado
    for (const nomeAlgoritmo of algoritmosSelecionados) {
        criarTabelaParaAlgoritmo(nomeAlgoritmo);

        const worker = new Worker("js/worker.js", { type: "module" });

        worker.onerror = function (erro) {
            console.error(`Erro no Worker (${nomeAlgoritmo}):`, erro);
            workersAtivos--;
            verificarConclusaoGeral();
        };

        worker.onmessage = function (e) {
            if (e.data.tipo === "resultado") {
                const resultado = e.data.dado;
                resultados.push(resultado);
                adicionarLinhaNaTabelaDoAlgoritmo(resultado);
            } 
            else if (e.data.tipo === "workerConcluido") {
                worker.terminate(); // Encerra a thread deste algoritmo
                workersAtivos--;
                verificarConclusaoGeral();
            }
        };

        worker.postMessage({
            nomeAlgoritmo: nomeAlgoritmo,
            tamanhos: tamanhos,
            tipoEntrada: tipoFinal,
            vetoresPorTamanho: vetoresPorTamanho
        });
    }
});

function criarTabelaParaAlgoritmo(nomeAlgoritmo) {
    const bloco = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.textContent = nomeAlgoritmo;
    bloco.appendChild(titulo);

    const tabela = document.createElement("table");
    tabela.innerHTML = `
        <thead>
            <tr>
                <th>Algoritmo</th>
                <th>Tamanho (n)</th>
                <th>Entrada</th>
                <th>Tempo (ms)</th>
                <th>Comparações</th>
                <th>Movimentações</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = tabela.querySelector("tbody");
    listasTbodyPorAlgoritmo[nomeAlgoritmo] = tbody;

    bloco.appendChild(tabela);
    containerTabelas.appendChild(bloco);
}

function adicionarLinhaNaTabelaDoAlgoritmo(r) {
    const tbodyDestino = listasTbodyPorAlgoritmo[r.algoritmo];

    if (!tbodyDestino) {
        return;
    }

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${r.algoritmo}</td>
        <td>${r.n}</td>
        <td>${r.tipoEntrada}</td>
        <td>${r.tempo}</td>
        <td>${r.comparacoes}</td>
        <td>${r.movimentacoes}</td>
    `;

    tbodyDestino.appendChild(tr);
}

function verificarConclusaoGeral() {
    if (workersAtivos > 0) {
        statusEl.textContent = `Executando... (${workersAtivos} Worker(s) restante(s))`;
    } 
    else {
        statusEl.textContent = "Concluído!";
        btnExecutar.disabled = false;
        renderizarGraficos();
    }
}

function renderizarGraficos() {
    const validos = resultados.filter(r => typeof r.tempo === "number");
    const tamanhosUnicos = [...new Set(validos.map(r => r.n))];
    const algoritmosUnicos = [...new Set(validos.map(r => r.algoritmo))];

    const criarDatasets = (campo) => {
        return algoritmosUnicos.map(alg => {
            const dadosPorTamanho = tamanhosUnicos.map(n => {
                const item = validos.find(r => r.algoritmo === alg && r.n === n);

                if (item) {
                    return item[campo];
                } 
                else {
                    return null;
                }
            });

            let cor = "#777777"; // Cor padrão caso adicione um algoritmo novo fora da lista
            if (coresPorAlgoritmo[alg]) {
                cor = coresPorAlgoritmo[alg];
            }

            return {
                label: alg,
                data: dadosPorTamanho,
                borderColor: cor,
                backgroundColor: cor,
                borderWidth: 2,
                tension: 0.1
            };
        });
    };

    desenharChart("graficoTempo", "Tempo (ms) x n", tamanhosUnicos, criarDatasets("tempo"));
    desenharChart("graficoComparacoes", "Comparações x n", tamanhosUnicos, criarDatasets("comparacoes"));
    desenharChart("graficoMovimentacoes", "Movimentações x n", tamanhosUnicos, criarDatasets("movimentacoes"));
    preencherSeletorBarras(tamanhosUnicos);
    renderizarGraficoBarras();
}

function desenharChart(canvasId, titulo, labels, datasets) {
    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }

    const ctx = document.getElementById(canvasId).getContext("2d");

    charts[canvasId] = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: titulo
                }
            }
        }
    });
        
}

function preencherSeletorBarras(tamanhosUnicos) {
    selectTamanhoBarras.innerHTML = "";

    for (const n of tamanhosUnicos) {
        const option = document.createElement("option");
        option.value = n;
        option.textContent = "n = " + n;
        selectTamanhoBarras.appendChild(option);
    }

    // Seleciona por padrão o maior tamanho testado
    if (tamanhosUnicos.length > 0) {
        selectTamanhoBarras.value = tamanhosUnicos[tamanhosUnicos.length - 1];
    }
}

function renderizarGraficoBarras() {
    const nSelecionado = Number(selectTamanhoBarras.value);

    if (!nSelecionado) {
        return;
    }

    const dadosDoTamanho = resultados.filter(r => r.n === nSelecionado && typeof r.tempo === "number");
    const labels = dadosDoTamanho.map(r => r.algoritmo);
    const tempos = dadosDoTamanho.map(r => r.tempo);

    const cores = labels.map(alg => {
        if (coresPorAlgoritmo[alg]) {
            return coresPorAlgoritmo[alg];
        } 
        else {
            return "#777777";
        }
    });

    if (charts["graficoBarras"]) {
        charts["graficoBarras"].destroy();
    }

    let tipoEntradaTexto = "";
    if (dadosDoTamanho.length > 0) {
        tipoEntradaTexto = dadosDoTamanho[0].tipoEntrada;
    }

    const ctx = document.getElementById("graficoBarras").getContext("2d");

    charts["graficoBarras"] = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Tempo (ms)",
                    data: tempos,
                    backgroundColor: cores,
                    borderColor: cores,
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: `Comparação de Tempo (ms) — n = ${nSelecionado} (${tipoEntradaTexto})`
                }
            }
        }
    });
}