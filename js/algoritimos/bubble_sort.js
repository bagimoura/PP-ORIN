export function bubbleSort(arr) {
    let comparacoes = 0;
    let movimentacoes = 0;
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let trocou = false;

        for (let j = 0; j < n - 1 - i; j++) {
            comparacoes++;

            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                movimentacoes++; // Regra: cada troca conta 1
                trocou = true;
            }
        }

        if (!trocou) {
            break; // Otimização com flag para o melhor caso O(n)
        }
    }

    return { comparacoes, movimentacoes };
}