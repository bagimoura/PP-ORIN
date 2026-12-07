export function insertionSortBinario(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;

    function buscaBinaria(item, inicio, fim) {
        let low = inicio;
        let high = fim;

        while (low <= high) {
            const mid = Math.floor(low + (high - low) / 2);
            comparacoes++;

            if (item === arr[mid]) {
                return mid + 1;
            } 
            else if (item > arr[mid]) {
                low = mid + 1;
            } 
            else {
                high = mid - 1;
            }
        }

        return low;
    }

    for (let i = 1; i < n; i++) {
        let j = i - 1;
        const selecionado = arr[i];

        const posicao = buscaBinaria(selecionado, 0, j);

        while (j >= posicao) {
            arr[j + 1] = arr[j];
            movimentacoes++;
            j--;
        }

        arr[j + 1] = selecionado;
    }

    return { comparacoes, movimentacoes };
}