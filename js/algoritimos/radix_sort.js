export function radixSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;

    if (n <= 1) {
        return { comparacoes, movimentacoes };
    }

    // Descobre o maior valor para saber quantos dígitos precisaremos processar
    let maior = arr[0];
    for (let i = 1; i < n; i++) {
        if (arr[i] > maior) {
            maior = arr[i];
        }
    }

    // Aloca um único vetor auxiliar fora do laço principal
    const auxiliar = new Array(n);
    let divisor = 1;

    while (Math.floor(maior / divisor) > 0) {
        const contagem = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

        // 1. Conta a frequência de cada dígito (0 a 9) na casa atual
        for (let i = 0; i < n; i++) {
            const digito = Math.floor(arr[i] / divisor) % 10;
            contagem[digito]++;
        }

        // 2. Transforma em soma acumulada para definir as posições finais
        for (let i = 1; i < 10; i++) {
            contagem[i] += contagem[i - 1];
        }

        // 3. Constrói o vetor ordenado para este dígito (de trás para frente para manter estabilidade)
        for (let i = n - 1; i >= 0; i--) {
            const digito = Math.floor(arr[i] / divisor) % 10;
            contagem[digito]--;
            auxiliar[contagem[digito]] = arr[i];
            movimentacoes++;
        }

        // 4. Copia o resultado da passada de volta para o vetor original
        for (let i = 0; i < n; i++) {
            arr[i] = auxiliar[i];
        }

        divisor *= 10;
    }

    return { comparacoes, movimentacoes };
}