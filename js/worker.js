import { bubbleSort } from "./algoritimos/bubble_sort.js";
import { heapSort } from "./algoritimos/heap_sort.js";
import { insertionSortBinario } from "./algoritimos/insertion_sort_binario.js";
import { insertionSort } from "./algoritimos/insertion_sort.js";
import { mergeSort } from "./algoritimos/merge_sort.js";
import { quickSort } from "./algoritimos/quick_sort.js";
import { selectionSort } from "./algoritimos/selection_sort.js";
import { shellSort } from "./algoritimos/shell_sort.js";


const algoritmos = {
    "Bubble Sort": bubbleSort,
    "Heap Sort": heapSort,
    "Insertion Sort Binario": insertionSortBinario,
    "Insertion Sort": insertionSort,
    "Merge Sort": mergeSort,
    "Quick Sort": quickSort,
    "Selection Sort": selectionSort,
    "Shell Sort": shellSort
};

self.onmessage = function (e) {
    const { nomeAlgoritmo, tamanhos, tipoEntrada, vetoresPorTamanho } = e.data; // e.data e passado pelo main
    const fnOrdenacao = algoritmos[nomeAlgoritmo];

    if (!fnOrdenacao) {
        self.postMessage({ tipo: "workerConcluido", algoritmo: nomeAlgoritmo });
        return;
    }

    for (const n of tamanhos) {
        const vetorBase = vetoresPorTamanho[n];

        // Trava para o Bubble Sort em n muito grande
        if (n > 64000 && nomeAlgoritmo === "Bubble Sort") {
            self.postMessage({
                tipo: "resultado",
                dado: {
                    algoritmo: nomeAlgoritmo,
                    n: n,
                    tipoEntrada: tipoEntrada,
                    tempo: "Não medido",
                    comparacoes: "-",
                    movimentacoes: "-"
                }
            });
            continue;
        }

        if (n > 64000 && nomeAlgoritmo === "Insertion Sort Binario") {
            self.postMessage({
                tipo: "resultado",
                dado: {
                    algoritmo: nomeAlgoritmo,
                    n: n,
                    tipoEntrada: tipoEntrada,
                    tempo: "Não medido",
                    comparacoes: "-",
                    movimentacoes: "-"
                }
            });
            continue;
        }

        if (n > 64000 && nomeAlgoritmo === "Selection Sort") {
            self.postMessage({
                tipo: "resultado",
                dado: {
                    algoritmo: nomeAlgoritmo,
                    n: n,
                    tipoEntrada: tipoEntrada,
                    tempo: "Não medido",
                    comparacoes: "-",
                    movimentacoes: "-"
                }
            });
            continue;
        }
        if (n > 64000 && nomeAlgoritmo === "Insertion Sort") {
            self.postMessage({
                tipo: "resultado",
                dado: {
                    algoritmo: nomeAlgoritmo,
                    n: n,
                    tipoEntrada: tipoEntrada,
                    tempo: "Não medido",
                    comparacoes: "-",
                    movimentacoes: "-"
                }
            });
            continue;
        }

        // Trava para o Quick Sort não estourar a pilha em vetores já ordenados
        const entradaOrdenada = (tipoEntrada === "crescente" || tipoEntrada === "decrescente");
        if (nomeAlgoritmo === "Quick Sort" && entradaOrdenada && n > 4000) {
            self.postMessage({
                tipo: "resultado",
                dado: {
                    algoritmo: nomeAlgoritmo,
                    n: n,
                    tipoEntrada: tipoEntrada,
                    tempo: "Não medido",
                    comparacoes: "-",
                    movimentacoes: "-"
                }
            });
            continue;
        }

        let repeticoes = 1;
        if (n <= 2000) {
            repeticoes = 10;
        }

        // e nessa parte que realmente acontece o teste, tudo acima e apenas fail-safes / a definicao das repeticoes caso necessario
        let metricas = { comparacoes: 0, movimentacoes: 0 };
        let tempoTotal = 0;

        for (let r = 0; r < repeticoes; r++) {
            const copia = vetorBase.slice();

            const inicio = performance.now();
            metricas = fnOrdenacao(copia);
            const fim = performance.now();

            tempoTotal += (fim - inicio);
        }

        const tempoMedio = (tempoTotal / repeticoes).toFixed(4);

        self.postMessage({
            tipo: "resultado",
            dado: {
                algoritmo: nomeAlgoritmo,
                n: n,
                tipoEntrada: tipoEntrada,
                tempo: Number(tempoMedio),
                comparacoes: metricas.comparacoes,
                movimentacoes: metricas.movimentacoes
            }
        });
    }

    // essa mensagem e usada para dar worker.terminate() e fechar a thread
    self.postMessage({
        tipo: "workerConcluido",
        algoritmo: nomeAlgoritmo
    });
};