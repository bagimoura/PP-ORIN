export function selectionSort(array) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            comparacoes++;

            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
            movimentacoes++;
        }
    }

    return { comparacoes, movimentacoes };
}