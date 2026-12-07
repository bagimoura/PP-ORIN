export function quickSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    let profundidadeMaxima = 0;

    function particionar(inicio, fim) {
        const pivo = arr[fim];
        let i = inicio - 1;

        for (let j = inicio; j < fim; j++) {
            comparacoes++;

            if (arr[j] <= pivo) {
                i++;

                const temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;

                movimentacoes++; // Regra: cada troca conta 1
            }
        }

        const temp = arr[i + 1];
        arr[i + 1] = arr[fim];
        arr[fim] = temp;

        movimentacoes++; // Troca que posiciona o pivô

        return i + 1;
    }

    function ordenar(inicio, fim, profundidadeAtual) {
        if (inicio < fim) {
            if (profundidadeAtual > profundidadeMaxima) {
                profundidadeMaxima = profundidadeAtual;
            }

            const indicePivo = particionar(inicio, fim);

            ordenar(inicio, indicePivo - 1, profundidadeAtual + 1);
            ordenar(indicePivo + 1, fim, profundidadeAtual + 1);
        }
    }

    ordenar(0, arr.length - 1, 1);

    return {
        comparacoes: comparacoes,
        movimentacoes: movimentacoes,
        profundidadeMaxima: profundidadeMaxima
    };
}