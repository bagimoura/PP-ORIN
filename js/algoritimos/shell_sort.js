export function shellSort(array) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = array.length;

    for (let gap = n >> 1; gap > 0; gap = gap >> 1) {
        for (let i = gap; i < n; i++) {
            const temp = array[i];
            let j = i;

            while (j >= gap) {
                comparacoes++;

                if (array[j - gap] <= temp) {
                    break;
                }

                array[j] = array[j - gap];
                movimentacoes++;
                j -= gap;
            }

            if (j !== i) {
                array[j] = temp;
                movimentacoes++;
            }
        }
    }

    return { comparacoes, movimentacoes };
}