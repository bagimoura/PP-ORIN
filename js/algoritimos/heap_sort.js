export function heapSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;

    function trocar(indice1, indice2) {
        const temp = arr[indice1];
        arr[indice1] = arr[indice2];
        arr[indice2] = temp;
    }

    function heapify(indice, tamanho) {
        let maior = indice;
        const esquerda = indice * 2 + 1;
        const direita = indice * 2 + 2;

        if (esquerda < tamanho) {
            comparacoes++;

            if (arr[esquerda] > arr[maior]) {
                maior = esquerda;
            }
        }

        if (direita < tamanho) {
            comparacoes++;

            if (arr[direita] > arr[maior]) {
                maior = direita;
            }
        }

        if (maior !== indice) {
            trocar(indice, maior);
            movimentacoes++;

            heapify(maior, tamanho);
        }
    }

    const inicioHeap = Math.floor(n / 2) - 1;
    for (let i = inicioHeap; i >= 0; i--) {
        heapify(i, n);
    }

    for (let i = n - 1; i > 0; i--) {
        trocar(0, i);
        movimentacoes++;

        heapify(0, i);
    }

    return { comparacoes, movimentacoes };
}