export function mergeSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;
    const auxiliar = new Array(n);

    function merge(inicio, meio, fim) {
        for (let i = inicio; i <= fim; i++) {
            auxiliar[i] = arr[i];
        }

        let i = inicio;
        let j = meio + 1;
        let k = inicio;

        while (i <= meio && j <= fim) {
            comparacoes++;

            if (auxiliar[i] <= auxiliar[j]) {
                arr[k] = auxiliar[i];
                i++;
            } 
            else {
                arr[k] = auxiliar[j];
                j++;
            }

            movimentacoes++;
            k++;
        }

        while (i <= meio) {
            arr[k] = auxiliar[i];
            movimentacoes++;
            i++;
            k++;
        }

        while (j <= fim) {
            arr[k] = auxiliar[j];
            movimentacoes++;
            j++;
            k++;
        }
    }

    function ordenar(inicio, fim) {
        if (inicio < fim) {
            const meio = Math.floor(inicio + (fim - inicio) / 2);

            ordenar(inicio, meio);
            ordenar(meio + 1, fim);
            merge(inicio, meio, fim);
        }
    }

    ordenar(0, n - 1);

    return { comparacoes, movimentacoes };
}