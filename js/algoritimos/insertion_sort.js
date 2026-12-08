export function insertionSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;

    for (let i = 1; i < n; i++) {
        const selecionado = arr[i];
        let j = i - 1;

        while (j >= 0) {
            comparacoes++;

            if (arr[j] > selecionado) {
                arr[j + 1] = arr[j];
                movimentacoes++;
                j--;
            } 
            else {
                break;
            }
        }

        arr[j + 1] = selecionado;
    }

    return { comparacoes, movimentacoes };
}